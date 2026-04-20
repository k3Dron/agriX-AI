"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
    Microscope, CloudRain, ShieldCheck, Cpu, MapPin,
    MessageSquare, Thermometer, Droplets, Sun, Wind,
    TrendingUp, AlertTriangle, Activity, ArrowRight,
    Video, ScrollText, Loader2,
} from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import {
    ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
} from "recharts";
import { useAppStore } from "@/lib/store";
import { t } from "@/lib/i18n";

const modules = [
    { href: "/dashboard/diagnosis", icon: Microscope, title: "nav.diagnosis", desc: "diagnosis.subtitle", gradient: "from-emerald-500/15 to-emerald-500/5", iconColor: "text-emerald-400", border: "border-emerald-500/10 hover:border-emerald-500/25" },
    { href: "/dashboard/hardware", icon: Cpu, title: "nav.sensorHub", desc: "sensor.subtitle", gradient: "from-violet-500/15 to-violet-500/5", iconColor: "text-violet-400", border: "border-violet-500/10 hover:border-violet-500/25" },
    { href: "/dashboard/forecast", icon: CloudRain, title: "nav.forecast", desc: "forecast.subtitle", gradient: "from-blue-500/15 to-blue-500/5", iconColor: "text-blue-400", border: "border-blue-500/10 hover:border-blue-500/25" },
    { href: "/dashboard/advisory", icon: ShieldCheck, title: "nav.advisory", desc: "advisory.subtitle", gradient: "from-amber-500/15 to-amber-500/5", iconColor: "text-amber-400", border: "border-amber-500/10 hover:border-amber-500/25" },
    { href: "/dashboard/market", icon: TrendingUp, title: "nav.market", desc: "market.subtitle", gradient: "from-green-500/15 to-green-500/5", iconColor: "text-green-400", border: "border-green-500/10 hover:border-green-500/25" },
    { href: "/dashboard/learning", icon: Video, title: "nav.learning", desc: "academy.subtitle", gradient: "from-violet-500/15 to-violet-500/5", iconColor: "text-violet-400", border: "border-violet-500/10 hover:border-violet-500/25" },
    { href: "/dashboard/schemes", icon: ScrollText, title: "nav.schemes", desc: "nav.schemes", gradient: "from-indigo-500/15 to-indigo-500/5", iconColor: "text-indigo-400", border: "border-indigo-500/10 hover:border-indigo-500/25" },
    { href: "/dashboard/chat", icon: MessageSquare, title: "nav.chat", desc: "chat.subtitle", gradient: "from-teal-500/15 to-teal-500/5", iconColor: "text-teal-400", border: "border-teal-500/10 hover:border-teal-500/25" },
];

const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

interface WeatherAPIResponse {
    current?: {
        temperature_2m: number;
        relative_humidity_2m: number;
        wind_speed_10m: number;
        uv_index: number;
    };
    hourly?: {
        temperature_2m: number[];
        relative_humidity_2m: number[];
    };
    smartAlerts?: { type: string; message: string; icon: string }[];
}

