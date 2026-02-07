"use client";

import React from "react";
import ReservationForm from "@/components/reservations/ReservationForm";
import AuraExperience from "@/components/reservations/AuraExperience";
import { motion } from "framer-motion";

export default function ReservationsPage() {
    return (
        <div className="bg-background min-h-screen">
            {/* Header Section */}
            <section className="pt-40 pb-48 px-6 bg-accent/30 text-center relative overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10"
                >
                    <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-foreground">
                        Reserve Your Table
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                        Experience the perfect blend of artisanal coffee and a serene atmosphere.
                        Secure your spot at Aura Brew today.
                    </p>
                </motion.div>

                {/* Decorative background element */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-5 pointer-events-none">
                    <div className="w-full h-full bg-[radial-gradient(circle_at_center,var(--color-primary)_0%,transparent_70%)]" />
                </div>
            </section>

            {/* Main Content */}
            <ReservationForm />
            <AuraExperience />
        </div>
    );
}
