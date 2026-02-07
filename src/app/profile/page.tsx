"use client";

import React, { useState } from "react";
import { User, Mail, Phone, Calendar, Lock, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ProcessingButton from "@/components/shared/ProcessingButton";

export default function AccountInfoPage() {
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSave = async () => {
        // Mock save logic
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    return (
        <div className="space-y-10 relative">
            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed top-32 right-12 z-50 bg-green-500 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 font-bold"
                    >
                        <ShieldCheck className="w-6 h-6" />
                        Changes are saved successfully!
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="bg-white rounded-[1.5rem] p-8 shadow-sm border border-accent/10">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                        <User className="w-4 h-4 font-bold" />
                    </div>
                    <h2 className="text-xl font-bold tracking-tight">Personal Details</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase text-foreground/50 ml-1 tracking-[0.15em]">Full Name</label>
                        <div className="relative">
                            <input
                                type="text"
                                defaultValue="Julian Alexander"
                                className="w-full bg-[#FAFAFA] border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/10 transition-all font-bold outline-none text-foreground text-sm"
                                suppressHydrationWarning
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase text-foreground/50 ml-1 tracking-[0.15em]">Email Address</label>
                        <div className="relative">
                            <input
                                type="email"
                                defaultValue="julian.a@aurabrew.com"
                                className="w-full bg-[#FAFAFA] border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/10 transition-all font-bold outline-none text-foreground text-sm"
                                suppressHydrationWarning
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase text-foreground/50 ml-1 tracking-[0.15em]">Phone Number</label>
                        <div className="relative">
                            <input
                                type="text"
                                defaultValue="+1 (555) 000-1234"
                                className="w-full bg-[#FAFAFA] border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/10 transition-all font-bold outline-none text-foreground text-sm"
                                suppressHydrationWarning
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase text-foreground/50 ml-1 tracking-[0.15em]">Birthday</label>
                        <div className="relative">
                            <input
                                type="date"
                                defaultValue="1992-05-15"
                                className="w-full bg-[#FAFAFA] border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/10 transition-all font-bold outline-none text-foreground uppercase text-xs"
                                suppressHydrationWarning
                            />
                        </div>
                    </div>
                </div>

                <div className="h-px bg-accent/10 my-10" />

                <div className="flex items-center gap-4 mb-8">
                    <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                        <ShieldCheck className="w-4 h-4" />
                    </div>
                    <h2 className="text-xl font-bold tracking-tight">Security</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase text-foreground/50 ml-1 tracking-[0.15em]">Current Password</label>
                        <input
                            type="password"
                            placeholder="••••••••••••"
                            className="w-full bg-[#FAFAFA] border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/10 transition-all font-bold outline-none text-foreground text-sm"
                            suppressHydrationWarning
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase text-foreground/50 ml-1 tracking-[0.15em]">New Password</label>
                        <input
                            type="password"
                            placeholder="Enter new password"
                            className="w-full bg-[#FAFAFA] border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/10 transition-all font-bold outline-none text-foreground text-sm"
                            suppressHydrationWarning
                        />
                    </div>
                </div>

                <div className="flex justify-end">
                    <ProcessingButton
                        onClick={handleSave}
                        className="px-10 py-4 rounded-xl text-sm font-bold uppercase tracking-wider"
                    >
                        Save Changes
                    </ProcessingButton>
                </div>
            </div>
        </div>
    );
}
