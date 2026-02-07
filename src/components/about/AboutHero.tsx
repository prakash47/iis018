"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const AboutHero = () => {
    return (
        <section className="relative w-full h-[70vh] min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay - Positioned with top margin to avoid touching navbar */}
            <div className="absolute inset-x-0 top-24 bottom-6 px-6 md:px-12 max-w-[1536px] mx-auto w-full">
                <div className="relative w-full h-full rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white">
                    <Image
                        src="/images/about/hero.jpg"
                        alt="Aura Brew Interior"
                        fill
                        className="object-cover"
                        priority
                        sizes="(max-width: 1536px) 100vw, 1536px"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/30" />
                </div>
            </div>

            {/* Content */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 text-center text-white px-6 mt-16"
            >
                <span className="text-[10px] font-black tracking-[0.5em] uppercase mb-4 block text-white/80">
                    Established 2014
                </span>
                <h1 className="text-6xl md:text-8xl font-serif mb-6 leading-tight">
                    Born from a Bean
                </h1>
                <p className="text-lg md:text-xl font-light italic opacity-90 max-w-2xl mx-auto text-white/90">
                    Crafting the perfect atmosphere for your daily ritual.
                </p>
            </motion.div>
        </section>
    );
};

export default AboutHero;
