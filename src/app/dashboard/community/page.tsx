"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import {
    MapPin,
    AlertTriangle,
    Shield,
    Users,
    TrendingUp,
    ChevronRight,
    ExternalLink,
} from "lucide-react";

// Dynamic import for Leaflet (SSR incompatible)
const MapContainer = dynamic(
    () => import("react-leaflet").then((m) => m.MapContainer),
    { ssr: false }
);
const TileLayer = dynamic(
    () => import("react-leaflet").then((m) => m.TileLayer),
    { ssr: false }
);
const CircleMarker = dynamic(
    () => import("react-leaflet").then((m) => m.CircleMarker),
    { ssr: false }
);
const Popup = dynamic(
    () => import("react-leaflet").then((m) => m.Popup),
    { ssr: false }
);

// Fake outbreak reports
const REPORTS = [
    { id: 1, lat: 17.385, lng: 78.4867, disease: "Bacterial Leaf Blight", crop: "Rice", severity: "High", farmer: "Ramesh K.", time: "2h ago", radius: 12 },
    { id: 2, lat: 17.42, lng: 78.55, disease: "Brown Spot", crop: "Rice", severity: "Medium", farmer: "Suresh P.", time: "5h ago", radius: 8 },
    { id: 3, lat: 17.35, lng: 78.42, disease: "Leaf Smut", crop: "Wheat", severity: "Low", farmer: "Aarti V.", time: "1d ago", radius: 6 },
    { id: 4, lat: 17.45, lng: 78.38, disease: "Tungro Virus", crop: "Rice", severity: "Critical", farmer: "Govind S.", time: "3h ago", radius: 15 },
    { id: 5, lat: 17.30, lng: 78.50, disease: "Powdery Mildew", crop: "Tomato", severity: "High", farmer: "Priya M.", time: "8h ago", radius: 10 },
    { id: 6, lat: 17.37, lng: 78.60, disease: "Anthracnose", crop: "Cotton", severity: "Medium", farmer: "Dinesh R.", time: "12h ago", radius: 7 },
    { id: 7, lat: 17.50, lng: 78.47, disease: "Bacterial Leaf Blight", crop: "Rice", severity: "High", farmer: "Lakshmi B.", time: "6h ago", radius: 11 },
];

function getSeverityColor(sev: string) {
    switch (sev) {
        case "Critical": return "#dc2626";
        case "High": return "#ef4444";
        case "Medium": return "#f59e0b";
        case "Low": return "#22c55e";
        default: return "#94a3b8";
    }
}

export default function CommunityPage() {
    const [isClient, setIsClient] = useState(false);
    const [selectedReport, setSelectedReport] = useState<(typeof REPORTS)[0] | null>(null);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const insights = [
        { icon: TrendingUp, text: "Wheat rust cases increased by 23% within 10km this week.", type: "warning" },
        { icon: Users, text: "7 farmers in your region reported Rice diseases today.", type: "info" },
        { icon: Shield, text: "Your crop type (Rice) is at moderate local risk.", type: "caution" },
    ];

    return (
        <div className="space-y-8 pt-12 lg:pt-0">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-rose-500/15 flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-rose-400" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-surface-100">Community Alerts</h1>
                        <p className="text-sm text-surface-200/50">Community Agent — Location-Based Disease Mapping</p>
                    </div>
                </div>
            </motion.div>

            {/* Insights */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
                {insights.map((ins, i) => (
                    <div
                        key={i}
                        className={`glass-card p-4 flex items-start gap-3 text-xs ${ins.type === "warning"
                            ? "border-amber-500/15"
                            : ins.type === "caution"
                                ? "border-red-500/15"
                                : "border-blue-500/15"
                            }`}
                    >
                        <ins.icon
                            className={`h-4 w-4 shrink-0 mt-0.5 ${ins.type === "warning" ? "text-amber-400" : ins.type === "caution" ? "text-red-400" : "text-blue-400"
                                }`}
                        />
                        <span className="text-surface-200/70">{ins.text}</span>
                    </div>
                ))}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Map */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="lg:col-span-2 glass-card overflow-hidden"
                >
                    <div className="p-4 border-b border-surface-700/50 flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-surface-100">Outbreak Map</h3>
                        <div className="flex items-center gap-4 text-[10px] text-surface-200/40">
                            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-500" /> High</span>
                            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500" /> Medium</span>
                            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-green-500" /> Low</span>
                        </div>
                    </div>
                    <div className="h-[400px] md:h-[500px]">
                        {isClient && (
                            <>
                                <link
                                    rel="stylesheet"
                                    href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
                                />
                                <MapContainer
                                    center={[17.385, 78.4867]}
                                    zoom={11}
                                    className="h-full w-full"
                                    style={{ background: "#0f172a" }}
                                >
                                    <TileLayer
                                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                                        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                                    />
                                    {REPORTS.map((r) => (
                                        <CircleMarker
                                            key={r.id}
                                            center={[r.lat, r.lng]}
                                            radius={r.radius}
                                            fillColor={getSeverityColor(r.severity)}
                                            color={getSeverityColor(r.severity)}
                                            fillOpacity={0.35}
                                            weight={1.5}
                                            eventHandlers={{
                                                click: () => setSelectedReport(r),
                                            }}
                                        >
                                            <Popup>
                                                <div className="text-xs space-y-1">
                                                    <div className="font-bold">{r.disease}</div>
                                                    <div>Crop: {r.crop}</div>
                                                    <div>Severity: {r.severity}</div>
                                                    <div>By: {r.farmer} · {r.time}</div>
                                                </div>
                                            </Popup>
                                        </CircleMarker>
                                    ))}
                                </MapContainer>
                            </>
                        )}
                    </div>
                </motion.div>

                {/* Reports List */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass-card p-4 max-h-[580px] overflow-y-auto"
                >
                    <h3 className="text-sm font-semibold text-surface-100 mb-4">
                        Recent Reports ({REPORTS.length})
                    </h3>
                    <div className="space-y-2">
                        {REPORTS.map((r) => (
                            <button
                                key={r.id}
                                onClick={() => setSelectedReport(r)}
                                className={`w-full text-left p-3 rounded-xl transition-all text-xs ${selectedReport?.id === r.id
                                    ? "bg-primary-500/10 border border-primary-500/20"
                                    : "bg-surface-800/40 hover:bg-surface-800/80 border border-transparent"
                                    }`}
                            >
                                <div className="flex items-center justify-between mb-1.5">
                                    <span className="font-semibold text-surface-200">{r.disease}</span>
                                    <span
                                        className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${r.severity === "Critical" || r.severity === "High"
                                            ? "risk-high"
                                            : r.severity === "Medium"
                                                ? "risk-medium"
                                                : "risk-low"
                                            }`}
                                    >
                                        {r.severity}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between text-surface-200/40">
                                    <span>{r.crop} · {r.farmer}</span>
                                    <span>{r.time}</span>
                                </div>
                            </button>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
