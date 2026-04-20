"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
    ShoppingCart,
    TrendingUp,
    TrendingDown,
    Plus,
    History,
    IndianRupee,
    ChevronRight,
    Search,
    Filter,
    Package,
    Loader2,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from "recharts";
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";

// Simulated market data for trends
const CROP_PRICES = [
    { day: "Mon", rice: 2400, wheat: 2100, tomato: 1800 },
    { day: "Tue", rice: 2450, wheat: 2150, tomato: 1600 },
    { day: "Wed", rice: 2420, wheat: 2200, tomato: 1900 },
    { day: "Thu", rice: 2500, wheat: 2180, tomato: 2100 },
    { day: "Fri", rice: 2550, wheat: 2250, tomato: 2300 },
    { day: "Sat", rice: 2530, wheat: 2300, tomato: 2200 },
    { day: "Sun", rice: 2600, wheat: 2350, tomato: 2500 },
];

const CROPS = ["Rice", "Wheat", "Tomato", "Onion", "Potato", "Cotton", "Maize"];

interface Listing {
    id: string;
    crop: string;
    quantity: number;
    price: number;
    status: "active" | "sold";
    createdAt: any;
    farmerName: string;
}

export default function MarketPage() {
    const { language } = useAppStore();
    const { profile } = useAuth();
    const [activeTab, setActiveTab] = useState<"trends" | "sell" | "history">("trends");
    const [listings, setListings] = useState<Listing[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCrop, setSelectedCrop] = useState("Rice");

    // Form state
    const [formCrop, setFormCrop] = useState("Rice");
    const [quantity, setQuantity] = useState("");
    const [price, setPrice] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [feedback, setFeedback] = useState<{ type: "success" | "error", msg: string } | null>(null);

    useEffect(() => {
        const q = query(collection(db, "listings"), orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Listing[];
            setListings(data);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const handleSell = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!quantity || !price) return;

        setIsSubmitting(true);
        setFeedback(null);

        try {
            await addDoc(collection(db, "listings"), {
                crop: formCrop,
                quantity: Number(quantity),
                price: Number(price),
                status: "active",
                farmerName: profile?.name || "Farmer",
                farmerId: profile?.uid || "unknown",
                createdAt: serverTimestamp(),
            });
            setFeedback({ type: "success", msg: "Listing posted successfully!" });
            setQuantity("");
            setPrice("");
            setTimeout(() => setActiveTab("history"), 1500);
        } catch (err) {
            setFeedback({ type: "error", msg: "Failed to post listing. Try again." });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold gradient-text">{t("market.title", language)}</h1>
                    <p className="text-surface-200 mt-1">{t("market.subtitle", language)}</p>
                </div>

                <div className="flex p-1 bg-surface-800/80 rounded-xl border border-surface-700/50 backdrop-blur-sm self-start">
                    {[
                        { id: "trends", label: t("market.trends", language), icon: TrendingUp },
                        { id: "sell", label: t("market.sell", language), icon: Plus },
                        { id: "history", label: t("market.recentDeals", language), icon: History },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id
                                    ? "bg-primary-500 text-white shadow-lg glow-green"
                                    : "text-surface-200 hover:text-white"
                                }`}
                        >
                            <tab.icon className="h-4 w-4" />
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Trends View */}
            {activeTab === "trends" && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Price Chart */}
                    <div className="lg:col-span-2 glass-card p-6 space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold flex items-center gap-2 text-surface-100">
                                <TrendingUp className="h-5 w-5 text-primary-400" />
                                {t("market.trends", language)}
                            </h3>
                            <div className="flex gap-2 h-9">
                                {["Rice", "Wheat", "Tomato"].map(crop => (
                                    <button
                                        key={crop}
                                        onClick={() => setSelectedCrop(crop)}
                                        className={`px-3 rounded-lg text-xs font-bold transition-all border ${selectedCrop === crop
                                                ? "bg-primary-500/10 border-primary-500/50 text-primary-400"
                                                : "bg-surface-800 border-surface-700 text-surface-300 hover:border-surface-600"
                                            }`}
                                    >
                                        {crop}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={CROP_PRICES}>
                                    <defs>
                                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                    <XAxis
                                        dataKey="day"
                                        stroke="#94a3b8"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <YAxis
                                        stroke="#94a3b8"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={(val) => `₹${val}`}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #1e293b", borderRadius: "12px" }}
                                        itemStyle={{ color: "#10b981" }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey={selectedCrop.toLowerCase()}
                                        stroke="#10b981"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorPrice)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Market Snapshots */}
                    <div className="space-y-4">
                        <div className="glass-card p-5">
                            <h4 className="text-sm font-bold text-surface-200 mb-4 uppercase tracking-wider">Top Gainers</h4>
                            <div className="space-y-4">
                                {[
                                    { name: "Potato", price: 1800, change: "+12.4%", up: true },
                                    { name: "Cotton", price: 6200, change: "+8.1%", up: true },
                                    { name: "Rice", price: 2600, change: "+2.3%", up: true },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-surface-800/50 border border-surface-700/50">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                                                <Package className="h-5 w-5 text-green-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-surface-100">{item.name}</p>
                                                <p className="text-xs text-surface-300">₹{item.price}/Quintal</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-bold text-green-400">{item.change}</p>
                                            <TrendingUp className="h-3 w-3 text-green-400 ml-auto" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="glass-card p-5 border-yellow-500/10 bg-yellow-500/[0.02]">
                            <div className="flex items-center gap-2 text-yellow-500 mb-2">
                                <AlertCircle className="h-4 w-4" />
                                <span className="text-xs font-bold uppercase tracking-wider">Market Insight</span>
                            </div>
                            <p className="text-sm text-surface-200 leading-relaxed">
                                Demand for <span className="text-yellow-400 font-bold">Tomato</span> is surging in major markets due to supply chain disruptions. Prices expected to rise by 15% next week.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Sell View */}
            {activeTab === "sell" && (
                <div className="max-w-2xl mx-auto glass-card overflow-hidden">
                    <div className="bg-primary-500/10 border-b border-primary-500/20 p-6">
                        <h3 className="text-xl font-bold flex items-center gap-2 text-primary-400">
                            <ShoppingCart className="h-6 w-6" />
                            {t("market.sell", language)}
                        </h3>
                        <p className="text-sm text-primary-400/70 mt-1">List your harvest for sale to nearby buyers and traders.</p>
                    </div>

                    <form onSubmit={handleSell} className="p-8 space-y-6">
                        {feedback && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`p-4 rounded-xl flex items-center gap-3 ${feedback.type === "success" ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
                                    }`}
                            >
                                {feedback.type === "success" ? <CheckCircle2 className="h-5 w-5" /> : <AlertCircle className="h-5 w-5" />}
                                <span className="text-sm font-medium">{feedback.msg}</span>
                            </motion.div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-surface-200">Crop Type</label>
                                <select
                                    value={formCrop}
                                    onChange={(e) => setFormCrop(e.target.value)}
                                    className="w-full bg-surface-800 border border-surface-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition-all"
                                >
                                    {CROPS.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-surface-200">Quantity (Quintals)</label>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={(e) => setQuantity(e.target.value)}
                                    placeholder="e.g. 50"
                                    className="w-full bg-surface-800 border border-surface-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition-all placeholder:text-surface-400"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-surface-200">Expected Price (Per Quintal)</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400 font-bold">₹</span>
                                <input
                                    type="number"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    placeholder="e.g. 2400"
                                    className="w-full bg-surface-800 border border-surface-700 rounded-xl pl-8 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition-all placeholder:text-surface-400"
                                />
                            </div>
                        </div>

                        <button
                            disabled={isSubmitting}
                            className="w-full h-14 bg-primary-500 hover:bg-primary-600 disabled:opacity-50 text-white font-bold rounded-xl shadow-lg glow-green transition-all flex items-center justify-center gap-2"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                    Posting...
                                </>
                            ) : (
                                <>
                                    <Plus className="h-5 w-5" />
                                    Post Listing
                                </>
                            )}
                        </button>
                    </form>
                </div>
            )}

            {/* History View */}
            {activeTab === "history" && (
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold flex items-center gap-2 text-surface-100">
                            <History className="h-5 w-5 text-primary-400" />
                            {t("market.recentDeals", language)}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-surface-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-green-500 pulse-dot" />
                            Live Market Feed
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {loading ? (
                            Array(6).fill(0).map((_, i) => (
                                <div key={i} className="glass-card p-5 h-32 animate-pulse bg-surface-800/50" />
                            ))
                        ) : listings.length === 0 ? (
                            <div className="col-span-full h-64 flex flex-col items-center justify-center glass-card">
                                <ShoppingCart className="h-12 w-12 text-surface-400 mb-2 opacity-50" />
                                <p className="text-surface-300 font-medium">No recent activity. Be the first to list!</p>
                            </div>
                        ) : (
                            listings.map((item) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="glass-card p-5 group hover:border-primary-500/30 transition-all cursor-pointer"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="h-10 w-10 rounded-lg bg-primary-500/10 flex items-center justify-center">
                                            <Package className="h-5 w-5 text-primary-400" />
                                        </div>
                                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${item.status === "active" ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-surface-800 text-surface-400"
                                            }`}>
                                            {item.status}
                                        </span>
                                    </div>

                                    <h4 className="text-lg font-bold text-surface-100">{item.crop}</h4>
                                    <div className="flex items-center justify-between mt-1 text-sm">
                                        <div className="text-surface-300">
                                            <span className="font-bold text-surface-100">{item.quantity}</span> Quintals
                                        </div>
                                        <div className="text-primary-400 font-bold">
                                            ₹{item.price}<span className="text-[10px] text-surface-400 ml-0.5">/Q</span>
                                        </div>
                                    </div>

                                    <div className="mt-4 pt-4 border-t border-surface-700/50 flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="h-6 w-6 rounded-full bg-surface-700 flex items-center justify-center text-[10px] font-bold text-surface-200">
                                                {item.farmerName[0]}
                                            </div>
                                            <span className="text-xs text-surface-300">{item.farmerName}</span>
                                        </div>
                                        <ChevronRight className="h-4 w-4 text-surface-400 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
