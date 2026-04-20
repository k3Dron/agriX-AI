"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Play, Upload, Heart, MessageCircle, Share2, Search,
    Filter, X, Loader2, Video, Plus, Leaf, MapPin, Tag,
} from "lucide-react";
import {
    collection, addDoc, onSnapshot, query, orderBy,
    updateDoc, doc, increment,
} from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";

interface VideoPost {
    id: string;
    title: string;
    cropType: string;
    tags: string[];
    location: string;
    url: string;
    thumbnail: string;
    uploaderName: string;
    uploaderUid: string;
    likes: number;
    comments: number;
    createdAt: number;
}

const CROP_FILTERS = ["All", "Rice", "Wheat", "Tomato", "Cotton", "Maize", "Soybean"];

export default function LearningPage() {
    const { user, profile } = useAuth();
    const [videos, setVideos] = useState<VideoPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [showUpload, setShowUpload] = useState(false);
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");
    const [playing, setPlaying] = useState<string | null>(null);

    // Upload state
    const [uploadFile, setUploadFile] = useState<File | null>(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [uploading, setUploading] = useState(false);
    const [form, setForm] = useState({ title: "", cropType: "Rice", tags: "", location: "" });
    const fileRef = useRef<HTMLInputElement>(null);
    const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

    // Real-time listener
    useEffect(() => {
        const q = query(collection(db, "videos"), orderBy("createdAt", "desc"));
        const unsub = onSnapshot(q, (snap) => {
            setVideos(snap.docs.map(d => ({ id: d.id, ...d.data() } as VideoPost)));
            setLoading(false);
        });
        return () => unsub();
    }, []);

    const handleUpload = async () => {
        if (!uploadFile || !user || !profile) return;
        if (!form.title.trim()) return;
        setUploading(true);

        const storageRef = ref(storage, `videos/${user.uid}/${Date.now()}_${uploadFile.name}`);
        const uploadTask = uploadBytesResumable(storageRef, uploadFile);

        uploadTask.on("state_changed",
            (snap) => setUploadProgress(Math.round((snap.bytesTransferred / snap.totalBytes) * 100)),
            () => setUploading(false),
            async () => {
                const url = await getDownloadURL(uploadTask.snapshot.ref);
                await addDoc(collection(db, "videos"), {
                    title: form.title,
                    cropType: form.cropType,
                    tags: form.tags.split(",").map(t => t.trim()).filter(Boolean),
                    location: form.location,
                    url,
                    thumbnail: "",
                    uploaderName: profile.name,
                    uploaderUid: user.uid,
                    likes: 0,
                    comments: 0,
                    createdAt: Date.now(),
                });
                setShowUpload(false);
                setUploadFile(null);
                setForm({ title: "", cropType: "Rice", tags: "", location: "" });
                setUploadProgress(0);
                setUploading(false);
            }
        );
    };

    const handleLike = async (videoId: string) => {
        await updateDoc(doc(db, "videos", videoId), { likes: increment(1) });
    };

    const filtered = videos.filter(v => {
        const matchesCrop = filter === "All" || v.cropType === filter;
        const matchesSearch = !search || v.title.toLowerCase().includes(search.toLowerCase()) || v.tags?.some(t => t.toLowerCase().includes(search.toLowerCase()));
        return matchesCrop && matchesSearch;
    });

    return (
        <div className="space-y-6 pt-12 lg:pt-0">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-violet-500/15 flex items-center justify-center">
                        <Video className="h-5 w-5 text-violet-400" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-surface-100">Farmer Learning Hub</h1>
                        <p className="text-sm text-surface-200/50">Watch & share farming knowledge videos</p>
                    </div>
                </div>
                <button
                    onClick={() => setShowUpload(true)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-primary-600 text-white text-sm font-semibold hover:opacity-90 transition-all"
                >
                    <Plus className="h-4 w-4" /> Upload Video
                </button>
            </motion.div>

            {/* Search + Filter */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-surface-200/30" />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search videos, tags..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-800/80 border border-surface-700 text-sm text-surface-200 placeholder-surface-200/30 focus:outline-none focus:border-violet-500/30 transition-colors"
                    />
                </div>
                <div className="flex gap-2 overflow-x-auto">
                    {CROP_FILTERS.map(c => (
                        <button
                            key={c}
                            onClick={() => setFilter(c)}
                            className={`shrink-0 px-3 py-2 rounded-xl text-xs font-medium transition-all ${filter === c ? "bg-violet-500/20 border border-violet-500/40 text-violet-300" : "bg-surface-800/60 border border-surface-700/50 text-surface-200/50 hover:border-violet-500/20"}`}
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </div>

            {/* Video Grid */}
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[1, 2, 3].map(i => <div key={i} className="h-64 rounded-2xl bg-surface-800/60 animate-pulse" />)}
                </div>
            ) : filtered.length === 0 ? (
                <div className="text-center py-20">
                    <Video className="h-12 w-12 text-surface-200/15 mx-auto mb-3" />
                    <p className="text-surface-200/40 text-sm">No videos yet. Be the first to share!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filtered.map((v, idx) => (
                        <motion.div
                            key={v.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.04 }}
                            className="glass-card overflow-hidden group"
                        >
                            {/* Video player */}
                            <div className="relative bg-surface-900 aspect-video">
                                {v.url ? (
                                    <video
                                        ref={(el) => { videoRefs.current[v.id] = el; }}
                                        src={v.url}
                                        className="w-full h-full object-cover"
                                        onClick={() => setPlaying(playing === v.id ? null : v.id)}
                                        controls={playing === v.id}
                                        playsInline
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-surface-800">
                                        <Video className="h-8 w-8 text-surface-200/20" />
                                    </div>
                                )}
                                {playing !== v.id && (
                                    <button
                                        onClick={() => { setPlaying(v.id); videoRefs.current[v.id]?.play(); }}
                                        className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors"
                                    >
                                        <div className="h-12 w-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                                            <Play className="h-5 w-5 text-white ml-0.5" />
                                        </div>
                                    </button>
                                )}
                            </div>

                            {/* Info */}
                            <div className="p-4">
                                <h3 className="font-semibold text-surface-100 text-sm mb-1 line-clamp-1">{v.title}</h3>
                                <div className="flex items-center gap-2 text-xs text-surface-200/40 mb-2">
                                    <Leaf className="h-3 w-3 text-primary-400" />
                                    <span>{v.cropType}</span>
                                    {v.location && <><MapPin className="h-3 w-3" /><span>{v.location}</span></>}
                                </div>
                                {v.tags?.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mb-3">
                                        {v.tags.map(t => (
                                            <span key={t} className="flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-primary-500/10 text-primary-400 text-[10px]">
                                                <Tag className="h-2.5 w-2.5" />{t}
                                            </span>
                                        ))}
                                    </div>
                                )}
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] text-surface-200/30">by {v.uploaderName}</span>
                                    <div className="flex items-center gap-3">
                                        <button onClick={() => handleLike(v.id)} className="flex items-center gap-1 text-xs text-surface-200/40 hover:text-rose-400 transition-colors">
                                            <Heart className="h-3.5 w-3.5" />{v.likes}
                                        </button>
                                        <div className="flex items-center gap-1 text-xs text-surface-200/40">
                                            <MessageCircle className="h-3.5 w-3.5" />{v.comments}
                                        </div>
                                        <button className="flex items-center gap-1 text-xs text-surface-200/40 hover:text-primary-400 transition-colors">
                                            <Share2 className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Upload Modal */}
            <AnimatePresence>
                {showUpload && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                        onClick={(e) => { if (e.target === e.currentTarget) setShowUpload(false); }}
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="glass-card p-6 w-full max-w-md"
                        >
                            <div className="flex items-center justify-between mb-5">
                                <h2 className="text-lg font-semibold text-surface-100">Upload Farming Video</h2>
                                <button onClick={() => setShowUpload(false)} className="text-surface-200/40 hover:text-surface-200 transition-colors">
                                    <X className="h-5 w-5" />
                                </button>
                            </div>

                            <div className="space-y-3">
                                {/* File picker */}
                                <div
                                    onClick={() => fileRef.current?.click()}
                                    className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${uploadFile ? "border-violet-500/40 bg-violet-500/5" : "border-surface-700 hover:border-violet-500/30"}`}
                                >
                                    <input ref={fileRef} type="file" accept="video/*" className="hidden" onChange={(e) => setUploadFile(e.target.files?.[0] || null)} />
                                    {uploadFile ? (
                                        <div className="text-xs text-violet-400">{uploadFile.name} ({(uploadFile.size / 1024 / 1024).toFixed(1)} MB)</div>
                                    ) : (
                                        <>
                                            <Upload className="h-6 w-6 text-surface-200/30 mx-auto mb-2" />
                                            <p className="text-xs text-surface-200/40">Click to select a video file</p>
                                        </>
                                    )}
                                </div>

                                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Video title *" className="w-full px-4 py-2.5 rounded-xl bg-surface-800/80 border border-surface-700 text-sm text-surface-200 placeholder-surface-200/30 focus:outline-none focus:border-violet-500/30 transition-colors" />

                                <select value={form.cropType} onChange={(e) => setForm({ ...form, cropType: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-surface-800/80 border border-surface-700 text-sm text-surface-200 focus:outline-none focus:border-violet-500/30 transition-colors">
                                    {["Rice", "Wheat", "Tomato", "Cotton", "Maize", "Soybean", "Sugarcane", "Onion"].map(c => <option key={c}>{c}</option>)}
                                </select>

                                <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="Tags (comma-separated, e.g. irrigation, pest)" className="w-full px-4 py-2.5 rounded-xl bg-surface-800/80 border border-surface-700 text-sm text-surface-200 placeholder-surface-200/30 focus:outline-none focus:border-violet-500/30 transition-colors" />

                                <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Location (e.g. Hyderabad, Telangana)" className="w-full px-4 py-2.5 rounded-xl bg-surface-800/80 border border-surface-700 text-sm text-surface-200 placeholder-surface-200/30 focus:outline-none focus:border-violet-500/30 transition-colors" />

                                {uploading && (
                                    <div className="space-y-1">
                                        <div className="h-2 bg-surface-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-gradient-to-r from-violet-600 to-primary-600 rounded-full transition-all" style={{ width: `${uploadProgress}%` }} />
                                        </div>
                                        <p className="text-xs text-surface-200/40 text-center">{uploadProgress}% uploaded...</p>
                                    </div>
                                )}

                                <button
                                    onClick={handleUpload}
                                    disabled={!uploadFile || uploading}
                                    className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-primary-600 text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50 transition-all hover:opacity-90"
                                >
                                    {uploading ? <><Loader2 className="h-4 w-4 animate-spin" /> Uploading...</> : <><Upload className="h-4 w-4" /> Share Video</>}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
