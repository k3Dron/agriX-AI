"use client";

import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth-context";
import { useAppStore } from "@/lib/store";
import {
    User, Microscope, MessageSquare, Activity,
    Calendar, Leaf, Clock, AlertTriangle, CheckCircle2,
    MapPin, Sprout, Phone, LogOut,
} from "lucide-react";

export default function ProfilePage() {
    const { diagnosisHistory, chatMessages, sensorData } = useAppStore();
    const { user, profile, signOut } = useAuth();

    const displayName = profile?.name ?? "Farmer";
    const initials = displayName.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
    const createdAt = profile?.createdAt
        ? new Date(profile.createdAt).toLocaleDateString("en-IN", { month: "short", year: "numeric" })
        : "—";

    const stats = [
        { icon: Microscope, label: "Diagnoses", value: diagnosisHistory.length, color: "text-emerald-400", bg: "bg-emerald-500/10" },
        { icon: MessageSquare, label: "Chat Messages", value: chatMessages.length, color: "text-teal-400", bg: "bg-teal-500/10" },
        { icon: Activity, label: "Sensor Readings", value: sensorData.length, color: "text-violet-400", bg: "bg-violet-500/10" },
        { icon: Calendar, label: "Member Since", value: createdAt, color: "text-blue-400", bg: "bg-blue-500/10" },
    ];

    return (
        <div className="space-y-8 pt-12 lg:pt-0">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-surface-700 flex items-center justify-center">
                            <User className="h-5 w-5 text-surface-200" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-surface-100">Profile & History</h1>
                            <p className="text-sm text-surface-200/50">Your activity timeline</p>
                        </div>
                    </div>
                    <button
                        onClick={() => signOut()}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs hover:bg-red-500/20 transition-all"
                    >
                        <LogOut className="h-3.5 w-3.5" />
                        Sign Out
                    </button>
                </div>
            </motion.div>

            {/* Profile Card */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 flex flex-col sm:flex-row items-center gap-6">
                <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-2xl font-bold text-white shrink-0">
                    {initials}
                </div>
                <div className="text-center sm:text-left flex-1">
                    <h2 className="text-xl font-bold text-surface-100">{displayName}</h2>
                    <div className="flex flex-col sm:flex-row gap-2 mt-1">
                        {user?.phoneNumber && (
                            <p className="text-sm text-surface-200/50 flex items-center gap-1 justify-center sm:justify-start">
                                <Phone className="h-3 w-3" />{user.phoneNumber}
                            </p>
                        )}
                        {profile?.location?.address && (
                            <p className="text-sm text-surface-200/50 flex items-center gap-1 justify-center sm:justify-start">
                                <MapPin className="h-3 w-3" />{profile.location.address}
                            </p>
                        )}
                    </div>
                    {profile?.cropTypes && profile.cropTypes.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2 justify-center sm:justify-start">
                            {profile.cropTypes.map(c => (
                                <span key={c} className="px-2 py-0.5 rounded-full bg-primary-500/10 text-primary-400 text-xs flex items-center gap-1">
                                    <Leaf className="h-2.5 w-2.5" />{c}
                                </span>
                            ))}
                        </div>
                    )}
                    {profile?.landSize && (
                        <p className="text-xs text-surface-200/40 mt-2 flex items-center gap-1 justify-center sm:justify-start">
                            <Sprout className="h-3 w-3" />{profile.landSize} acres
                        </p>
                    )}
                </div>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s, i) => (
                    <motion.div
                        key={s.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="stat-card"
                    >
                        <div className={`h-9 w-9 rounded-lg ${s.bg} flex items-center justify-center mb-2`}>
                            <s.icon className={`h-4 w-4 ${s.color}`} />
                        </div>
                        <p className="text-xs text-surface-200/40">{s.label}</p>
                        <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
                    </motion.div>
                ))}
            </div>

            {/* Diagnosis History */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6">
                <h3 className="text-sm font-semibold text-surface-100 mb-4 flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary-400" />
                    Diagnosis History
                </h3>
                {diagnosisHistory.length === 0 ? (
                    <div className="text-center py-12">
                        <Microscope className="h-10 w-10 text-surface-200/15 mx-auto mb-3" />
                        <p className="text-sm text-surface-200/30">No diagnoses yet</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {diagnosisHistory.map((d, i) => (
                            <motion.div
                                key={d.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="flex items-center gap-4 p-3 rounded-xl bg-surface-800/40 hover:bg-surface-800/80 transition-colors"
                            >
                                {d.imageUrl ? (
                                    <img src={d.imageUrl} alt="" className="h-12 w-12 rounded-lg object-cover shrink-0" />
                                ) : (
                                    <div className="h-12 w-12 rounded-lg bg-surface-700 flex items-center justify-center shrink-0">
                                        <Leaf className="h-5 w-5 text-surface-200/20" />
                                    </div>
                                )}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-0.5">
                                        {d.disease === "Healthy" ? (
                                            <CheckCircle2 className="h-3.5 w-3.5 text-green-400" />
                                        ) : (
                                            <AlertTriangle className="h-3.5 w-3.5 text-red-400" />
                                        )}
                                        <span className="text-sm font-medium text-surface-200 truncate">{d.disease}</span>
                                    </div>
                                    <p className="text-xs text-surface-200/40">
                                        Confidence: {d.confidence}% · Severity: {d.severity}
                                    </p>
                                </div>
                                <span className="text-xs text-surface-200/20 shrink-0">
                                    {new Date(d.timestamp).toLocaleDateString()}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                )}
            </motion.div>
        </div>
    );
}
