"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    ReactNode,
} from "react";
import {
    onAuthStateChanged,
    User,
    signOut as firebaseSignOut,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

export interface FarmerProfile {
    uid: string;
    name: string;
    phone: string;
    location: { lat: number; lng: number; address: string };
    cropTypes: string[];
    landSize: string; // in acres
    createdAt: number;
}

interface AuthContextType {
    user: User | null;
    profile: FarmerProfile | null;
    loading: boolean;
    signOut: () => Promise<void>;
    refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    profile: null,
    loading: true,
    signOut: async () => { },
    refreshProfile: async () => { },
});

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<FarmerProfile | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchProfile = async (uid: string) => {
        try {
            const snap = await getDoc(doc(db, "users", uid));
            if (snap.exists()) {
                setProfile(snap.data() as FarmerProfile);
            } else {
                setProfile(null);
            }
        } catch {
            setProfile(null);
        }
    };

    const refreshProfile = async () => {
        if (user) await fetchProfile(user.uid);
    };

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, async (u) => {
            setUser(u);
            if (u) {
                await fetchProfile(u.uid);
            } else {
                setProfile(null);
            }
            setLoading(false);
        });
        return () => unsub();
    }, []);

    const signOut = async () => {
        await firebaseSignOut(auth);
        setProfile(null);
    };

    return (
        <AuthContext.Provider
            value={{ user, profile, loading, signOut, refreshProfile }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
