"use client";

import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import {
    ShieldCheck, Droplets, Bug, Sprout, Thermometer,
    SlidersHorizontal, Leaf, ArrowRight, AlertTriangle,
    CheckCircle2, Wheat,
} from "lucide-react";
import {
    ResponsiveContainer, RadarChart, Radar, PolarGrid,
    PolarAngleAxis, PolarRadiusAxis,
} from "recharts";
import { useAppStore } from "@/lib/store";
import { t } from "@/lib/i18n";

// ─── Crop-Specific Thresholds ────────────────────────────────
interface CropProfile {
    name: string;
    emoji: string;
    optimalTemp: [number, number];
    optimalHumidity: [number, number];
    blightHumidity: number;   // fungal/blight risk threshold
    heatStress: number;       // heat stress temperature
    frostRisk: number;        // cold damage
    waterNeed: "high" | "medium" | "low";
    pests: string[];
    fertilizer: string;
}

const CROP_PROFILES: Record<string, CropProfile> = {
    Rice: {
        name: "Rice (Paddy)", emoji: "🌾",
        optimalTemp: [25, 35], optimalHumidity: [60, 80],
        blightHumidity: 75, heatStress: 40, frostRisk: 15,
        waterNeed: "high",
        pests: ["Stem borer", "Brown planthopper", "Blast fungus"],
        fertilizer: "NPK 120-60-40 kg/ha (split application)",
    },
    Wheat: {
        name: "Wheat", emoji: "🌿",
        optimalTemp: [12, 25], optimalHumidity: [40, 60],
        blightHumidity: 65, heatStress: 32, frostRisk: 5,
        waterNeed: "medium",
        pests: ["Aphids", "Powdery mildew", "Yellow rust"],
        fertilizer: "NPK 100-50-40 kg/ha (basal + top dressing)",
    },
    Tomato: {
        name: "Tomato", emoji: "🍅",
        optimalTemp: [20, 30], optimalHumidity: [50, 70],
        blightHumidity: 70, heatStress: 35, frostRisk: 10,
        waterNeed: "medium",
        pests: ["Whitefly", "Fruit borer", "Late blight"],
        fertilizer: "NPK 80-60-80 kg/ha + Calcium foliar spray",
    },
    Cotton: {
        name: "Cotton", emoji: "💮",
        optimalTemp: [25, 35], optimalHumidity: [50, 65],
        blightHumidity: 70, heatStress: 40, frostRisk: 15,
        waterNeed: "medium",
        pests: ["Pink bollworm", "Jassids", "Wilt"],
        fertilizer: "NPK 90-45-45 kg/ha + Micronutrients",
    },
    Maize: {
        name: "Maize (Corn)", emoji: "🌽",
        optimalTemp: [20, 30], optimalHumidity: [50, 70],
        blightHumidity: 72, heatStress: 38, frostRisk: 10,
        waterNeed: "medium",
        pests: ["Fall armyworm", "Stalk rot", "Common rust"],
        fertilizer: "NPK 150-60-40 kg/ha (split nitrogen)",
    },
    Soybean: {
        name: "Soybean", emoji: "🫘",
        optimalTemp: [20, 30], optimalHumidity: [60, 70],
        blightHumidity: 75, heatStress: 35, frostRisk: 10,
        waterNeed: "low",
        pests: ["Stem fly", "Semilooper", "Soybean rust"],
        fertilizer: "NPK 30-60-40 kg/ha + Rhizobium inoculation",
    },
};

