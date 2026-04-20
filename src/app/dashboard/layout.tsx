"use client";

import Sidebar from "@/components/Sidebar";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.replace("/login");
        }
    }, [user, loading, router]);

    if (loading) {
        return (
            <div className="min-h-screen bg-surface-900 flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary-400" />
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className="min-h-screen bg-surface-900">
            <Sidebar />
            <main className="lg:pl-[250px] transition-all duration-300 min-h-screen">
                <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
