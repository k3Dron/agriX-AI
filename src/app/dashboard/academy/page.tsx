"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
    Play,
    Search,
    BookOpen,
    ExternalLink,
    ChevronRight,
    TrendingUp,
    Clock,
    Eye,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import Image from "next/image";

const VIDEOS = [
    {
        id: "1",
        title: "Identifying Rice Bacterial Leaf Blight",
        category: "Diseases",
        duration: "5:20",
        thumbnail: "/thumbnails/rice_blight.png",
        views: "12K",
        crop: "Rice",
    },
    {
        id: "2",
        title: "Organic Pest Control: Neem Oil Guide",
        category: "Pesticides",
        duration: "8:45",
        thumbnail: "/thumbnails/neem_pest.png",
        views: "8.5K",
        crop: "All",
    },
    {
        id: "3",
        title: "Maximizing Corn Yield in Dry Seasons",
        category: "New Crops",
        duration: "12:10",
        thumbnail: "/thumbnails/corn_yield.png",
        views: "15K",
        crop: "Corn",
    },
    {
        id: "4",
        title: "Soil Health: The Foundation of Success",
        category: "Soil Health",
        duration: "10:30",
        thumbnail: "/thumbnails/soil_health.png",
        views: "9.2K",
        crop: "All",
    },
    {
        id: "5",
        title: "Transitioning to Sustainable Cotton",
        category: "New Crops",
        duration: "15:20",
        thumbnail: "/thumbnails/cotton_crop.png",
        views: "5.4K",
        crop: "Cotton",
    },
    {
        id: "6",
        title: "Precision Irrigation Techniques",
        category: "Efficiency",
        duration: "7:15",
        thumbnail: "/thumbnails/irrigation.png",
        views: "11K",
        crop: "All",
    },
];

export const ACADEMY_VIDEOS = VIDEOS; // export for use in Advisory

const CATEGORIES = ["All", "Diseases", "New Crops", "Soil Health", "Pesticides", "Efficiency"];

export default function AcademyPage() {
    const { language } = useAppStore();
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [playingVideo, setPlayingVideo] = useState<string | null>(null);

    const filteredVideos = VIDEOS.filter((v) => {
        const matchesCategory = activeCategory === "All" || v.category === activeCategory;
        const matchesSearch = v.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="space-y-8 pt-12 lg:pt-0">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-primary-500/15 flex items-center justify-center">
                            <BookOpen className="h-5 w-5 text-primary-400" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-surface-100">{t("academy.title", language)}</h1>
                            <p className="text-sm text-surface-200/50">{t("academy.subtitle", language)}</p>
                        </div>
                    </div>
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-surface-200/30" />
                        <input
                            type="text"
                            placeholder={t("academy.search", language)}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg bg-surface-800/80 border border-surface-700 text-sm focus:outline-none focus:border-primary-500/30"
                        />
                    </div>
                </div>
            </motion.div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap
              ${activeCategory === cat
                                ? "bg-primary-500/15 text-primary-400 border border-primary-500/20"
                                : "text-surface-200/50 hover:text-surface-200"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Video Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredVideos.map((v, i) => (
                    <motion.div
                        key={v.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="glass-card group cursor-pointer overflow-hidden border-transparent hover:border-primary-500/20"
                        onClick={() => setPlayingVideo(playingVideo === v.id ? null : v.id)}
                    >
                        {/* Thumbnail */}
                        <div className="relative h-44 overflow-hidden bg-surface-800">
                            <Image
                                src={v.thumbnail}
                                alt={v.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-all flex items-center justify-center">
                                <div className={`rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform
                  ${playingVideo === v.id ? "h-14 w-14 bg-primary-500/40" : "h-12 w-12"}`}>
                                    <Play className={`text-white fill-white ${playingVideo === v.id ? "h-7 w-7" : "h-6 w-6"}`} />
                                </div>
                            </div>
                            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/70 text-[10px] font-bold text-white flex items-center gap-1">
                                <Clock className="h-2.5 w-2.5" /> {v.duration}
                            </div>
                            {v.crop !== "All" && (
                                <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-primary-600/80 text-[10px] font-bold text-white">
                                    {v.crop}
                                </div>
                            )}
                        </div>

                        {/* Video Info */}
                        <div className="p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-[10px] uppercase tracking-wider text-primary-400 font-bold bg-primary-500/5 px-2 py-0.5 rounded">
                                    {v.category}
                                </span>
                                <span className="text-[10px] text-surface-200/30 flex items-center gap-1">
                                    <Eye className="h-2.5 w-2.5" /> {v.views}
                                </span>
                            </div>
                            <h3 className="font-semibold text-surface-100 group-hover:text-primary-400 transition-colors mb-3 text-sm leading-snug">
                                {v.title}
                            </h3>
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-primary-400 flex items-center gap-1 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                    Watch Lesson <ChevronRight className="h-3 w-3" />
                                </span>
                                <ExternalLink className="h-3 w-3 text-surface-200/20" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Featured Explore Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="glass-card p-6 border-primary-500/20 bg-gradient-to-r from-primary-500/5 to-transparent"
            >
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="h-20 w-20 rounded-2xl bg-primary-500/10 flex items-center justify-center shrink-0">
                        <TrendingUp className="h-10 w-10 text-primary-400" />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                        <h2 className="text-xl font-bold text-surface-100 mb-2">{t("academy.explore", language)}</h2>
                        <p className="text-sm text-surface-200/50 mb-4">
                            Discover crops that are resilient to current regional weather patterns.
                            Use the Sensor Hub simulator to visualize potential yields before you plant.
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                            {["Sugarcane Guide", "Tomato Greenhouse", "Soybean Basics", "Potato Farming"].map((tag) => (
                                <span key={tag} className="px-3 py-1 rounded-full bg-surface-800 text-xs text-surface-200/70 border border-surface-700 hover:border-primary-500/20 cursor-pointer transition-all">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                    <button className="px-6 py-3 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-500 transition-all shrink-0">
                        View All Courses
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
