"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Wifi, VolumeX, Leaf, Armchair } from "lucide-react";

const features = [
    { icon: <Wifi className="w-5 h-5" />, label: "Gigabit Wi-Fi" },
    { icon: <VolumeX className="w-5 h-5" />, label: "Quiet Zones" },
    { icon: <Leaf className="w-5 h-5" />, label: "Eco-Friendly" },
    { icon: <Armchair className="w-5 h-5" />, label: "Ergonomic" },
];

const AuraExperience = () => {
    return (
        <section className="py-32 px-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                {/* Visual Element */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    {/* Decorative Backframe */}
                    <div className="absolute -bottom-8 -left-8 w-2/3 h-2/3 border-2 border-primary/20 rounded-[3rem] -z-10" />

                    <div className="relative aspect-square rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white">
                        <Image
                            src="/images/shared/experience.jpg"
                            alt="Aura Brew Interior"
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 600px"
                        />
                    </div>
                </motion.div>

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-[10px] font-black tracking-[0.3em] text-primary uppercase mb-4 block">
                        Our Atmosphere
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black mb-10 leading-tight">
                        The Aura Experience
                    </h2>

                    <div className="space-y-6 text-muted-foreground leading-relaxed mb-12">
                        <p>
                            Step into a sanctuary where every detail is meticulously curated. Our space features deep forest green walls that evoke a sense of calm, complemented by the warmth of natural oak furniture and subtle brass accents.
                        </p>
                        <p>
                            We believe that coffee is more than just a drink—it's a ritual. Our atmosphere is designed to provide the perfect backdrop for your morning reflections, business meetings, or intimate conversations.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        {features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-primary/5 rounded-2xl flex items-center justify-center text-primary">
                                    {feature.icon}
                                </div>
                                <span className="font-bold text-xs tracking-widest uppercase text-foreground/80">
                                    {feature.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default AuraExperience;
