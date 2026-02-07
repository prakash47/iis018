"use client";

import React from "react";
import { motion } from "framer-motion";

const MenuHero = () => {
    return (
        <section className="text-center py-16 px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight text-foreground">
                    The Aura Collection
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                    Discover our curated selection of artisanal brews and gourmet delights,
                    crafted with the finest ethically sourced ingredients from around the globe.
                </p>
            </motion.div>
        </section>
    );
};

export default MenuHero;