export default function DashboardPage() {
    const [weather, setWeather] = useState<WeatherAPIResponse | null>(null);
    const [loadingWeather, setLoadingWeather] = useState(true);
    const { activeCrop, language } = useAppStore();

    const fetchWeather = useCallback(async (lat: number, lng: number) => {
        try {
            const res = await fetch(`/api/weather?lat=${lat}&lng=${lng}`);
            const data = await res.json();
            if (!data.error) setWeather(data);
        } catch { }
        setLoadingWeather(false);
    }, []);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude),
                () => fetchWeather(17.385, 78.4867)
            );
        } else {
            fetchWeather(17.385, 78.4867);
        }
    }, [fetchWeather]);

    const cur = weather?.current;
    const alerts = weather?.smartAlerts ?? [];

    const hourlyChart = weather?.hourly
        ? Array.from({ length: 24 }, (_, i) => ({
            hour: `${i}:00`,
            temp: weather.hourly!.temperature_2m[i] ?? 0,
            humidity: weather.hourly!.relative_humidity_2m[i] ?? 0,
        }))
        : [];

    return (
        <div className="space-y-8 pt-12 lg:pt-0">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-surface-100">
                        {t("dashboard.welcome", language)} <span className="gradient-text">agriX</span>
                    </h1>
                    <p className="text-sm text-surface-200/50 mt-1">
                        {activeCrop ? <>{t("dashboard.monitoring", language)} <span className="text-primary-400 font-bold">{activeCrop}</span> ecosystem</> : "Add crops in your profile to get started"}
                    </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-surface-200/40">
                    <Activity className="h-3.5 w-3.5 text-primary-400 pulse-dot" />
                    {t("dashboard.agentsOnline", language)}
                </div>
            </motion.div>

            {/* Quick Stats from Real Weather */}
            {loadingWeather ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map(i => <div key={i} className="h-20 rounded-2xl bg-surface-800/60 animate-pulse" />)}
                </div>
            ) : cur ? (
                <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { icon: Thermometer, label: "Temperature", value: `${Math.round(cur.temperature_2m)}°C`, color: "text-orange-400", bg: "bg-orange-500/10" },
                        { icon: Droplets, label: "Humidity", value: `${cur.relative_humidity_2m}%`, color: "text-blue-400", bg: "bg-blue-500/10" },
                        { icon: Wind, label: "Wind Speed", value: `${Math.round(cur.wind_speed_10m)} km/h`, color: "text-cyan-400", bg: "bg-cyan-500/10" },
                        { icon: Sun, label: "UV Index", value: `${cur.uv_index}`, color: "text-amber-400", bg: "bg-amber-500/10" },
                    ].map((s) => (
                        <motion.div key={s.label} variants={itemVariants} className="stat-card">
                            <div className="flex items-center gap-3">
                                <div className={`h-10 w-10 rounded-xl ${s.bg} flex items-center justify-center`}>
                                    <s.icon className={`h-5 w-5 ${s.color}`} />
                                </div>
                                <div>
                                    <p className="text-xs text-surface-200/40">{s.label}</p>
                                    <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            ) : null}

            {/* Weather Chart + Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                    className="lg:col-span-2 glass-card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-semibold text-surface-100">24h Weather Overview</h3>
                        <Link href="/dashboard/forecast" className="text-xs text-primary-400 hover:underline flex items-center gap-1">
                            Full forecast <ArrowRight className="h-3 w-3" />
                        </Link>
                    </div>
                    {hourlyChart.length > 0 ? (
                        <div className="h-[240px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={hourlyChart}>
                                    <defs>
                                        <linearGradient id="gradTemp" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#fb923c" stopOpacity={0.3} />
                                            <stop offset="100%" stopColor="#fb923c" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="gradHum" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.2} />
                                            <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
                                    <XAxis dataKey="hour" tick={{ fill: "#475569", fontSize: 11 }} tickLine={false} axisLine={false} interval={3} />
                                    <YAxis tick={{ fill: "#475569", fontSize: 11 }} tickLine={false} axisLine={false} />
                                    <Tooltip contentStyle={{ background: "rgba(15,23,42,0.9)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: "0.75rem", fontSize: 12 }} />
                                    <Area type="monotone" dataKey="temp" stroke="#fb923c" fill="url(#gradTemp)" strokeWidth={2} name="Temp (°C)" />
                                    <Area type="monotone" dataKey="humidity" stroke="#3b82f6" fill="url(#gradHum)" strokeWidth={2} name="Humidity (%)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <div className="h-[240px] flex items-center justify-center">
                            <Loader2 className="h-6 w-6 text-surface-200/20 animate-spin" />
                        </div>
                    )}
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                    className="glass-card p-6 flex flex-col">
                    <h3 className="text-sm font-semibold text-surface-100 mb-4">Smart Farming Alerts</h3>
                    <div className="space-y-3 flex-1">
                        {alerts.length > 0 ? alerts.map((a, i) => (
                            <div key={i} className={`flex items-start gap-3 p-3 rounded-lg text-xs ${a.type === "danger" ? "bg-red-500/10 text-red-300" : a.type === "warning" ? "bg-amber-500/10 text-amber-300" : "bg-blue-500/10 text-blue-300"}`}>
                                <span className="text-base leading-none">{a.icon}</span>
                                <span>{a.message}</span>
                            </div>
                        )) : (
                            <div className="flex-1 flex flex-col items-center justify-center text-center py-6">
                                <div className="text-3xl mb-2">🌿</div>
                                <p className="text-sm text-surface-200/40">All conditions look good!</p>
                            </div>
                        )}
                    </div>
                    <div className="mt-4 pt-3 border-t border-surface-700/50">
                        <Link href="/dashboard/forecast" className="text-xs text-primary-400 hover:underline flex items-center gap-1">
                            View full weather <ArrowRight className="h-3 w-3" />
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Module Cards */}
            <div>
                <h3 className="text-sm font-semibold text-surface-200/50 uppercase tracking-wider mb-4">Modules</h3>
                <motion.div variants={containerVariants} initial="hidden" animate="visible"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {modules.map((m) => (
                        <motion.div key={m.href} variants={itemVariants}>
                            <Link href={m.href} className="block h-full">
                                <div className={`h-full rounded-2xl border ${m.border} bg-gradient-to-br ${m.gradient} p-5 group cursor-pointer transition-all hover:shadow-lg backdrop-blur-sm`}>
                                    <div className="flex items-start justify-between">
                                        <m.icon className={`h-7 w-7 ${m.iconColor} mb-3`} />
                                        <ArrowRight className="h-4 w-4 text-surface-200/20 group-hover:text-surface-200/50 group-hover:translate-x-1 transition-all" />
                                    </div>
                                    <h3 className="text-base font-semibold text-surface-100 mb-1">{t(m.title as any, language)}</h3>
                                    <p className="text-xs text-surface-200/40">{t(m.desc as any, language)}</p>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
