"use client";

import React from "react";
import { motion } from "framer-motion";

const SpecialsHero = () => {
    return (
        <section className="text-center pt-32 pb-16 px-6 bg-accent/30">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <span className="text-[10px] font-black tracking-[0.3em] text-primary uppercase mb-4 block">
                    Limited Time Offers
                </span>
                <h1 className="text-5xl md:text-7xl font-serif mb-6 tracking-tight text-foreground">
                    Weekly Curated Specials
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                    Discover our artisanal seasonal creations, handcrafted by our baristas and
                    chefs using only the finest locally-sourced ingredients.
                </p>
            </motion.div>
        </section>
    );
};

export default SpecialsHero;
