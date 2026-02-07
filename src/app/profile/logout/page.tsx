"use client";

import React from "react";
import { LogOut } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import ProcessingButton from "@/components/shared/ProcessingButton";

export default function LogoutPage() {
    const router = useRouter();

    const handleLogout = async () => {
        // Mock logout
        await new Promise(resolve => setTimeout(resolve, 2000));
        router.push("/");
    };

    return (
        <div className="flex items-center justify-center min-h-[50vh]">
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-[1.5rem] p-10 max-w-md w-full shadow-sm border border-accent/10 text-center relative overflow-hidden"
            >
                <div className="relative z-10 space-y-8">
                    <div className="mx-auto w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-500">
                        <LogOut className="w-8 h-8 transform rotate-180" />
                    </div>

                    <div className="space-y-3">
                        <h1 className="text-3xl font-black tracking-tight text-foreground serif">Logging Out?</h1>
                        <p className="text-muted-foreground font-medium text-sm leading-relaxed">
                            Are you sure you want to log out of your account? We'll miss having you here.
                        </p>
                    </div>

                    <div className="space-y-3 pt-4">
                        <ProcessingButton
                            onClick={handleLogout}
                            className="w-full py-4 rounded-xl text-xs font-bold uppercase tracking-widest bg-[#1E3A34] hover:bg-[#152925] border-none"
                        >
                            Log Out
                        </ProcessingButton>
                        <button
                            onClick={() => router.back()}
                            className="w-full py-4 rounded-xl text-xs font-bold uppercase tracking-widest bg-white border border-accent/20 hover:border-primary/30 text-muted-foreground hover:text-foreground transition-all"
                            suppressHydrationWarning
                        >
                            Stay Logged In
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
