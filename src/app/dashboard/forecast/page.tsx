"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
    Thermometer, Droplets, Wind, Sun, CloudRain,
    Sprout, AlertTriangle, TrendingUp, Eye,
    Navigation, RefreshCw,
} from "lucide-react";
import {
    ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid
} from "recharts";

interface CurrentWeather {
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    precipitation: number;
    rain: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
    uv_index: number;
    soil_moisture_0_to_1cm: number;
}

interface DailyWeather {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum: number[];
    precipitation_probability_max: number[];
    wind_speed_10m_max: number[];
    uv_index_max: number[];
}

interface SmartAlert {
    type: string;
    message: string;
    icon: string;
}

interface WeatherData {
    current?: CurrentWeather;
    daily?: DailyWeather;
    smartAlerts?: SmartAlert[];
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function WeatherPage() {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(true);
    const [lat, setLat] = useState(17.385);
    const [lng, setLng] = useState(78.4867);
    const [error, setError] = useState("");
    const [refreshing, setRefreshing] = useState(false);

    const fetchWeather = useCallback(async (la: number, lo: number) => {
        setRefreshing(true);
        setError("");
        try {
            const res = await fetch(`/api/weather?lat=${la}&lng=${lo}`);
            const data = await res.json();
            if (data.error) throw new Error(data.error);
            setWeather(data);
        } catch {
            setError("Failed to load weather data. Check your connection.");
        }
        setRefreshing(false);
        setLoading(false);
    }, []);

    useEffect(() => {
        // Try to get user's real location
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setLat(pos.coords.latitude);
                    setLng(pos.coords.longitude);
                    fetchWeather(pos.coords.latitude, pos.coords.longitude);
                },
                () => fetchWeather(lat, lng)
            );
        } else {
            fetchWeather(lat, lng);
        }
    }, []);

    const cur = weather?.current;
    const daily = weather?.daily;
    const alerts = weather?.smartAlerts ?? [];

    const hourlyChart = weather
        ? Array.from({ length: 24 }, (_, i) => ({
            hour: `${i}:00`,
            temp: (weather as { hourly?: { temperature_2m?: number[] } }).hourly?.temperature_2m?.[i] ?? 0,
            humidity: (weather as { hourly?: { relative_humidity_2m?: number[] } }).hourly?.relative_humidity_2m?.[i] ?? 0,
            rain: (weather as { hourly?: { precipitation_probability?: number[] } }).hourly?.precipitation_probability?.[i] ?? 0,
        }))
        : [];

    if (loading) {
        return (
            <div className="space-y-8 pt-12 lg:pt-0">
                <div className="animate-pulse space-y-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-32 rounded-2xl bg-surface-800/60" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8 pt-12 lg:pt-0">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-blue-500/15 flex items-center justify-center">
                        <CloudRain className="h-5 w-5 text-blue-400" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-surface-100">Weather & Climate</h1>
                        <p className="text-sm text-surface-200/50 flex items-center gap-1">
                            <Navigation className="h-3 w-3" /> {lat.toFixed(2)}°N, {lng.toFixed(2)}°E · Open-Meteo
                        </p>
                    </div>
                </div>
                <button
                    onClick={() => fetchWeather(lat, lng)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-800/60 border border-surface-700/50 text-xs text-surface-200/60 hover:text-surface-200 hover:border-primary-500/20 transition-all"
                >
                    <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
                    Refresh
                </button>
            </motion.div>

            {error && (
                <div className="glass-card p-4 border-red-500/20 text-red-400 text-sm flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" /> {error}
                </div>
            )}

            {/* Current conditions grid */}
            {cur && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                    {[
                        { icon: Thermometer, label: "Temperature", value: `${Math.round(cur.temperature_2m)}°C`, sub: `Feels ${Math.round(cur.apparent_temperature)}°C`, color: "text-orange-400", bg: "bg-orange-500/10" },
                        { icon: Droplets, label: "Humidity", value: `${cur.relative_humidity_2m}%`, sub: `Rain: ${cur.rain}mm`, color: "text-blue-400", bg: "bg-blue-500/10" },
                        { icon: Wind, label: "Wind Speed", value: `${Math.round(cur.wind_speed_10m)} km/h`, sub: `Dir: ${cur.wind_direction_10m}°`, color: "text-cyan-400", bg: "bg-cyan-500/10" },
                        { icon: Sun, label: "UV Index", value: `${cur.uv_index}`, sub: cur.uv_index > 8 ? "Very High" : cur.uv_index > 5 ? "High" : "Moderate", color: "text-amber-400", bg: "bg-amber-500/10" },
                    ].map((s) => (
                        <div key={s.label} className="stat-card">
                            <div className="flex items-center gap-3">
                                <div className={`h-10 w-10 rounded-xl ${s.bg} flex items-center justify-center`}>
                                    <s.icon className={`h-5 w-5 ${s.color}`} />
                                </div>
                                <div>
                                    <p className="text-xs text-surface-200/40">{s.label}</p>
                                    <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
                                    <p className="text-[10px] text-surface-200/30">{s.sub}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            )}

            {/* Soil Moisture */}
            {cur && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-5">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <Sprout className="h-4 w-4 text-primary-400" />
                            <h3 className="text-sm font-semibold text-surface-100">Soil Moisture (0–1cm)</h3>
                        </div>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${cur.soil_moisture_0_to_1cm < 0.15 ? "bg-red-500/15 text-red-400" : cur.soil_moisture_0_to_1cm < 0.3 ? "bg-amber-500/15 text-amber-400" : "bg-green-500/15 text-green-400"}`}>
                            {cur.soil_moisture_0_to_1cm < 0.15 ? "Low — Irrigate soon" : cur.soil_moisture_0_to_1cm < 0.3 ? "Moderate" : "Good"}
                        </span>
                    </div>
                    <div className="h-3 bg-surface-800 rounded-full overflow-hidden">
                        <div
                            className="h-full rounded-full bg-gradient-to-r from-red-500 via-amber-500 to-emerald-500 transition-all"
                            style={{ width: `${Math.min(cur.soil_moisture_0_to_1cm * 200, 100)}%` }}
                        />
                    </div>
                    <div className="flex justify-between text-[10px] text-surface-200/30 mt-1">
                        <span>Dry (0)</span>
                        <span>Optimal</span>
                        <span>Saturated</span>
                    </div>
                </motion.div>
            )}

            {/* Chart + Smart Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 glass-card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-semibold text-surface-100">24h Temperature & Humidity</h3>
                        <div className="flex items-center gap-3 text-[10px]">
                            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-orange-400 inline-block" /> Temp</span>
                            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-blue-400 inline-block" /> Humidity</span>
                        </div>
                    </div>
                    <div className="h-[240px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={hourlyChart}>
                                <defs>
                                    <linearGradient id="gTemp" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#fb923c" stopOpacity={0.3} />
                                        <stop offset="100%" stopColor="#fb923c" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="gHum" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.2} />
                                        <stop offset="100%" stopColor="#60a5fa" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
                                <XAxis dataKey="hour" tick={{ fill: "#475569", fontSize: 10 }} tickLine={false} axisLine={false} interval={3} />
                                <YAxis tick={{ fill: "#475569", fontSize: 10 }} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: "rgba(15,23,42,0.9)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: "0.75rem", fontSize: 11 }} />
                                <Area type="monotone" dataKey="temp" stroke="#fb923c" fill="url(#gTemp)" strokeWidth={2} name="Temp (°C)" />
                                <Area type="monotone" dataKey="humidity" stroke="#60a5fa" fill="url(#gHum)" strokeWidth={2} name="Humidity (%)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="glass-card p-5 flex flex-col">
                    <div className="flex items-center gap-2 mb-4">
                        <AlertTriangle className="h-4 w-4 text-amber-400" />
                        <h3 className="text-sm font-semibold text-surface-100">Smart Farming Alerts</h3>
                    </div>
                    {alerts.length === 0 ? (
                        <div className="flex-1 flex flex-col items-center justify-center text-center py-6">
                            <div className="text-3xl mb-2">🌿</div>
                            <p className="text-sm text-surface-200/40">All conditions look good!</p>
                        </div>
                    ) : (
                        <div className="space-y-2 flex-1">
                            {alerts.map((a, i) => (
                                <div key={i} className={`p-3 rounded-xl text-xs flex items-start gap-2 ${a.type === "danger" ? "bg-red-500/10 text-red-300" : a.type === "warning" ? "bg-amber-500/10 text-amber-300" : "bg-blue-500/10 text-blue-300"}`}>
                                    <span className="text-base leading-none">{a.icon}</span>
                                    <span>{a.message}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </motion.div>
            </div>

            {/* 7-Day Forecast */}
            {daily && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6">
                    <div className="flex items-center gap-2 mb-5">
                        <TrendingUp className="h-4 w-4 text-primary-400" />
                        <h3 className="text-sm font-semibold text-surface-100">7-Day Forecast</h3>
                    </div>
                    <div className="grid grid-cols-7 gap-2">
                        {daily.time.map((t, i) => {
                            const date = new Date(t);
                            const rain = daily.precipitation_probability_max[i];
                            return (
                                <div key={t} className={`flex flex-col items-center gap-1.5 p-3 rounded-xl ${i === 0 ? "bg-primary-500/10 border border-primary-500/20" : "bg-surface-800/40"}`}>
                                    <span className="text-[10px] text-surface-200/40 font-medium">{DAYS[date.getDay()]}</span>
                                    <span className="text-lg">{rain > 60 ? "🌧️" : rain > 30 ? "🌦️" : "☀️"}</span>
                                    <span className="text-xs font-bold text-orange-400">{Math.round(daily.temperature_2m_max[i])}°</span>
                                    <span className="text-[10px] text-blue-400">{Math.round(daily.temperature_2m_min[i])}°</span>
                                    <div className="flex items-center gap-0.5">
                                        <Droplets className="h-2.5 w-2.5 text-blue-400" />
                                        <span className="text-[9px] text-surface-200/40">{rain}%</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>
            )}

            {/* Precipitation chart */}
            {daily && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass-card p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Eye className="h-4 w-4 text-blue-400" />
                        <h3 className="text-sm font-semibold text-surface-100">7-Day Rainfall (mm)</h3>
                    </div>
                    <div className="h-[150px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={daily.time.map((t, i) => ({
                                day: DAYS[new Date(t).getDay()],
                                rain: daily.precipitation_sum[i],
                            }))}>
                                <defs>
                                    <linearGradient id="gRain" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
                                <XAxis dataKey="day" tick={{ fill: "#475569", fontSize: 11 }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fill: "#475569", fontSize: 11 }} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: "rgba(15,23,42,0.9)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: "0.75rem", fontSize: 11 }} />
                                <Area type="monotone" dataKey="rain" stroke="#3b82f6" fill="url(#gRain)" strokeWidth={2} name="Rain (mm)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
