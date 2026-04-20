"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FileText, ChevronDown, ChevronUp, ExternalLink,
    CheckCircle2, ListChecks, IndianRupee, Users, Bot, Mic,
} from "lucide-react";

interface Scheme {
    id: string;
    name: string;
    shortName: string;
    emoji: string;
    description: string;
    benefit: string;
    eligibility: string[];
    documents: string[];
    steps: string[];
    link: string;
    color: string;
    bg: string;
    border: string;
}

const SCHEMES: Scheme[] = [
    {
        id: "pmkisan",
        name: "PM-Kisan Samman Nidhi",
        shortName: "PM-Kisan",
        emoji: "🌾",
        description: "Direct income support of ₹6,000/year to small and marginal farmers, paid in 3 installments of ₹2,000.",
        benefit: "₹6,000/year (₹2,000 × 3 installments)",
        eligibility: [
            "Small & marginal farmers with cultivable land",
            "Valid Aadhaar card",
            "Active bank account linked to Aadhaar",
            "Not an income tax payer",
            "Not a government employee",
        ],
        documents: ["Aadhaar Card", "Bank Passbook / Account Details", "Land Records (Khasra/Khatauni)", "Mobile Number"],
        steps: [
            "Visit pmkisan.gov.in or nearest CSC centre",
            "Click 'Farmer Corner' → 'New Farmer Registration'",
            "Enter Aadhaar number and State",
            "Fill your personal and bank details",
            "Submit land holding information",
            "Self-declaration and submit",
        ],
        link: "https://pmkisan.gov.in",
        color: "text-green-400",
        bg: "bg-green-500/10",
        border: "border-green-500/20",
    },
    {
        id: "pmfby",
        name: "Pradhan Mantri Fasal Bima Yojana",
        shortName: "PMFBY",
        emoji: "🛡️",
        description: "Crop insurance scheme providing financial support to farmers suffering crop loss/damage due to unforeseen events.",
        benefit: "Up to ₹2 Lakh crop insurance coverage at low premium (2% for Kharif, 1.5% for Rabi)",
        eligibility: [
            "All farmers growing notified crops",
            "Both loanee and non-loanee farmers",
            "Sharecroppers and tenant farmers",
        ],
        documents: ["Aadhaar Card", "Land Records", "Bank Account Details", "Sowing Certificate", "Loan Account Details (if applicable)"],
        steps: [
            "Visit pmfby.gov.in or nearest bank/CSC",
            "Contact your nearest agriculture office for notified crops",
            "Fill the application form before cut-off date",
            "Pay the applicable premium amount",
            "Receive acknowledgment receipt",
            "In case of loss, report to insurance company within 72 hours",
        ],
        link: "https://pmfby.gov.in",
        color: "text-blue-400",
        bg: "bg-blue-500/10",
        border: "border-blue-500/20",
    },
    {
        id: "kcc",
        name: "Kisan Credit Card",
        shortName: "KCC",
        emoji: "💳",
        description: "Credit facility to meet agriculture and allied activities short-term credit needs at low interest rates.",
        benefit: "Credit up to ₹3 Lakh at 4% interest (after 2% subsidy on prompt repayment)",
        eligibility: [
            "Individual farmers — owner cultivators",
            "Tenant farmers, oral lessees, sharecroppers",
            "SHGs / Joint Liability Groups",
        ],
        documents: ["Aadhaar Card", "PAN Card", "Land Records", "Recent Passport Photo", "Bank Account Details"],
        steps: [
            "Visit your nearest bank branch (any nationalized bank)",
            "Get KCC application form",
            "Submit with required documents",
            "Bank verifies land records and credit history",
            "KCC issued in 2-4 weeks",
            "ATM-enabled card delivered to your address",
        ],
        link: "https://www.nabard.org/content.aspx?id=591",
        color: "text-amber-400",
        bg: "bg-amber-500/10",
        border: "border-amber-500/20",
    },
    {
        id: "maha-shetkari",
        name: "Maharashtra Shetkari Sanman Yojana",
        shortName: "Shetkari Sanman",
        emoji: "🏛️",
        description: "Maharashtra state scheme providing additional ₹6,000/year income support to resident farmers (on top of PM-Kisan).",
        benefit: "₹6,000/year state support (₹500/month)",
        eligibility: [
            "Farmers domiciled in Maharashtra",
            "Owner of agricultural land in Maharashtra",
            "Already registered under PM-Kisan",
        ],
        documents: ["Maharashtra domicile certificate", "PM-Kisan registration number", "Land records", "Aadhaar & Bank details"],
        steps: [
            "Enroll in PM-Kisan first (mandatory)",
            "Visit aaplesarkar.mahaonline.gov.in",
            "Search for 'Shetkari Sanman Nidhi'",
            "Register with PM-Kisan ID and documents",
            "Verify via OTP on registered mobile",
            "Benefits auto-credited with PM-Kisan installments",
        ],
        link: "https://aaplesarkar.mahaonline.gov.in",
        color: "text-orange-400",
        bg: "bg-orange-500/10",
        border: "border-orange-500/20",
    },
];

