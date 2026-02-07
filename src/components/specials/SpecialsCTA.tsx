"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const SpecialsCTA = () => {
    return (
        <section className="py-24 px-6 text-center bg-accent/10 border-t border-accent/20">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-4xl md:text-6xl font-serif mb-12 text-foreground">
                    Want to try them all?
                </h2>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <Link
                        href="/reservations"
                        className="w-full sm:w-auto bg-secondary text-white px-10 py-5 rounded-2xl font-black text-sm tracking-widest uppercase hover:bg-secondary/90 transition-all shadow-xl shadow-secondary/20"
                    >
                        Reserve Your Table
                    </Link>
                    <Link
                        href="/menu"
                        className="w-full sm:w-auto bg-white border-2 border-accent text-foreground px-10 py-5 rounded-2xl font-black text-sm tracking-widest uppercase hover:border-primary transition-all"
                    >
                        View Full Menu
                    </Link>
                </div>
            </motion.div>
        </section>
    );
};

export default SpecialsCTA;
