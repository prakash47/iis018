"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Clock, Flame, Leaf, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/CartContext";

import { specialsData } from "@/lib/menu-data";

const SpecialsGrid = () => {
    const { addToCart } = useCart();

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {specialsData.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group flex flex-col h-full bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-accent/20 cursor-pointer"
                    >
                        {/* Image Container */}
                        <div className="relative h-72 w-full overflow-hidden shrink-0">
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                            {/* Badges */}
                            <div className="absolute top-6 left-6 flex items-center gap-2">
                                <div className={cn("flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest", item.badgeColor)}>
                                    {item.badgeIcon === "star" && <Star className="w-3 h-3" />}
                                    {item.badgeIcon === "clock" && <Clock className="w-3 h-3" />}
                                    {item.badgeIcon === "flame" && <Flame className="w-3 h-3" />}
                                    {item.badgeIcon === "leaf" && <Leaf className="w-3 h-3" />}
                                    {item.badge}
                                </div>
                            </div>
                            <div className="absolute top-6 right-6">
                                <div className="bg-white/90 backdrop-blur-md p-2 rounded-full shadow-lg">
                                    <Star className="w-4 h-4 text-secondary fill-secondary" />
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-8 flex flex-col flex-grow">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-2xl font-serif text-foreground group-hover:text-primary transition-colors pr-4">
                                    {item.name}
                                </h3>
                                <span className="text-primary font-black text-xl whitespace-nowrap">
                                    {item.price}
                                </span>
                            </div>
                            <p className="text-muted-foreground text-sm leading-relaxed mb-8 line-clamp-3">
                                {item.description}
                            </p>
                            <button
                                onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, image: item.image, description: item.description })}
                                className="mt-auto w-full py-4 bg-secondary text-white font-bold rounded-2xl hover:bg-secondary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-secondary/20"
                            >
                                <ShoppingBag className="w-5 h-5" />
                                Add to Order
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default SpecialsGrid;
