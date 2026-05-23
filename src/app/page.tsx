"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Leaf,
  Microscope,
  CloudRain,
  ShieldCheck,
  Cpu,
  MapPin,
  MessageSquare,
  ArrowRight,
  Sparkles,
  Brain,
  Globe,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Microscope,
    title: "Disease Diagnosis",
    desc: "Upload leaf images for instant AI-powered disease detection with explainable heatmaps.",
    color: "from-emerald-500 to-green-600",
  },
  {
    icon: CloudRain,
    title: "Risk Forecasting",
    desc: "7-day predictive outbreak reports using weather, sensor, and historical data.",
    color: "from-blue-500 to-cyan-600",
  },
  {
    icon: ShieldCheck,
    title: "Advisory Center",
    desc: "Interactive what-if simulator for irrigation, fertilizers, and pesticide decisions.",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: Cpu,
    title: "IoT Sensor Hub",
    desc: "Real-time hardware integration or built-in sensor simulation dashboard.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: MapPin,
    title: "Community Alerts",
    desc: "Location-based disease outbreak mapping with crowd-sourced farmer reports.",
    color: "from-rose-500 to-red-600",
  },
  {
    icon: MessageSquare,
    title: "AI Chat Assistant",
    desc: "Multilingual conversational agent for expert agriculture guidance.",
    color: "from-teal-500 to-emerald-600",
  },
];