const ADVICE_SECTIONS = [
    { id: "irrigation", icon: Droplets, title: "Irrigation", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/15" },
    { id: "fertilizer", icon: Sprout, title: "Fertilizer", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/15" },
    { id: "pesticide", icon: Bug, title: "Pest & Disease", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/15" },
    { id: "soil", icon: Leaf, title: "Soil Health", color: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/15" },
];

function getCropAdvice(crop: CropProfile, humidity: number, temperature: number) {
    const tempInRange = temperature >= crop.optimalTemp[0] && temperature <= crop.optimalTemp[1];
    const humInRange = humidity >= crop.optimalHumidity[0] && humidity <= crop.optimalHumidity[1];
    const tooHot = temperature > crop.heatStress;
    const tooCold = temperature < crop.frostRisk;
    const blightRisk = humidity > crop.blightHumidity;

    return {
        irrigation: {
            tips: [
                crop.waterNeed === "high"
                    ? humidity > crop.optimalHumidity[1]
                        ? `${crop.name} can tolerate current high humidity but reduce irrigation frequency.`
                        : `${crop.name} requires high water — maintain consistent watering schedule (${crop.waterNeed === "high" ? "2-3x daily" : "1x daily"}).`
                    : humidity > crop.optimalHumidity[1]
                        ? `Reduce watering — ${crop.name} doesn't need extra moisture at ${humidity}% humidity.`
                        : `Standard watering schedule is fine for ${crop.name} at current humidity.`,
                tooHot
                    ? `⚠️ HEAT STRESS at ${temperature}°C! Water early morning (5-6 AM) and late evening only. ${crop.name} starts stressing above ${crop.heatStress}°C.`
                    : tooCold
                        ? `⚠️ FROST RISK at ${temperature}°C! ${crop.name} can be damaged below ${crop.frostRisk}°C. Avoid irrigation — wet soil increases frost damage.`
                        : `Optimal: ${temperature}°C is within ${crop.name}'s comfort zone (${crop.optimalTemp[0]}-${crop.optimalTemp[1]}°C).`,
                "Ensure drainage channels are clear to prevent waterlogging.",
            ],
            risk: tooHot || humidity > crop.optimalHumidity[1] + 10 ? "High Need" : !humInRange ? "Moderate" : "Low Need",
        },
        fertilizer: {
            tips: [
                `Recommended for ${crop.name}: ${crop.fertilizer}`,
                tooHot
                    ? `🚫 Avoid fertilizer application at ${temperature}°C — root burn risk is high for ${crop.name}.`
                    : tempInRange
                        ? `✅ Current ${temperature}°C is ideal for fertilizer absorption by ${crop.name}.`
                        : `Temperature ${temperature}°C is outside optimal range. Apply with caution.`,
                blightRisk
                    ? `High humidity (${humidity}%) can reduce foliar spray effectiveness. Use soil application instead.`
                    : "Foliar micronutrient spray recommended for faster absorption.",
                "Soil test before major applications. Target pH 6.0-7.5.",
            ],
            risk: tooHot ? "Caution" : tempInRange ? "Optimal" : "Monitor",
        },
        pesticide: {
            tips: [
                blightRisk
                    ? `🔴 HIGH ALERT: ${humidity}% humidity exceeds ${crop.blightHumidity}% threshold — ${crop.pests[2] || "fungal"} outbreak risk is CRITICAL for ${crop.name}.`
                    : `Low fungal pressure at ${humidity}% humidity (threshold: ${crop.blightHumidity}% for ${crop.name}).`,
                `Key pests for ${crop.name}: ${crop.pests.join(", ")}. Scout fields regularly.`,
                tooHot
                    ? `Apply pesticide in early morning or late evening — heat reduces efficacy and increases phytotoxicity.`
                    : "Apply pesticide in calm weather (wind < 10 km/h) for best coverage.",
                "Use neem-based organic spray as first-line defense before chemical pesticides.",
            ],
            risk: blightRisk ? "Urgent" : "Low",
        },
        soil: {
            tips: [
                `${crop.name} performs best with soil pH 6.0-7.5 and organic matter > 2%.`,
                humidity > crop.optimalHumidity[1] + 15
                    ? `⚠️ Excess moisture (${humidity}%) — soil-borne pathogens like ${crop.pests[2] || "root rot"} can thrive. Improve drainage.`
                    : "Current moisture levels are healthy for soil biome activity.",
                "Add organic compost (2-3 tons/ha) to improve water retention and microbial health.",
                "Annual soil testing for macro (N, P, K) and micro (Zn, Fe, B) nutrients recommended.",
            ],
            risk: humidity > crop.optimalHumidity[1] + 15 ? "Watch" : "Healthy",
        },
    };
}

export default function AdvisoryPage() {
    const { language, userCrops } = useAppStore();
    const [selectedCrop, setSelectedCrop] = useState("Rice");
    const [humidity, setHumidity] = useState(65);
    const [temperature, setTemperature] = useState(28);
    const [activeSection, setActiveSection] = useState("irrigation");

    const crop = CROP_PROFILES[selectedCrop]!;
    const advice = useMemo(() => getCropAdvice(crop, humidity, temperature), [crop, humidity, temperature]);

    const tempInRange = temperature >= crop.optimalTemp[0] && temperature <= crop.optimalTemp[1];
    const humInRange = humidity >= crop.optimalHumidity[0] && humidity <= crop.optimalHumidity[1];

    const radarData = [
        { subject: "Irrigation", value: humidity > crop.optimalHumidity[1] ? 30 : humidity < crop.optimalHumidity[0] ? 90 : 60 },
        { subject: "Fertilizer", value: temperature > crop.heatStress ? 30 : tempInRange ? 85 : 55 },
        { subject: "Pest Risk", value: humidity > crop.blightHumidity ? 90 : 25 },
        { subject: "Soil", value: humidity > crop.optimalHumidity[1] + 15 ? 50 : 85 },
        { subject: "Disease", value: Math.min(100, Math.round((humidity - crop.optimalHumidity[0]) * 1.5 + Math.max(0, temperature - crop.optimalTemp[1]) * 3)) },
    ];

    const currentAdvice = advice[activeSection as keyof typeof advice];

    return (
        <div className="space-y-8 pt-12 lg:pt-0">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-amber-500/15 flex items-center justify-center">
                        <ShieldCheck className="h-5 w-5 text-amber-400" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-surface-100">{t("advisory.title", language)}</h1>
                        <p className="text-sm text-surface-200/50">{t("advisory.subtitle", language)}</p>
                    </div>
                </div>
            </motion.div>

            {/* Crop Selector */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="glass-card p-4">
                <div className="flex items-center gap-2 mb-3">
                    <Wheat className="h-4 w-4 text-primary-400" />
                    <h3 className="text-sm font-semibold text-surface-100">Select Crop</h3>
                    <span className="text-xs text-surface-200/30 ml-auto">Thresholds change per crop</span>
                </div>
                <div className="flex flex-wrap gap-2">
                    {Object.entries(CROP_PROFILES).map(([key, c]) => {
                        const isUserCrop = userCrops.includes(key);
                        return (
                            <button
                                key={key}
                                onClick={() => setSelectedCrop(key)}
                                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2
                                    ${selectedCrop === key
                                        ? "bg-primary-500/15 text-primary-400 border border-primary-500/30"
                                        : "text-surface-200/50 hover:text-surface-200 hover:bg-surface-800/50 border border-transparent"
                                    }`}
                            >
                                <span>{c.emoji}</span> {c.name}
                                {isUserCrop && <span className="text-[9px] text-primary-400/60 font-bold">YOUR CROP</span>}
                            </button>
                        );
                    })}
                </div>
            </motion.div>

            {/* Crop Info Bar */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="stat-card">
                    <p className="text-[10px] text-surface-200/30 mb-0.5">Optimal Temp</p>
                    <p className="text-sm font-bold text-orange-400">{crop.optimalTemp[0]}-{crop.optimalTemp[1]}°C</p>
                    <div className={`mt-1 text-[10px] flex items-center gap-1 ${tempInRange ? "text-green-400" : "text-red-400"}`}>
                        {tempInRange ? <CheckCircle2 className="h-2.5 w-2.5" /> : <AlertTriangle className="h-2.5 w-2.5" />}
                        {tempInRange ? "In range" : `Current: ${temperature}°C`}
                    </div>
                </div>
                <div className="stat-card">
                    <p className="text-[10px] text-surface-200/30 mb-0.5">Optimal Humidity</p>
                    <p className="text-sm font-bold text-blue-400">{crop.optimalHumidity[0]}-{crop.optimalHumidity[1]}%</p>
                    <div className={`mt-1 text-[10px] flex items-center gap-1 ${humInRange ? "text-green-400" : "text-red-400"}`}>
                        {humInRange ? <CheckCircle2 className="h-2.5 w-2.5" /> : <AlertTriangle className="h-2.5 w-2.5" />}
                        {humInRange ? "In range" : `Current: ${humidity}%`}
                    </div>
                </div>
                <div className="stat-card">
                    <p className="text-[10px] text-surface-200/30 mb-0.5">Water Need</p>
                    <p className="text-sm font-bold text-cyan-400 capitalize">{crop.waterNeed}</p>
                    <p className="text-[10px] text-surface-200/20 mt-1">Blight threshold: {crop.blightHumidity}%</p>
                </div>
                <div className="stat-card">
                    <p className="text-[10px] text-surface-200/30 mb-0.5">Key Pests</p>
                    <p className="text-xs font-medium text-amber-400 leading-tight">{crop.pests.slice(0, 2).join(", ")}</p>
                    <p className="text-[10px] text-surface-200/20 mt-1">+{crop.pests.length - 2 > 0 ? crop.pests.length - 2 : ""} more</p>
                </div>
            </motion.div>

            {/* What-If Simulator */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-card p-6">
                <div className="flex items-center gap-2 mb-6">
                    <SlidersHorizontal className="h-4 w-4 text-primary-400" />
                    <h3 className="text-sm font-semibold text-surface-100">{t("advisory.whatIf", language)}</h3>
                    <span className="text-xs text-surface-200/30 ml-auto">Adjust parameters to see {crop.name} response</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2"><Droplets className="h-4 w-4 text-blue-400" /><span className="text-sm text-surface-200">{t("common.humidity", language)}</span></div>
                            <span className={`text-sm font-bold ${humInRange ? "text-blue-400" : "text-red-400"}`}>{humidity}%</span>
                        </div>
                        <input type="range" min={20} max={100} value={humidity} onChange={(e) => setHumidity(Number(e.target.value))}
                            className="w-full h-2 bg-surface-800 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-400 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-blue-500/30" />
                        <div className="flex justify-between text-[10px] text-surface-200/20 mt-1">
                            <span>20%</span>
                            <span className="text-blue-400/40">Optimal: {crop.optimalHumidity[0]}-{crop.optimalHumidity[1]}%</span>
                            <span>100%</span>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2"><Thermometer className="h-4 w-4 text-orange-400" /><span className="text-sm text-surface-200">{t("common.temperature", language)}</span></div>
                            <span className={`text-sm font-bold ${tempInRange ? "text-orange-400" : "text-red-400"}`}>{temperature}°C</span>
                        </div>
                        <input type="range" min={0} max={50} value={temperature} onChange={(e) => setTemperature(Number(e.target.value))}
                            className="w-full h-2 bg-surface-800 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-orange-400 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-orange-500/30" />
                        <div className="flex justify-between text-[10px] text-surface-200/20 mt-1">
                            <span>0°C</span>
                            <span className="text-orange-400/40">Optimal: {crop.optimalTemp[0]}-{crop.optimalTemp[1]}°C</span>
                            <span>50°C</span>
                        </div>
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Radar Chart */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
                    <h3 className="text-sm font-semibold text-surface-100 mb-1">{crop.emoji} {crop.name} Health Radar</h3>
                    <p className="text-[10px] text-surface-200/30 mb-4">Higher = more intervention needed</p>
                    <div className="h-[260px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart data={radarData}>
                                <PolarGrid stroke="#1e293b" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: "#94a3b8", fontSize: 11 }} />
                                <PolarRadiusAxis tick={false} domain={[0, 100]} axisLine={false} />
                                <Radar dataKey="value" stroke="#22c55e" fill="#22c55e" fillOpacity={0.15} strokeWidth={2} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Advisory Tabs + Content */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2 space-y-4">
                    <div className="flex gap-2 overflow-x-auto pb-2">
                        {ADVICE_SECTIONS.map((s) => {
                            const Icon = s.icon;
                            return (
                                <button key={s.id} onClick={() => setActiveSection(s.id)}
                                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all
                                        ${activeSection === s.id ? `${s.bg} ${s.color} border ${s.border}` : "text-surface-200/50 hover:text-surface-200 hover:bg-surface-800/50"}`}>
                                    <Icon className="h-4 w-4" />{s.title}
                                </button>
                            );
                        })}
                    </div>

                    <div className="glass-card p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-semibold text-surface-100">
                                {crop.emoji} {ADVICE_SECTIONS.find((s) => s.id === activeSection)?.title} — {crop.name}
                            </h3>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${currentAdvice.risk === "Urgent" || currentAdvice.risk === "High Need" ? "risk-high"
                                : currentAdvice.risk === "Caution" || currentAdvice.risk === "Watch" || currentAdvice.risk === "Monitor" || currentAdvice.risk === "Moderate" ? "risk-medium"
                                    : "risk-low"
                                }`}>{currentAdvice.risk}</span>
                        </div>
                        <div className="space-y-3">
                            {currentAdvice.tips.map((tip, i) => (
                                <motion.div key={`${selectedCrop}-${activeSection}-${i}`} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                                    className={`flex items-start gap-3 p-3 rounded-lg text-sm text-surface-200/70 ${tip.includes("⚠️") || tip.includes("🔴") || tip.includes("🚫") ? "bg-red-500/5 border border-red-500/10" : "bg-surface-800/50"}`}>
                                    <ArrowRight className="h-4 w-4 text-primary-400 mt-0.5 shrink-0" />{tip}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
