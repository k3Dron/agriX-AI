"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    PhoneCall,
    ShieldCheck,
    Sprout,
    Loader2,
    ChevronRight,
    ArrowLeft,
} from "lucide-react";
import {
    RecaptchaVerifier,
    signInWithPhoneNumber,
    ConfirmationResult,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

declare global {
    interface Window {
        recaptchaVerifier: RecaptchaVerifier;
    }
}

export default function LoginPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [step, setStep] = useState<"phone" | "otp" | "profile">("phone");
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [name, setName] = useState("");
    const [landSize, setLandSize] = useState("");
    const [crops, setCrops] = useState<string[]>([]);
    const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        if (!loading && user) router.replace("/dashboard");
    }, [user, loading, router]);

    useEffect(() => {
        if (typeof window !== "undefined" && !window.recaptchaVerifier) {
            window.recaptchaVerifier = new RecaptchaVerifier(
                auth,
                "recaptcha-container",
                { size: "invisible" }
            );
        }
    }, []);

    const sendOtp = async () => {
        if (!phone || phone.length < 10) {
            setError("Enter a valid 10-digit phone number");
            return;
        }
        setBusy(true);
        setError("");
        try {
            const fullPhone = phone.startsWith("+") ? phone : `+91${phone}`;
            const result = await signInWithPhoneNumber(
                auth,
                fullPhone,
                window.recaptchaVerifier
            );
            setConfirmation(result);
            setStep("otp");
        } catch (e: unknown) {
            const err = e as { message?: string };
            setError(err.message || "Failed to send OTP. Try again.");
        }
        setBusy(false);
    };

    const verifyOtp = async () => {
        if (!confirmation) return;
        const code = otp.join("");
        if (code.length !== 6) { setError("Enter all 6 digits"); return; }
        setBusy(true);
        setError("");
        try {
            const cred = await confirmation.confirm(code);
            // Check if profile exists
            const snap = await getDoc(doc(db, "users", cred.user.uid));
            if (snap.exists()) {
                router.replace("/dashboard");
            } else {
                setStep("profile");
            }
        } catch {
            setError("Invalid OTP. Please try again.");
        }
        setBusy(false);
    };

    const saveProfile = async () => {
        if (!auth.currentUser) return;
        if (!name.trim()) { setError("Please enter your name"); return; }
        setBusy(true);
        setError("");
        try {
            await setDoc(doc(db, "users", auth.currentUser.uid), {
                uid: auth.currentUser.uid,
                name: name.trim(),
                phone: auth.currentUser.phoneNumber,
                location: { lat: 0, lng: 0, address: "" },
                cropTypes: crops.length > 0 ? crops : ["Rice"],
                landSize: landSize || "1",
                createdAt: Date.now(),
            });
            router.replace("/dashboard");
        } catch {
            setError("Failed to save profile. Try again.");
        }
        setBusy(false);
    };

    const handleOtpKey = (i: number, val: string) => {
        if (!/^\d*$/.test(val)) return;
        const next = [...otp];
        next[i] = val.slice(-1);
        setOtp(next);
        if (val && i < 5) otpRefs.current[i + 1]?.focus();
        if (!val && i > 0) otpRefs.current[i - 1]?.focus();
    };

    const CROP_OPTIONS = ["Rice", "Wheat", "Tomato", "Cotton", "Maize", "Soybean", "Sugarcane", "Onion"];

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-surface-900">
            <Loader2 className="h-8 w-8 animate-spin text-primary-400" />
        </div>
    );

    return (
        <div className="min-h-screen bg-surface-900 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary-500/5 blur-3xl" />
                <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-3xl" />
                <div className="absolute inset-0" style={{
                    backgroundImage: "radial-gradient(circle at 1px 1px, rgba(34,197,94,0.04) 1px, transparent 0)",
                    backgroundSize: "40px 40px"
                }} />
            </div>

            <div id="recaptcha-container" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md relative z-10"
            >
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-primary-500 to-emerald-600 mb-4 shadow-lg shadow-primary-500/20">
                        <Sprout className="h-8 w-8 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-surface-100">agriX AI</h1>
                    <p className="text-sm text-surface-200/50 mt-1">Smart farming for every farmer</p>
                </div>

                <div className="glass-card p-8">
                    <AnimatePresence mode="wait">
                        {step === "phone" && (
                            <motion.div key="phone" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="h-10 w-10 rounded-xl bg-primary-500/15 flex items-center justify-center">
                                        <PhoneCall className="h-5 w-5 text-primary-400" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-semibold text-surface-100">Login with Phone</h2>
                                        <p className="text-xs text-surface-200/40">We'll send a verification code</p>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <label className="text-xs text-surface-200/50 mb-2 block">Phone Number</label>
                                    <div className="flex gap-2">
                                        <span className="flex items-center px-3 rounded-xl bg-surface-800/80 border border-surface-700 text-sm text-surface-200/60 shrink-0">+91</span>
                                        <input
                                            type="tel"
                                            maxLength={10}
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                                            onKeyDown={(e) => e.key === "Enter" && sendOtp()}
                                            placeholder="9876543210"
                                            className="flex-1 px-4 py-3 rounded-xl bg-surface-800/80 border border-surface-700 text-sm text-surface-200 placeholder-surface-200/30 focus:outline-none focus:border-primary-500/50 transition-colors"
                                        />
                                    </div>
                                </div>

                                {error && <p className="text-xs text-red-400 mb-3">{error}</p>}

                                <button
                                    onClick={sendOtp}
                                    disabled={busy}
                                    className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-600 to-emerald-600 hover:from-primary-500 hover:to-emerald-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                                >
                                    {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Send OTP <ChevronRight className="h-4 w-4" /></>}
                                </button>

                                <p className="text-xs text-surface-200/30 text-center mt-4">
                                    By continuing, you agree to our Terms of Service
                                </p>
                            </motion.div>
                        )}

                        {step === "otp" && (
                            <motion.div key="otp" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                <button onClick={() => setStep("phone")} className="flex items-center gap-1 text-xs text-surface-200/40 hover:text-surface-200 mb-5 transition-colors">
                                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                                </button>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="h-10 w-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                                        <ShieldCheck className="h-5 w-5 text-emerald-400" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-semibold text-surface-100">Verify OTP</h2>
                                        <p className="text-xs text-surface-200/40">Sent to +91 {phone}</p>
                                    </div>
                                </div>

                                <div className="flex gap-2 mb-6 justify-center">
                                    {otp.map((digit, i) => (
                                        <input
                                            key={i}
                                            ref={(el) => { otpRefs.current[i] = el; }}
                                            type="text"
                                            inputMode="numeric"
                                            maxLength={1}
                                            value={digit}
                                            onChange={(e) => handleOtpKey(i, e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === "Backspace" && !otp[i] && i > 0) otpRefs.current[i - 1]?.focus();
                                            }}
                                            className="h-12 w-12 text-center rounded-xl bg-surface-800/80 border border-surface-700 text-lg font-bold text-surface-100 focus:outline-none focus:border-primary-500/50 transition-colors"
                                        />
                                    ))}
                                </div>

                                {error && <p className="text-xs text-red-400 mb-3">{error}</p>}

                                <button
                                    onClick={verifyOtp}
                                    disabled={busy}
                                    className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-600 to-emerald-600 hover:from-primary-500 hover:to-emerald-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                                >
                                    {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Verify & Continue <ChevronRight className="h-4 w-4" /></>}
                                </button>

                                <button onClick={sendOtp} className="w-full text-center text-xs text-surface-200/30 hover:text-primary-400 mt-3 transition-colors">
                                    Resend OTP
                                </button>
                            </motion.div>
                        )}

                        {step === "profile" && (
                            <motion.div key="profile" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="h-10 w-10 rounded-xl bg-amber-500/15 flex items-center justify-center">
                                        <Sprout className="h-5 w-5 text-amber-400" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-semibold text-surface-100">Create Your Profile</h2>
                                        <p className="text-xs text-surface-200/40">Tell us about your farm</p>
                                    </div>
                                </div>

                                <div className="space-y-4 mb-5">
                                    <div>
                                        <label className="text-xs text-surface-200/50 mb-1.5 block">Your Name *</label>
                                        <input
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="e.g. Ramesh Kumar"
                                            className="w-full px-4 py-3 rounded-xl bg-surface-800/80 border border-surface-700 text-sm text-surface-200 placeholder-surface-200/30 focus:outline-none focus:border-primary-500/50 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs text-surface-200/50 mb-1.5 block">Land Size (acres)</label>
                                        <input
                                            type="number"
                                            value={landSize}
                                            onChange={(e) => setLandSize(e.target.value)}
                                            placeholder="e.g. 2.5"
                                            className="w-full px-4 py-3 rounded-xl bg-surface-800/80 border border-surface-700 text-sm text-surface-200 placeholder-surface-200/30 focus:outline-none focus:border-primary-500/50 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs text-surface-200/50 mb-2 block">Crops You Grow (select all that apply)</label>
                                        <div className="flex flex-wrap gap-2">
                                            {CROP_OPTIONS.map((c) => (
                                                <button
                                                    key={c}
                                                    type="button"
                                                    onClick={() => setCrops(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])}
                                                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${crops.includes(c) ? "bg-primary-500/20 border border-primary-500/40 text-primary-300" : "bg-surface-800/60 border border-surface-700/50 text-surface-200/50 hover:border-primary-500/20"}`}
                                                >
                                                    {c}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {error && <p className="text-xs text-red-400 mb-3">{error}</p>}

                                <button
                                    onClick={saveProfile}
                                    disabled={busy}
                                    className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-600 to-emerald-600 hover:from-primary-500 hover:to-emerald-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                                >
                                    {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Start Farming Smarter <ChevronRight className="h-4 w-4" /></>}
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <p className="text-center text-xs text-surface-200/20 mt-6">
                    agriX AI · Empowering Indian Farmers
                </p>
            </motion.div>
        </div>
    );
}
