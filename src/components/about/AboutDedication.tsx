"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const AboutDedication = () => {
    return (
        <section className="py-24 px-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                {/* Decorative Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    {/* Decorative frame */}
                    <div className="absolute -top-6 -right-6 w-1/2 h-1/2 border-3 border-accent/20 rounded-[3rem] -z-10" />

                    <div className="relative aspect-square rounded-[3.5rem] overflow-hidden shadow-2xl border-4 border-white transform rotate-2">
                        <Image
                            src="/images/about/story_1.jpg"
                            alt="Artisanal Sourcing"
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 550px"
                        />
                        {/* Texture Overlay */}
                        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
                    </div>
                </motion.div>

                {/* Narrative Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-[10px] font-black tracking-[0.3em] text-primary uppercase mb-4 block">
                        Artisanal Sourcing
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif mb-10 leading-tight">
                        A Decade of Dedication
                    </h2>

                    <div className="space-y-6 text-muted-foreground leading-relaxed mb-12">
                        <p>
                            Aura Brew started as a small roastery in a quiet corner of the city. Our founder, driven by a passion for ethical sourcing, spent years traveling to high-altitude coffee farms across three continents to establish direct-trade relationships with independent growers.
                        </p>
                        <p>
                            Today, every bean we serve is roasted in small batches to preserve its unique terroir. We pride ourselves on transparency, ensuring that our farmers are paid above fair-trade standards, allowing their communities to thrive alongside our business.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="flex gap-12 pt-8 border-t border-accent/30">
                        <div>
                            <div className="text-4xl font-serif font-bold text-foreground mb-1">100%</div>
                            <div className="text-[10px] font-black tracking-[0.2em] text-primary uppercase">Trackable</div>
                        </div>
                        <div>
                            <div className="text-4xl font-serif font-bold text-foreground mb-1">24+</div>
                            <div className="text-[10px] font-black tracking-[0.2em] text-primary uppercase">Farm Partners</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutDedication;
