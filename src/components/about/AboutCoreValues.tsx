"use client";

import React from "react";
import { Leaf, Users, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const values = [
    {
        icon: <Leaf className="w-6 h-6" />,
        title: "Sustainability",
        description: "From compostable packaging to energy-efficient roasting, we are committed to leaving a positive footprint on our planet."
    },
    {
        icon: <Users className="w-6 h-6" />,
        title: "Community",
        description: "We provide a sanctuary where everyone is welcome. Our spaces are designed to foster connection and belonging."
    },
    {
        icon: <ShieldCheck className="w-6 h-6" />,
        title: "Quality",
        description: "We never compromise. Every shot is weighed, every latte is poured with care, and every customer receives our best."
    }
];

const AboutCoreValues = () => {
    return (
        <section className="py-24 px-6 bg-accent/10">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-serif mb-16">Our Core Values</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {values.map((value, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex flex-col items-center p-8 bg-white rounded-[2.5rem] shadow-sm border border-accent/20"
                        >
                            <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-8">
                                {value.icon}
                            </div>
                            <h3 className="text-2xl font-serif mb-6">{value.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {value.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutCoreValues;
