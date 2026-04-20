import { create } from "zustand";
import type { Language } from "./i18n";

export interface SensorData {
    temperature: number;
    humidity: number;
    soilMoisture: number;
    lightIntensity: number;
    timestamp: number;
}

export interface DiagnosisResult {
    id: string;
    disease: string;
    confidence: number;
    severity: "Low" | "Medium" | "High" | "Critical";
    remedies: string[];
    timestamp: number;
    imageUrl: string;
}

export interface ChatMessage {
    id: string;
    role: "user" | "assistant";
    content: string;
    timestamp: number;
}

interface AppState {
    // Sensor
    sensorData: SensorData[];
    isSimulating: boolean;
    setIsSimulating: (v: boolean) => void;
    addSensorData: (d: SensorData) => void;

    // Diagnosis
    diagnosisHistory: DiagnosisResult[];
    addDiagnosis: (d: DiagnosisResult) => void;

    // Chat
    chatMessages: ChatMessage[];
    addChatMessage: (m: ChatMessage) => void;

    // User crops
    userCrops: string[];
    activeCrop: string;
    addUserCrop: (c: string) => void;
    setActiveCrop: (c: string) => void;
    removeUserCrop: (c: string) => void;

    // Language
    language: Language;
    setLanguage: (l: Language) => void;
}

export const useAppStore = create<AppState>((set) => ({
    sensorData: [],
    isSimulating: false,
    setIsSimulating: (v) => set({ isSimulating: v }),
    addSensorData: (d) =>
        set((state) => ({
            sensorData: [...state.sensorData.slice(-59), d],
        })),

    diagnosisHistory: [],
    addDiagnosis: (d) =>
        set((state) => ({
            diagnosisHistory: [d, ...state.diagnosisHistory],
        })),

    chatMessages: [],
    addChatMessage: (m) =>
        set((state) => ({
            chatMessages: [...state.chatMessages, m],
        })),

    userCrops: [],
    activeCrop: "",
    addUserCrop: (c) =>
        set((state) => ({
            userCrops: Array.from(new Set([...state.userCrops, c])),
            activeCrop: c,
        })),
    setActiveCrop: (c) => set({ activeCrop: c }),
    removeUserCrop: (c) =>
        set((state) => {
            const remaining = state.userCrops.filter((crop) => crop !== c);
            return {
                userCrops: remaining,
                activeCrop: remaining.length > 0 ? remaining[0] : "",
            };
        }),

    language: "en",
    setLanguage: (l) => set({ language: l }),
}));
