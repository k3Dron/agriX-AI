"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
    Leaf,
    LayoutDashboard,
    Microscope,
    CloudSun,
    ShieldCheck,
    Cpu,
    MapPin,
    MessageSquare,
    User,
    ChevronLeft,
    Menu,
    Languages,
    ShoppingCart,
    Video,
    ScrollText,
    LogOut,
} from "lucide-react";
import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { useAuth } from "@/lib/auth-context";
import { LANGUAGE_NAMES, type Language, t } from "@/lib/i18n";

const navItems = [
    { href: "/dashboard", label: "nav.dashboard", icon: LayoutDashboard },
    { href: "/dashboard/diagnosis", label: "nav.diagnosis", icon: Microscope },
    { href: "/dashboard/forecast", label: "nav.forecast", icon: CloudSun },
    { href: "/dashboard/advisory", label: "nav.advisory", icon: ShieldCheck },
    { href: "/dashboard/market", label: "nav.market", icon: ShoppingCart },
    { href: "/dashboard/hardware", label: "nav.sensorHub", icon: Cpu },
    { href: "/dashboard/community", label: "nav.community", icon: MapPin },
    { href: "/dashboard/learning", label: "nav.learning", icon: Video },
    { href: "/dashboard/schemes", label: "nav.schemes", icon: ScrollText },
    { href: "/dashboard/chat", label: "nav.chat", icon: MessageSquare },
    { href: "/dashboard/profile", label: "nav.profile", icon: User },
];

export default function Sidebar() {
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [langOpen, setLangOpen] = useState(false);
    const { language, setLanguage } = useAppStore();
    const { profile, signOut } = useAuth();

    const isActive = (href: string) =>
        href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href);

    const NavContent = () => (
        <>
            {/* Brand */}
            <div className="flex items-center gap-3 px-4 pt-6 pb-8">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-500/15 glow-green">
                    <Leaf className="h-5 w-5 text-primary-400" />
                </div>
                {!collapsed && (
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="overflow-hidden"
                    >
                        <h1 className="text-lg font-bold gradient-text whitespace-nowrap">
                            agriX AI
                        </h1>
                        <p className="text-[10px] text-surface-200/50 tracking-wider uppercase">
                            Smart Crop Assistant
                        </p>
                    </motion.div>
                )}
            </div>

            {/* Nav Links */}
            <nav className="flex-1 px-3 space-y-1">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={cn("nav-link group", active && "active")}
                        >
                            <Icon className={cn("h-[18px] w-[18px] shrink-0 transition-colors", active ? "text-primary-400" : "text-slate-500 group-hover:text-slate-300")} />
                            {!collapsed && (
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="truncate"
                                >
                                    {t(item.label as any, language)}
                                </motion.span>
                            )}
                            {active && !collapsed && (
                                <motion.div
                                    layoutId="nav-indicator"
                                    className="ml-auto h-1.5 w-1.5 rounded-full bg-primary-400 pulse-dot"
                                />
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Language Switcher */}
            <div className="px-3 mb-2">
                <div className="relative">
                    <button
                        onClick={() => setLangOpen(!langOpen)}
                        className={cn(
                            "w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium transition-all",
                            "bg-surface-800/50 hover:bg-surface-800 border border-surface-700/50 hover:border-primary-500/20",
                            langOpen && "border-primary-500/30 bg-surface-800"
                        )}
                    >
                        <Languages className="h-3.5 w-3.5 text-primary-400 shrink-0" />
                        {!collapsed && (
                            <span className="text-surface-200 truncate">{LANGUAGE_NAMES[language]}</span>
                        )}
                    </button>

                    <AnimatePresence>
                        {langOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 5, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 5, scale: 0.95 }}
                                className="absolute bottom-full left-0 right-0 mb-1 rounded-xl bg-surface-800 border border-surface-700 overflow-hidden shadow-xl z-50"
                            >
                                {(Object.keys(LANGUAGE_NAMES) as Language[]).map((lang) => (
                                    <button
                                        key={lang}
                                        onClick={() => {
                                            setLanguage(lang);
                                            setLangOpen(false);
                                        }}
                                        className={cn(
                                            "w-full text-left px-3 py-2.5 text-xs hover:bg-primary-500/10 transition-colors flex items-center justify-between",
                                            language === lang ? "text-primary-400 font-bold bg-primary-500/5" : "text-surface-200"
                                        )}
                                    >
                                        <span>{LANGUAGE_NAMES[lang]}</span>
                                        <span className="text-[10px] text-surface-200/30 uppercase">{lang}</span>
                                    </button>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Footer */}
            <div className="px-3 pb-4 mt-auto space-y-2">
                <div className={cn("glass-card p-3", collapsed && "p-2")}>
                    {!collapsed ? (
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-xs font-bold text-white shrink-0">
                                {profile?.name?.[0]?.toUpperCase() ?? "F"}
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-surface-200 truncate">
                                    {profile?.name ?? "Farmer"}
                                </p>
                                <p className="text-[10px] text-primary-400 flex items-center gap-1">
                                    <span className="h-1.5 w-1.5 rounded-full bg-primary-400 pulse-dot" />
                                    All agents online
                                </p>
                            </div>
                            <button onClick={() => signOut()} className="text-surface-200/30 hover:text-red-400 transition-colors" title="Sign out">
                                <LogOut className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    ) : (
                        <div className="flex justify-center">
                            <span className="h-2 w-2 rounded-full bg-primary-400 pulse-dot" />
                        </div>
                    )}
                </div>
            </div>
        </>
    );

    return (
        <>
            {/* Mobile trigger */}
            <button
                onClick={() => setMobileOpen(true)}
                className="fixed top-4 left-4 z-50 lg:hidden glass-card p-2"
            >
                <Menu className="h-5 w-5 text-surface-200" />
            </button>

            {/* Mobile overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setMobileOpen(false)}
                        className="fixed inset-0 bg-black/60 z-40 lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Mobile Sidebar */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.aside
                        initial={{ x: -280 }}
                        animate={{ x: 0 }}
                        exit={{ x: -280 }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed top-0 left-0 bottom-0 z-50 w-[260px] flex flex-col
                       bg-surface-900/95 backdrop-blur-xl border-r border-primary-500/10
                       lg:hidden"
                    >
                        <NavContent />
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Desktop Sidebar */}
            <aside
                className={cn(
                    "hidden lg:flex flex-col fixed top-0 left-0 bottom-0 z-30",
                    "bg-surface-900/80 backdrop-blur-xl border-r border-primary-500/8",
                    "transition-all duration-300",
                    collapsed ? "w-[72px]" : "w-[250px]"
                )}
            >
                <NavContent />
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="absolute -right-3 top-20 h-6 w-6 rounded-full
                     bg-surface-800 border border-primary-500/20
                     flex items-center justify-center
                     hover:bg-surface-700 transition-colors"
                >
                    <ChevronLeft
                        className={cn(
                            "h-3 w-3 text-primary-400 transition-transform",
                            collapsed && "rotate-180"
                        )}
                    />
                </button>
            </aside>
        </>
    );
}
