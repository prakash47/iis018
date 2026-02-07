"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Elena Rodriguez",
        role: "Local Guide",
        avatar: "https://i.pravatar.cc/150?u=elena",
        rating: 5,
        quote: "The atmosphere here is unmatched. It's my go-to spot for morning focus and the lattes are consistently perfect.",
    },
    {
        name: "James Chen",
        role: "Coffee Enthusiast",
        avatar: "https://i.pravatar.cc/150?u=james",
        rating: 5,
        quote: "Finally a place that takes their beans seriously. The pour-over is the best I've had in the city.",
    },
    {
        name: "Sarah Jenkins",
        role: "Regular Customer",
        avatar: "https://i.pravatar.cc/150?u=sarah",
        rating: 5,
        quote: "Their pastries are divine. The almond croissant is a must-try. Such a beautiful, premium aesthetic.",
    },
];

const Testimonials = () => {
    return (
        <section className="py-24 px-6 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-black mb-4">What Our Community Says</h2>
                <p className="text-muted-foreground">Hear from our regular visitors.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((item, index) => (
                    <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="bg-accent/10 p-10 rounded-[3rem] border border-accent/20 relative"
                    >
                        <div className="flex gap-1 mb-6 text-primary">
                            {[...Array(item.rating)].map((_, i) => (
                                <Star key={i} className="w-5 h-5 fill-current" />
                            ))}
                        </div>
                        <p className="text-lg italic text-foreground/80 mb-10 leading-relaxed group-hover:text-foreground transition-colors">
                            "{item.quote}"
                        </p>
                        <div className="flex items-center gap-4 pt-6 border-t border-accent/30">
                            <div className="relative w-14 h-14 rounded-2xl overflow-hidden shadow-lg border-2 border-white">
                                <Image src={item.avatar} alt={item.name} fill className="object-cover" sizes="56px" />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg">{item.name}</h4>
                                <p className="text-sm text-muted-foreground">{item.role}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
