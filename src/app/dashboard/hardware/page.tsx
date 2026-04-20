"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
    Thermometer,
    Droplets,
    Sun,
    Sprout,
    Power,
    PowerOff,
    AlertTriangle,
    Activity,
    Plus,
    Trash2,
    PlayCircle,
    TrendingDown,
} from "lucide-react";
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from "recharts";
import { useAppStore } from "@/lib/store";
import { generateSensorReading, getCropList } from "@/lib/simulation";

export default function HardwarePage() {
    const {
        sensorData, isSimulating, setIsSimulating, addSensorData,
        userCrops, activeCrop, addUserCrop, setActiveCrop, removeUserCrop
    } = useAppStore();

    const [irrigationPopup, setIrrigationPopup] = useState(false);
    const [showAddCrop, setShowAddCrop] = useState(false);
    const [previewCrop, setPreviewCrop] = useState<string | null>(null);

    useEffect(() => {
        if (!isSimulating) return;
        const interval = setInterval(() => {
            // If previewing, simulate preview crop, else simulate active crop
            const reading = generateSensorReading(previewCrop || activeCrop || "Rice");
            addSensorData(reading);
            if (reading.soilMoisture < 30) setIrrigationPopup(true);
        }, 1500);
        return () => clearInterval(interval);
    }, [isSimulating, activeCrop, previewCrop, addSensorData, setIrrigationPopup]);

    const latest = sensorData[sensorData.length - 1];
    const chartData = sensorData.map((d, i) => ({
        idx: i,
        temp: d.temperature,
        humidity: d.humidity,
        soil: d.soilMoisture,
        light: Math.round(d.lightIntensity / 10),
    }));

    const sensors = [
        {
            label: "Temperature",
            value: latest?.temperature ?? "--",
            unit: "°C",
            icon: Thermometer,
            color: "text-orange-400",
            bg: "bg-orange-500/10",
            border: "border-orange-500/15",
        },
        {
            label: "Humidity",
            value: latest?.humidity ?? "--",
            unit: "%",
            icon: Droplets,
            color: "text-blue-400",
            bg: "bg-blue-500/10",
            border: "border-blue-500/15",
        },
        {
            label: "Soil Moisture",
            value: latest?.soilMoisture ?? "--",
            unit: "%",
            icon: Sprout,
            color: "text-emerald-400",
            bg: "bg-emerald-500/10",
            border: "border-emerald-500/15",
        },
        {
            label: "Light Intensity",
            value: latest ? Math.round(latest.lightIntensity) : "--",
            unit: "lux",
            icon: Sun,
            color: "text-amber-400",
            bg: "bg-amber-500/10",
            border: "border-amber-500/15",
        },
    ];

    const allCrops = getCropList();

    return (
        <div className="space-y-8 pt-12 lg:pt-0">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-violet-500/15 flex items-center justify-center">
                            <Activity className="h-5 w-5 text-violet-400" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-surface-100">Sensor Hub</h1>
                            <p className="text-sm text-surface-200/50">
                                Multi-Crop Management & Simulation Mode
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsSimulating(!isSimulating)}
                            className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2
                ${isSimulating
                                    ? "bg-red-500/15 text-red-400 border border-red-500/20 hover:bg-red-500/25"
                                    : "bg-primary-600 text-white hover:bg-primary-500"}`}
                        >
                            {isSimulating ? (
                                <>
                                    <PowerOff className="h-4 w-4" /> Stop Simulation
                                </>
                            ) : (
                                <>
                                    <Power className="h-4 w-4" /> Simulate Sensors
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* Managed Crops Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-surface-200/50 uppercase tracking-widest">
                            My Managed Crops
                        </h3>
                        <button
                            onClick={() => setShowAddCrop(true)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-500/10 text-primary-400 text-xs font-bold border border-primary-500/20 hover:bg-primary-500/20 transition-all"
                        >
                            <Plus className="h-3.5 w-3.5" /> Add New Crop
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {userCrops.map((crop) => (
                            <div
                                key={crop}
                                onClick={() => {
                                    setActiveCrop(crop);
                                    setPreviewCrop(null);
                                }}
                                className={`glass-card p-4 flex items-center justify-between cursor-pointer transition-all
                  ${activeCrop === crop && !previewCrop
                                        ? "border-primary-500/40 bg-primary-500/5 shadow-lg shadow-primary-500/5"
                                        : "border-transparent hover:border-surface-700"
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center
                    ${activeCrop === crop && !previewCrop ? "bg-primary-500/20" : "bg-surface-800"}`}
                                    >
                                        <Sprout className={`h-5 w-5 ${activeCrop === crop && !previewCrop ? "text-primary-400" : "text-surface-200/30"}`} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-surface-100">{crop}</p>
                                        <p className="text-[10px] text-surface-200/40 uppercase tracking-tighter">Healthy · 8 Readings</p>
                                    </div>
                                </div>
                                {userCrops.length > 1 && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeUserCrop(crop);
                                        }}
                                        className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-red-500/10 text-surface-200/20 hover:text-red-400 transition-all"
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Try New Crop Preview */}
                <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-surface-200/50 uppercase tracking-widest">
                        Try New Crops
                    </h3>
                    <div className="glass-card p-4 bg-gradient-to-br from-amber-500/5 to-transparent border-amber-500/10">
                        <p className="text-xs text-surface-200/60 mb-4 font-medium leading-relaxed">
                            Curious about other varieties? Select a crop below to simulate how it would perform in your current local conditions.
                        </p>
                        <div className="space-y-2">
                            {allCrops.filter(c => !userCrops.includes(c)).slice(0, 3).map(crop => (
                                <div
                                    key={crop}
                                    onClick={() => {
                                        setPreviewCrop(crop);
                                        setIsSimulating(true);
                                    }}
                                    className={`flex items-center justify-between p-2.5 rounded-xl border transition-all cursor-pointer group
                    ${previewCrop === crop
                                            ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                                            : "bg-surface-800/40 border-transparent hover:border-amber-500/20"}`}
                                >
                                    <div className="flex items-center gap-2">
                                        <TrendingDown className={`h-3.5 w-3.5 ${previewCrop === crop ? "text-amber-400" : "text-surface-200/30"}`} />
                                        <span className="text-xs font-semibold">{crop}</span>
                                    </div>
                                    <PlayCircle className={`h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity ${previewCrop === crop ? "text-amber-400 opacity-100" : "text-surface-200/30"}`} />
                                </div>
                            ))}
                        </div>
                        <p className="text-[10px] text-amber-400/50 mt-4 flex items-center gap-1">
                            <Plus className="h-3 w-3" /> Visit Agri-Academy for full variety guides
                        </p>
                    </div>
                </div>
            </div>

            {/* Mode Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-card p-4 flex items-center justify-between bg-primary-500/5"
            >
                <div className="flex items-center gap-3">
                    <div className={`h-3 w-3 rounded-full ${isSimulating ? "bg-primary-400 pulse-dot" : "bg-surface-700"}`} />
                    <span className="text-xs text-surface-200/70 font-medium">
                        {previewCrop
                            ? `TRIAL MODE: Simulating ${previewCrop} survival risk in current climate`
                            : isSimulating
                                ? `ACTIVE SENSORS: Monitoring ${activeCrop}`
                                : "Awaiting sensor connection or simulation start"}
                    </span>
                </div>
                <span className="text-xs text-surface-200/30 font-mono">
                    {sensorData.length} Readings Logged
                </span>
            </motion.div>

            {/* Sensor Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {sensors.map((s, i) => {
                    const Icon = s.icon;
                    return (
                        <motion.div
                            key={s.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            className={`stat-card border ${s.border}`}
                        >
                            <div className={`h-10 w-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
                                <Icon className={`h-5 w-5 ${s.color}`} />
                            </div>
                            <p className="text-xs text-surface-200/40 mb-1">{s.label}</p>
                            <div className="flex items-baseline gap-1">
                                <span className={`text-2xl font-bold ${s.color}`}>
                                    {typeof s.value === "number" ? s.value.toFixed(1) : s.value}
                                </span>
                                <span className="text-xs text-surface-200/30">{s.unit}</span>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Charts */}
            {chartData.length > 2 && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="glass-card p-6"
                    >
                        <h3 className="text-sm font-semibold text-surface-100 mb-4">
                            Live Environment Logs
                        </h3>
                        <div className="h-[220px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={chartData}>
                                    <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
                                    <XAxis dataKey="idx" tick={false} axisLine={false} />
                                    <YAxis tick={{ fill: "#475569", fontSize: 11 }} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        contentStyle={{
                                            background: "rgba(15,23,42,0.9)",
                                            border: "1px solid rgba(34,197,94,0.2)",
                                            borderRadius: "0.75rem",
                                            fontSize: 12,
                                        }}
                                    />
                                    <Line type="monotone" dataKey="temp" stroke="#f97316" strokeWidth={2} dot={false} name="Temp °C" />
                                    <Line type="monotone" dataKey="humidity" stroke="#3b82f6" strokeWidth={2} dot={false} name="Humidity %" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="glass-card p-6"
                    >
                        <h3 className="text-sm font-semibold text-surface-100 mb-4">
                            Soil & Light Dynamics
                        </h3>
                        <div className="h-[220px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={chartData}>
                                    <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
                                    <XAxis dataKey="idx" tick={false} axisLine={false} />
                                    <YAxis tick={{ fill: "#475569", fontSize: 11 }} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        contentStyle={{
                                            background: "rgba(15,23,42,0.9)",
                                            border: "1px solid rgba(34,197,94,0.2)",
                                            borderRadius: "0.75rem",
                                            fontSize: 12,
                                        }}
                                    />
                                    <Line type="monotone" dataKey="soil" stroke="#22c55e" strokeWidth={2} dot={false} name="Soil %" />
                                    <Line type="monotone" dataKey="light" stroke="#f59e0b" strokeWidth={2} dot={false} name="Light Unit" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Add Crop Modal (Mock) */}
            {showAddCrop && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="glass-card w-full max-w-sm p-6 space-y-4"
                    >
                        <h3 className="text-lg font-bold text-surface-100">Add New Managed Crop</h3>
                        <p className="text-xs text-surface-200/50">Select from identified varieties in the Academy or choose a common crop below.</p>
                        <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-2">
                            {allCrops.filter(c => !userCrops.includes(c)).map(crop => (
                                <button
                                    key={crop}
                                    onClick={() => {
                                        addUserCrop(crop);
                                        setShowAddCrop(false);
                                    }}
                                    className="px-3 py-2 rounded-lg bg-surface-800 hover:bg-primary-500/20 text-xs text-surface-200 border border-surface-700 hover:border-primary-500/30 transition-all"
                                >
                                    {crop}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={() => setShowAddCrop(false)}
                            className="w-full py-2.5 rounded-xl border border-surface-700 text-xs text-surface-200/50 font-bold hover:bg-surface-800 transition-all"
                        >
                            Cancel
                        </button>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
