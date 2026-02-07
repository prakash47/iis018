"use client";

import React from "react";
import { motion } from "framer-motion";

const AboutPhilosophy = () => {
    return (
        <section className="py-24 px-6 max-w-4xl mx-auto text-center">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
            >
                <span className="text-[10px] font-black tracking-[0.3em] text-primary uppercase mb-4 block">
                    The Essence
                </span>
                <h2 className="text-4xl md:text-5xl font-serif mb-12 text-foreground">
                    Our Philosophy
                </h2>
                <div className="relative">
                    <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed italic border-b border-accent/30 pb-12">
                        "We believe that a cup of coffee is more than just a morning caffeine boost. It is a moment of stillness in a bustling world, a catalyst for conversation, and a craft that honors the journey from soil to sip."
                    </p>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-0.5 bg-primary/20" />
                </div>
            </motion.div>
        </section>
    );
};

export default AboutPhilosophy;
