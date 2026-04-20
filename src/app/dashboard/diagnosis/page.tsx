"use client";

import { motion } from "framer-motion";
import { useState, useRef, useCallback } from "react";
import {
    Upload, Microscope, AlertTriangle, CheckCircle2,
    Zap, Eye, Leaf, X, ExternalLink, ShoppingCart,
    Video, Loader2,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { t } from "@/lib/i18n";

interface DiagResult {
    disease: string;
    confidence: number;
    severity: "Low" | "Medium" | "High" | "Critical";
    remedies: string[];
    products?: { name: string; searchTerm: string }[];
    videoSearch?: string;
    modelLabel?: string;
    allPredictions?: { label: string; score: number }[];
    fallback?: boolean;
}

export default function DiagnosisPage() {
    const { language } = useAppStore();
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState<DiagResult | null>(null);
    const [heatmapVisible, setHeatmapVisible] = useState(false);
    const [error, setError] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);
    const addDiagnosis = useAppStore((s) => s.addDiagnosis);

    const handleFile = useCallback((file: File) => {
        if (file.size > 10 * 1024 * 1024) {
            setError("File too large. Max 10MB.");
            return;
        }
        const reader = new FileReader();
        reader.onload = (e) => {
            setUploadedImage(e.target?.result as string);
            setResult(null);
            setHeatmapVisible(false);
            setError("");
        };
        reader.readAsDataURL(file);
    }, []);

    const handleDrop = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault();
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith("image/")) handleFile(file);
        },
        [handleFile]
    );

    const runAnalysis = async () => {
        if (!uploadedImage) return;
        setAnalyzing(true);
        setHeatmapVisible(false);
        setError("");

        try {
            const res = await fetch("/api/diagnosis", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ image: uploadedImage }),
            });
            const data = await res.json();

            if (data.error) {
                setError(data.error);
                setAnalyzing(false);
                return;
            }

            setResult(data);
            addDiagnosis({
                id: Date.now().toString(),
                disease: data.disease,
                confidence: data.confidence,
                severity: data.severity,
                remedies: data.remedies,
                timestamp: Date.now(),
                imageUrl: uploadedImage,
            });
        } catch {
            setError("Failed to analyze. Please check connection and try again.");
        }
        setAnalyzing(false);
    };

    const getSeverityStyle = (sev: string) => {
        switch (sev) {
            case "Low": return "risk-low";
            case "Medium": return "risk-medium";
            case "High": return "risk-high";
            case "Critical": return "bg-red-500/20 text-red-400";
            default: return "risk-low";
        }
    };

    return (
        <div className="space-y-8 pt-12 lg:pt-0">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex items-center gap-3 mb-1">
                    <div className="h-10 w-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                        <Microscope className="h-5 w-5 text-emerald-400" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-surface-100">{t("diagnosis.title", language)}</h1>
                        <p className="text-sm text-surface-200/50">{t("diagnosis.subtitle", language)}</p>
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Upload Section */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="space-y-4">
                    <div
                        onDrop={handleDrop}
                        onDragOver={(e) => e.preventDefault()}
                        onClick={() => fileInputRef.current?.click()}
                        className={`glass-card p-8 min-h-[350px] flex flex-col items-center justify-center cursor-pointer transition-all hover:border-primary-500/30 ${uploadedImage ? "p-4" : ""}`}
                    >
                        {uploadedImage ? (
                            <div className="relative w-full">
                                <img src={uploadedImage} alt="Uploaded leaf" className="w-full h-[300px] object-contain rounded-lg" />
                                {heatmapVisible && (
                                    <div className="absolute inset-0 rounded-lg" style={{
                                        background: "radial-gradient(ellipse at 55% 45%, rgba(239,68,68,0.5) 0%, rgba(245,158,11,0.3) 30%, rgba(34,197,94,0.15) 60%, transparent 80%)",
                                        mixBlendMode: "multiply",
                                    }} />
                                )}
                                <button onClick={(e) => { e.stopPropagation(); setUploadedImage(null); setResult(null); }}
                                    className="absolute top-2 right-2 h-8 w-8 rounded-full bg-surface-900/80 flex items-center justify-center hover:bg-red-500/50 transition-colors">
                                    <X className="h-4 w-4 text-surface-200" />
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="h-16 w-16 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-4">
                                    <Upload className="h-8 w-8 text-primary-400" />
                                </div>
                                <p className="text-surface-200 font-medium mb-1">{t("diagnosis.upload", language)}</p>
                                <p className="text-xs text-surface-200/40">Supports JPG, PNG, WebP — Max 10MB</p>
                            </>
                        )}
                    </div>
                    <input ref={fileInputRef} type="file" accept="image/*" className="hidden"
                        onChange={(e) => { const file = e.target.files?.[0]; if (file) handleFile(file); }} />

                    {error && <p className="text-xs text-red-400 flex items-center gap-1"><AlertTriangle className="h-3.5 w-3.5" />{error}</p>}

                    <div className="flex gap-3">
                        <button onClick={runAnalysis} disabled={!uploadedImage || analyzing}
                            className="flex-1 px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-500 disabled:bg-surface-700 disabled:text-surface-200/30 text-white font-semibold transition-all flex items-center justify-center gap-2">
                            {analyzing ? (
                                <><Loader2 className="h-4 w-4 animate-spin" /> Analyzing with AI...</>
                            ) : (
                                <><Zap className="h-4 w-4" /> {t("diagnosis.runDiagnosis", language)}</>
                            )}
                        </button>
                        {result && result.disease !== "Healthy" && (
                            <button onClick={() => setHeatmapVisible(!heatmapVisible)}
                                className={`px-4 py-3 rounded-xl border transition-all flex items-center gap-2 text-sm ${heatmapVisible ? "border-red-500/30 bg-red-500/10 text-red-400" : "border-surface-700 text-surface-200/60 hover:border-primary-500/20"}`}>
                                <Eye className="h-4 w-4" /> {heatmapVisible ? "Hide" : "Show"} Heatmap
                            </button>
                        )}
                    </div>
                </motion.div>

                {/* Results Section */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="space-y-4">
                    {analyzing && (
                        <div className="glass-card p-8 flex flex-col items-center justify-center min-h-[350px]">
                            <div className="relative mb-6">
                                <div className="h-20 w-20 rounded-full border-2 border-primary-500/20 border-t-primary-400 animate-spin" />
                                <Microscope className="h-8 w-8 text-primary-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                            </div>
                            <p className="text-surface-200 font-medium">Analyzing with HuggingFace AI</p>
                            <p className="text-xs text-surface-200/40 mt-1">Sending to plant disease model...</p>
                            <div className="mt-6 space-y-2 w-full max-w-xs">
                                {["Uploading image...", "Running inference...", "Identifying disease...", "Preparing recommendations..."].map((step, i) => (
                                    <motion.div key={step} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.6 }}
                                        className="flex items-center gap-2 text-xs text-surface-200/50">
                                        <div className="h-1.5 w-1.5 rounded-full bg-primary-400 pulse-dot" />{step}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}

                    {result && !analyzing && (
                        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card overflow-hidden">
                            {/* Disease Name Banner */}
                            <div className={`p-4 ${result.disease === "Healthy" ? "bg-gradient-to-r from-green-500/15 to-transparent" : "bg-gradient-to-r from-red-500/15 to-transparent"}`}>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        {result.disease === "Healthy" ? <CheckCircle2 className="h-6 w-6 text-green-400" /> : <AlertTriangle className="h-6 w-6 text-red-400" />}
                                        <div>
                                            <h3 className="font-bold text-surface-100 text-lg">{result.disease}</h3>
                                            <p className="text-xs text-surface-200/50">
                                                {result.fallback ? "Simulated result (model busy)" : "Detected by HuggingFace AI"}
                                            </p>
                                        </div>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityStyle(result.severity)}`}>{result.severity}</span>
                                </div>
                            </div>

                            <div className="p-5 space-y-5">
                                {/* Confidence Bar */}
                                <div>
                                    <div className="flex justify-between text-xs mb-2">
                                        <span className="text-surface-200/50">Confidence Level</span>
                                        <span className="text-primary-400 font-semibold">{result.confidence}%</span>
                                    </div>
                                    <div className="h-2.5 bg-surface-800 rounded-full overflow-hidden">
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${result.confidence}%` }} transition={{ duration: 1 }}
                                            className="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full" />
                                    </div>
                                </div>

                                {/* Other predictions */}
                                {result.allPredictions && result.allPredictions.length > 1 && (
                                    <div>
                                        <h4 className="text-xs font-semibold text-surface-200/50 mb-2">Other Possibilities</h4>
                                        <div className="flex flex-wrap gap-1.5">
                                            {result.allPredictions.slice(1, 4).map((p, i) => (
                                                <span key={i} className="px-2 py-1 rounded-lg bg-surface-800/60 text-[10px] text-surface-200/40">
                                                    {p.label} ({p.score}%)
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Remedies */}
                                <div>
                                    <h4 className="text-sm font-semibold text-surface-200 mb-3 flex items-center gap-2">
                                        <Leaf className="h-4 w-4 text-primary-400" /> Recommended Actions
                                    </h4>
                                    <div className="space-y-2">
                                        {result.remedies.map((r, i) => (
                                            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                                                className="flex items-start gap-3 p-3 rounded-lg bg-surface-800/50 text-xs text-surface-200/70">
                                                <span className="font-mono text-primary-400 shrink-0">{String(i + 1).padStart(2, "0")}</span>{r}
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* Helpful Resources */}
                                {result.disease !== "Healthy" && (
                                    <div className="border-t border-surface-700/50 pt-5 space-y-4">
                                        <h4 className="text-sm font-semibold text-surface-200 flex items-center gap-2">
                                            <ExternalLink className="h-4 w-4 text-primary-400" /> Helpful Resources
                                        </h4>

                                        {/* Video Links */}
                                        {result.videoSearch && (
                                            <a href={`https://www.youtube.com/results?search_query=${result.videoSearch}`}
                                                target="_blank" rel="noopener noreferrer"
                                                className="flex items-center gap-3 p-3 rounded-xl bg-red-500/5 border border-red-500/10 hover:border-red-500/30 transition-all group">
                                                <div className="h-9 w-9 rounded-lg bg-red-500/15 flex items-center justify-center shrink-0">
                                                    <Video className="h-4 w-4 text-red-400" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-xs font-medium text-surface-200 group-hover:text-red-400 transition-colors">
                                                        Watch treatment videos on YouTube
                                                    </p>
                                                    <p className="text-[10px] text-surface-200/30">Search: {result.disease} treatment</p>
                                                </div>
                                                <ExternalLink className="h-3.5 w-3.5 text-surface-200/20 group-hover:text-red-400 transition-colors" />
                                            </a>
                                        )}

                                        {/* Product Links */}
                                        {result.products && result.products.length > 0 && (
                                            <div className="space-y-2">
                                                <p className="text-xs text-surface-200/40 flex items-center gap-1"><ShoppingCart className="h-3 w-3" /> Recommended Products</p>
                                                {result.products.map((p, i) => (
                                                    <a key={i} href={`https://www.amazon.in/s?k=${p.searchTerm}`}
                                                        target="_blank" rel="noopener noreferrer"
                                                        className="flex items-center gap-3 p-2.5 rounded-lg bg-amber-500/5 border border-amber-500/10 hover:border-amber-500/30 transition-all group">
                                                        <ShoppingCart className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                                                        <span className="text-xs text-surface-200/70 group-hover:text-amber-300 transition-colors flex-1">{p.name}</span>
                                                        <span className="text-[9px] text-surface-200/20">Amazon.in</span>
                                                    </a>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}

                    {!analyzing && !result && (
                        <div className="glass-card p-8 flex flex-col items-center justify-center min-h-[350px] text-center">
                            <div className="h-16 w-16 rounded-2xl bg-surface-800 flex items-center justify-center mb-4">
                                <Microscope className="h-8 w-8 text-surface-200/20" />
                            </div>
                            <p className="text-surface-200/40 text-sm">Upload a leaf image and click &quot;Run Diagnosis&quot;</p>
                            <p className="text-xs text-surface-200/25 mt-2">Uses HuggingFace MobileNet plant disease model for real AI detection</p>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}