const stats = [
  { label: "Diseases Detected", value: "50+" },
  { label: "Active Farmers", value: "10K+" },
  { label: "Accuracy", value: "96.4%" },
  { label: "Countries", value: "12" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-surface-900 overflow-hidden">
      {/* ═══ NAVBAR ═══ */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-surface-900/70 border-b border-primary-500/8">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-primary-500/15 flex items-center justify-center glow-green">
              <Leaf className="h-5 w-5 text-primary-400" />
            </div>
            <span className="text-lg font-bold gradient-text">agriX AI</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-surface-200/70">
            <a href="#features" className="hover:text-primary-400 transition-colors">Features</a>
            <a href="#agents" className="hover:text-primary-400 transition-colors">AI Agents</a>
            <a href="#stats" className="hover:text-primary-400 transition-colors">Impact</a>
          </div>
          <Link
            href="/dashboard"
            className="px-5 py-2 rounded-xl bg-primary-600 hover:bg-primary-500 text-white text-sm font-medium transition-all hover:shadow-lg hover:shadow-primary-500/20"
          >
            Open Dashboard
          </Link>
        </div>
      </nav>

      {/* ═══ HERO ═══ */}
      <section className="relative pt-32 pb-24 md:pt-44 md:pb-36 px-6">
        {/* Background decor */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-primary-500/5 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-primary-500/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-primary-500/3" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/15 mb-8 text-sm text-primary-400">
              <Sparkles className="h-3.5 w-3.5" />
              Multi-Agent AI Ecosystem
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
          >
            <span className="text-surface-100">Intelligent </span>
            <span className="gradient-text">Crop Disease</span>
            <br />
            <span className="text-surface-100">Detection & </span>
            <span className="gradient-text-gold">Prevention</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-lg md:text-xl text-surface-200/60 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Five AI agents working together — diagnose diseases, predict outbreaks,
            deliver actionable advisories, and protect your crops with
            real-time IoT data and community intelligence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/dashboard/diagnosis"
              className="group px-8 py-3.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-semibold transition-all hover:shadow-lg hover:shadow-primary-500/25 flex items-center justify-center gap-2"
            >
              <Microscope className="h-4 w-4" />
              Diagnose Disease
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/dashboard/forecast"
              className="px-8 py-3.5 rounded-xl border border-primary-500/20 text-surface-200 hover:bg-primary-500/10 font-semibold transition-all flex items-center justify-center gap-2"
            >
              <CloudRain className="h-4 w-4" />
              Predict Risk
            </Link>
            <Link
              href="/dashboard/community"
              className="px-8 py-3.5 rounded-xl border border-surface-700 text-surface-200/70 hover:border-primary-500/20 hover:text-surface-200 font-semibold transition-all flex items-center justify-center gap-2"
            >
              <MapPin className="h-4 w-4" />
              Community Alerts
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section id="features" className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-surface-100 mb-4">
              Six AI Agents. One <span className="gradient-text">Ecosystem</span>.
            </h2>
            <p className="text-surface-200/50 max-w-xl mx-auto">
              Each agent is purpose-built, working as a coordinated pipeline to deliver
              end-to-end crop intelligence.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  variants={itemVariants}
                  className="glass-card p-6 group cursor-pointer"
                >
                  <div
                    className={`h-12 w-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4
                    shadow-lg transition-transform group-hover:scale-110`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-surface-100 mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-surface-200/50 leading-relaxed">
                    {f.desc}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ═══ AGENTS PIPELINE ═══ */}
      <section id="agents" className="relative py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-surface-100 mb-4">
              Multi-Agent <span className="gradient-text-gold">Pipeline</span>
            </h2>
            <p className="text-surface-200/50 max-w-xl mx-auto">
              A coordinated workflow of specialized AI agents processing every aspect
              of crop health and risk.
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              { step: "01", agent: "Vision Agent", icon: Microscope, desc: "Analyzes leaf images with CNN + Grad-CAM for explainable disease detection", color: "text-emerald-400" },
              { step: "02", agent: "Prediction Agent", icon: Brain, desc: "Forecasts outbreak probabilities using weather, sensors, and historical patterns", color: "text-blue-400" },
              { step: "03", agent: "Advisory Agent", icon: ShieldCheck, desc: "Generates actionable irrigation, pesticide, and fertilizer recommendations", color: "text-amber-400" },
              { step: "04", agent: "Conversational Agent", icon: MessageSquare, desc: "Multilingual chatbot for step-by-step guidance and past analysis retrieval", color: "text-violet-400" },
              { step: "05", agent: "Community Agent", icon: Globe, desc: "Crowd-sources outbreak reports and maps location-based risk clusters", color: "text-rose-400" },
            ].map((a, i) => (
              <motion.div
                key={a.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6 flex items-start gap-5"
              >
                <div className="text-3xl font-bold text-surface-200/10 font-mono shrink-0 w-12 text-right">
                  {a.step}
                </div>
                <div className={`h-10 w-10 rounded-lg bg-surface-800 flex items-center justify-center shrink-0 ${a.color}`}>
                  <a.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className={`font-semibold ${a.color} mb-1`}>{a.agent}</h3>
                  <p className="text-sm text-surface-200/50">{a.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ STATS ═══ */}
      <section id="stats" className="relative py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((s) => (
              <motion.div
                key={s.label}
                variants={itemVariants}
                className="glass-card p-6 text-center"
              >
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  {s.value}
                </div>
                <div className="text-xs text-surface-200/50 uppercase tracking-wider">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ STANDOUT ═══ */}
      <section className="relative py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-surface-100 mb-4">
              What Makes This <span className="gradient-text">Stand Out</span>
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {[
              { icon: Brain, title: "Multi-Agent Architecture", desc: "Not a toy — 5 specialized AI agents working as a coordinated pipeline." },
              { icon: Zap, title: "Explainable AI (XAI)", desc: "Grad-CAM heatmaps that build trust and transparency in predictions." },
              { icon: Cpu, title: "IoT + AI Fusion", desc: "Real hardware support AND realistic sensor simulation for demo-friendly presentations." },
              { icon: Globe, title: "Preventive Agriculture", desc: "Predict outbreaks BEFORE they happen — crowd-sourced community intelligence." },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={itemVariants}
                className="glass-card p-6 flex items-start gap-4 group"
              >
                <div className="h-10 w-10 rounded-lg bg-primary-500/10 flex items-center justify-center shrink-0 group-hover:bg-primary-500/20 transition-colors">
                  <item.icon className="h-5 w-5 text-primary-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-surface-100 mb-1">{item.title}</h3>
                  <p className="text-sm text-surface-200/50">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="relative py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-10 md:p-16 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent pointer-events-none" />
            <h2 className="text-3xl md:text-4xl font-bold text-surface-100 mb-4 relative z-10">
              Start protecting your crops <span className="gradient-text">today</span>
            </h2>
            <p className="text-surface-200/50 mb-8 relative z-10">
              Join thousands of farmers using AI-powered intelligence to safeguard their harvests.
            </p>
            <Link
              href="/dashboard"
              className="relative z-10 inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-semibold transition-all hover:shadow-xl hover:shadow-primary-500/25 text-lg"
            >
              Launch Dashboard
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="border-t border-surface-700/50 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Leaf className="h-4 w-4 text-primary-500" />
            <span className="text-sm font-semibold gradient-text">agriX AI</span>
          </div>
          <div className="space-y-2 text-right">
            <p className="text-xs text-surface-200/50">
              Built and designed by <strong>Kedron Lucas</strong> · Email / handle: <code>kedronlucas</code>
            </p>
            <p className="text-xs text-surface-200/50">
              Portfolio: <a href="https://kedronlucas.vercel.app" className="text-primary-400 hover:text-primary-300">kedronlucas.vercel.app</a>
            </p>
            <p className="text-xs text-surface-200/30">
              Built with Next.js 15 · Multi-Agent Architecture · Cloud-Native · IoT Ready
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
