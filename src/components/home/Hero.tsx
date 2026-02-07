"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const Hero = () => {
    return (
        <section className="relative w-full h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay - Positioned with top margin to avoid touching navbar */}
            <div className="absolute inset-x-0 top-24 bottom-6 px-6 md:px-12 max-w-[1536px] mx-auto w-full">
                <div className="relative w-full h-full rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white">
                    <Image
                        src="/images/hero.png"
                        alt="Premium Coffee"
                        fill
                        className="object-cover"
                        sizes="(max-width: 1536px) 100vw, 1536px"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                </div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="mb-6 flex justify-center"
                    >
                        <div className="w-16 h-1 w-primary rounded-full" />
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tight">
                        Aura Brew
                    </h1>

                    <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed text-balance">
                        Experience the Art of Premium Coffee in an Atmosphere of Pure Serenity.
                        Hand-selected beans, expertly roasted.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/menu" className="w-full sm:w-auto">
                            <button className="w-full bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-primary/90 transition-all hover:scale-105 shadow-xl shadow-primary/20">
                                View Menu
                            </button>
                        </Link>
                        <Link href="/reservations" className="w-full sm:w-auto">
                            <button className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
                                Book a Table
                            </button>
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Floating Elements (Decorative) */}
            <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 right-20 w-32 h-32 bg-primary/20 rounded-full blur-3xl hidden lg:block"
            />
        </section>
    );
};

export default Hero;