function SchemeCard({ scheme }: { scheme: Scheme }) {
    const [open, setOpen] = useState(false);

    return (
        <motion.div
            layout
            className={`glass-card border ${scheme.border} overflow-hidden`}
        >
            <button
                onClick={() => setOpen(!open)}
                className="w-full p-5 flex items-start gap-4 text-left"
            >
                <div className={`h-12 w-12 rounded-xl ${scheme.bg} flex items-center justify-center text-2xl shrink-0`}>
                    {scheme.emoji}
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                        <div>
                            <h3 className="font-semibold text-surface-100">{scheme.name}</h3>
                            <p className="text-xs text-surface-200/40 mt-0.5">{scheme.description}</p>
                        </div>
                        {open ? <ChevronUp className="h-4 w-4 text-surface-200/40 shrink-0" /> : <ChevronDown className="h-4 w-4 text-surface-200/40 shrink-0" />}
                    </div>
                    <div className={`flex items-center gap-1.5 mt-2 ${scheme.color}`}>
                        <IndianRupee className="h-3.5 w-3.5" />
                        <span className="text-xs font-semibold">{scheme.benefit}</span>
                    </div>
                </div>
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="px-5 pb-5 grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-surface-700/50 pt-4">
                            {/* Eligibility */}
                            <div>
                                <div className="flex items-center gap-1.5 mb-2">
                                    <Users className="h-3.5 w-3.5 text-surface-200/40" />
                                    <span className="text-xs font-semibold text-surface-200/60 uppercase tracking-wider">Eligibility</span>
                                </div>
                                <ul className="space-y-1">
                                    {scheme.eligibility.map((e, i) => (
                                        <li key={i} className="flex items-start gap-1.5 text-xs text-surface-200/60">
                                            <CheckCircle2 className="h-3 w-3 text-green-400 mt-0.5 shrink-0" />
                                            {e}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Documents */}
                            <div>
                                <div className="flex items-center gap-1.5 mb-2">
                                    <FileText className="h-3.5 w-3.5 text-surface-200/40" />
                                    <span className="text-xs font-semibold text-surface-200/60 uppercase tracking-wider">Documents Needed</span>
                                </div>
                                <ul className="space-y-1">
                                    {scheme.documents.map((d, i) => (
                                        <li key={i} className="flex items-start gap-1.5 text-xs text-surface-200/60">
                                            <span className="text-surface-200/30 mt-0.5">•</span>
                                            {d}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Steps */}
                            <div>
                                <div className="flex items-center gap-1.5 mb-2">
                                    <ListChecks className="h-3.5 w-3.5 text-surface-200/40" />
                                    <span className="text-xs font-semibold text-surface-200/60 uppercase tracking-wider">How to Apply</span>
                                </div>
                                <ol className="space-y-1">
                                    {scheme.steps.map((s, i) => (
                                        <li key={i} className="flex items-start gap-1.5 text-xs text-surface-200/60">
                                            <span className={`font-bold ${scheme.color} shrink-0`}>{i + 1}.</span>
                                            {s}
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </div>

                        <div className="px-5 pb-5">
                            <a
                                href={scheme.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-1.5 text-xs font-medium ${scheme.color} hover:underline`}
                            >
                                <ExternalLink className="h-3.5 w-3.5" />
                                Apply on Official Website
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default function SchemesPage() {
    return (
        <div className="space-y-8 pt-12 lg:pt-0">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-xl bg-indigo-500/15 flex items-center justify-center">
                        <FileText className="h-5 w-5 text-indigo-400" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-surface-100">Government Schemes</h1>
                        <p className="text-sm text-surface-200/50">Benefits available for Indian farmers</p>
                    </div>
                </div>
            </motion.div>

            {/* AI Help Banner */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-card p-4 border border-indigo-500/20 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
                <div className="h-10 w-10 rounded-xl bg-indigo-500/15 flex items-center justify-center shrink-0">
                    <Bot className="h-5 w-5 text-indigo-400" />
                </div>
                <div className="flex-1">
                    <p className="text-sm font-semibold text-surface-100">Ask the AI Schemes Agent</p>
                    <p className="text-xs text-surface-200/50">Not sure which schemes you qualify for? Ask our AI chatbot — it will explain eligibility in simple language and guide you step by step.</p>
                </div>
                <a
                    href="/dashboard/chat"
                    className="shrink-0 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all flex items-center gap-1.5"
                >
                    <Mic className="h-3.5 w-3.5" /> Chat with AI
                </a>
            </motion.div>

            {/* Schemes */}
            <div className="space-y-4">
                {SCHEMES.map((s, i) => (
                    <motion.div
                        key={s.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                    >
                        <SchemeCard scheme={s} />
                    </motion.div>
                ))}
            </div>

            {/* Disclaimer */}
            <p className="text-xs text-surface-200/20 text-center pb-4">
                Information is sourced from official government portals. Always verify on official websites before applying.
            </p>
        </div>
    );
}
