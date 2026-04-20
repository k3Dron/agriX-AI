"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
    MessageSquare, Send, Bot, User, Sparkles, Mic, MicOff,
    Volume2, Globe, Loader2,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { useAuth } from "@/lib/auth-context";

/* eslint-disable @typescript-eslint/no-explicit-any */

const QUICK_PROMPTS = [
    "Which schemes can I apply for?",
    "Explain PM-Kisan in simple terms",
    "How to prevent rice bacterial blight?",
    "Best organic pesticides for tomatoes?",
    "When should I apply fertilizer?",
    "Rain expected — should I irrigate today?",
];

export default function ChatPage() {
    const { chatMessages, addChatMessage } = useAppStore();
    const { profile } = useAuth();
    const [input, setInput] = useState("");
    const [typing, setTyping] = useState(false);
    const [listening, setListening] = useState(false);
    const [ttsEnabled, setTtsEnabled] = useState(false);
    const [voiceError, setVoiceError] = useState("");
    const bottomRef = useRef<HTMLDivElement>(null);
    const recognitionRef = useRef<any>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [chatMessages, typing]);

    const speak = (text: string) => {
        if (!ttsEnabled) return;
        const utter = new SpeechSynthesisUtterance(text.replace(/[*#_`]/g, ""));
        utter.lang = "hi-IN";
        utter.rate = 0.9;
        window.speechSynthesis.speak(utter);
    };

    const startVoice = () => {
        setVoiceError("");
        const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SR) {
            setVoiceError("Voice not supported in this browser. Use Chrome or Edge.");
            return;
        }

        // Stop any existing recognition
        if (recognitionRef.current) {
            try { recognitionRef.current.abort(); } catch { }
        }

        const rec = new SR();
        rec.lang = "en-IN"; // English-India works well for Hinglish too
        rec.interimResults = true;
        rec.continuous = false;
        rec.maxAlternatives = 1;

        rec.onresult = (e: any) => {
            let finalTranscript = "";
            let interimTranscript = "";
            for (let i = 0; i < e.results.length; i++) {
                if (e.results[i].isFinal) {
                    finalTranscript += e.results[i][0].transcript;
                } else {
                    interimTranscript += e.results[i][0].transcript;
                }
            }

            if (finalTranscript) {
                setInput(finalTranscript);
                setListening(false);
                // Auto-send after capturing final speech
                setTimeout(() => {
                    sendMessage(finalTranscript);
                }, 300);
            } else if (interimTranscript) {
                setInput(interimTranscript);
            }
        };

        rec.onerror = (e: any) => {
            console.error("Speech error:", e.error);
            if (e.error === "not-allowed") {
                setVoiceError("Microphone access denied. Please allow microphone in browser settings.");
            } else if (e.error === "no-speech") {
                setVoiceError("No speech detected. Please try again and speak clearly.");
            } else if (e.error === "network") {
                setVoiceError("Network error. Speech recognition needs internet.");
            } else {
                setVoiceError(`Voice error: ${e.error}. Try again.`);
            }
            setListening(false);
        };

        rec.onend = () => {
            setListening(false);
        };

        recognitionRef.current = rec;
        try {
            rec.start();
            setListening(true);
        } catch (err) {
            setVoiceError("Could not start voice recognition. Try refreshing the page.");
        }
    };

    const stopVoice = () => {
        if (recognitionRef.current) {
            try { recognitionRef.current.stop(); } catch { }
        }
        setListening(false);
    };

    const sendMessage = async (text: string) => {
        if (!text.trim()) return;
        const userMsg = { id: Date.now().toString(), role: "user" as const, content: text.trim(), timestamp: Date.now() };
        addChatMessage(userMsg);
        setInput("");
        setTyping(true);

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    messages: [...chatMessages, userMsg].map(m => ({ role: m.role, content: m.content })),
                    farmerContext: profile,
                }),
            });
            const data = await res.json();
            const content = data.message || data.error || "Sorry, something went wrong.";
            addChatMessage({ id: (Date.now() + 1).toString(), role: "assistant", content, timestamp: Date.now() });
            speak(content);
        } catch {
            addChatMessage({ id: (Date.now() + 1).toString(), role: "assistant", content: "Network error. Please check your connection.", timestamp: Date.now() });
        }
        setTyping(false);
    };

    const renderContent = (content: string) => {
        return content
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br/>');
    };

    return (
        <div className="h-[calc(100vh-4rem)] flex flex-col pt-12 lg:pt-0">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="shrink-0 mb-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-teal-500/15 flex items-center justify-center">
                            <MessageSquare className="h-5 w-5 text-teal-400" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-surface-100">AI Chat Assistant</h1>
                            <p className="text-sm text-surface-200/50">
                                {profile ? `Hi ${profile.name} — Groq LLaMA AI` : "Groq LLaMA AI · Multilingual"}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setTtsEnabled(!ttsEnabled)}
                            className={`p-2 rounded-xl border transition-all text-xs flex items-center gap-1 ${ttsEnabled ? "bg-teal-500/15 border-teal-500/30 text-teal-400" : "bg-surface-800/60 border-surface-700 text-surface-200/40"}`}
                        >
                            <Volume2 className="h-3.5 w-3.5" />
                            {ttsEnabled ? "Voice ON" : "Voice OFF"}
                        </button>
                        <div className="flex items-center gap-1 text-xs text-surface-200/30">
                            <Globe className="h-3.5 w-3.5" /> EN / HI
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Chat Area */}
            <div className="flex-1 glass-card overflow-hidden flex flex-col">
                <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
                    {chatMessages.length === 0 && !typing && (
                        <div className="h-full flex flex-col items-center justify-center text-center py-12">
                            <div className="h-16 w-16 rounded-2xl bg-teal-500/10 flex items-center justify-center mb-4">
                                <Sparkles className="h-8 w-8 text-teal-400" />
                            </div>
                            <h3 className="text-lg font-semibold text-surface-100 mb-2">agriX AI Assistant</h3>
                            <p className="text-sm text-surface-200/40 max-w-md mb-8">
                                Ask about crops, diseases, government schemes, or farming tips. Speak in Hindi or English!
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-lg w-full">
                                {QUICK_PROMPTS.map((q) => (
                                    <button
                                        key={q}
                                        onClick={() => sendMessage(q)}
                                        className="text-left px-4 py-3 rounded-xl bg-surface-800/50 hover:bg-surface-800 border border-surface-700/50 hover:border-teal-500/20 text-xs text-surface-200/60 hover:text-surface-200 transition-all"
                                    >
                                        {q}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {chatMessages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}
                        >
                            {msg.role === "assistant" && (
                                <div className="h-8 w-8 rounded-lg bg-teal-500/15 flex items-center justify-center shrink-0 mt-1">
                                    <Bot className="h-4 w-4 text-teal-400" />
                                </div>
                            )}
                            <div className={`max-w-[80%] md:max-w-[70%] p-4 rounded-2xl text-sm leading-relaxed ${msg.role === "user" ? "bg-primary-600/20 text-surface-200 rounded-br-md" : "bg-surface-800/60 text-surface-200/80 rounded-bl-md"}`}>
                                <div className="whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: renderContent(msg.content) }} />
                                <div className="text-[10px] text-surface-200/20 mt-2">
                                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                </div>
                            </div>
                            {msg.role === "user" && (
                                <div className="h-8 w-8 rounded-lg bg-primary-500/15 flex items-center justify-center shrink-0 mt-1">
                                    <User className="h-4 w-4 text-primary-400" />
                                </div>
                            )}
                        </motion.div>
                    ))}

                    {typing && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                            <div className="h-8 w-8 rounded-lg bg-teal-500/15 flex items-center justify-center shrink-0">
                                <Bot className="h-4 w-4 text-teal-400" />
                            </div>
                            <div className="bg-surface-800/60 p-4 rounded-2xl rounded-bl-md">
                                <div className="flex gap-1.5">
                                    <div className="h-2 w-2 rounded-full bg-teal-400/50 animate-bounce" style={{ animationDelay: "0ms" }} />
                                    <div className="h-2 w-2 rounded-full bg-teal-400/50 animate-bounce" style={{ animationDelay: "150ms" }} />
                                    <div className="h-2 w-2 rounded-full bg-teal-400/50 animate-bounce" style={{ animationDelay: "300ms" }} />
                                </div>
                            </div>
                        </motion.div>
                    )}
                    <div ref={bottomRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-surface-700/50">
                    {voiceError && (
                        <p className="text-xs text-red-400 text-center mb-2">{voiceError}</p>
                    )}
                    <form
                        onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
                        className="flex items-center gap-2"
                    >
                        <button
                            type="button"
                            onClick={listening ? stopVoice : startVoice}
                            className={`h-11 w-11 shrink-0 rounded-xl flex items-center justify-center transition-all ${listening ? "bg-red-500/20 border border-red-500/30 text-red-400 animate-pulse" : "bg-surface-800/80 border border-surface-700 text-surface-200/40 hover:text-teal-400 hover:border-teal-500/30"}`}
                        >
                            {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                        </button>
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={listening ? "🎙️ Listening... speak now" : "Ask anything — Hindi ya English mein!"}
                            className="flex-1 px-4 py-3 rounded-xl bg-surface-800/80 border border-surface-700 text-sm text-surface-200 placeholder-surface-200/30 focus:outline-none focus:border-teal-500/30 transition-colors"
                        />
                        <button
                            type="submit"
                            disabled={!input.trim() || typing}
                            className="h-11 w-11 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:bg-surface-700 flex items-center justify-center transition-all disabled:text-surface-200/20"
                        >
                            {typing ? <Loader2 className="h-4 w-4 text-white animate-spin" /> : <Send className="h-4 w-4 text-white" />}
                        </button>
                    </form>
                    {listening && (
                        <p className="text-xs text-red-400 text-center mt-2 flex items-center justify-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-pulse inline-block" />
                            Listening... speak clearly, will auto-send when done
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
