"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag, Leaf, Droplets, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { MenuItem } from "@/lib/menu-data";
import { useCart } from "@/lib/CartContext";

interface MenuSectionProps {
    title: string;
    items: MenuItem[];
    layout: "compact" | "grid" | "row";
}

const MenuSection: React.FC<MenuSectionProps> = ({ title, items, layout }) => {
    const { addToCart } = useCart();

    if (items.length === 0) return null;

    return (
        <section>
            <h2 className="text-3xl font-black mb-10 text-foreground">{title}</h2>

            <div className={cn(
                "grid gap-10",
                layout === "compact" && "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
                layout === "grid" && "grid-cols-1 md:grid-cols-3",
                layout === "row" && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            )}>
                {items.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className={cn(
                            "group relative flex cursor-pointer h-full",
                            layout === "compact" ? "flex-row gap-6 items-start" : "flex-col"
                        )}
                    >
                        {/* Image Container */}
                        <div className={cn(
                            "relative rounded-3xl overflow-hidden bg-accent/20 shrink-0",
                            layout === "compact" ? "w-24 h-24 shadow-lg" : "w-full aspect-square mb-6 shadow-xl",
                            layout === "grid" && "aspect-[4/3]"
                        )}>
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                sizes={layout === "compact" ? "96px" : layout === "grid" ? "400px" : "300px"}
                            />

                            {/* Floating Add Button for compact/row layouts */}
                            {layout !== "grid" && (
                                <button
                                    onClick={(e) => { e.stopPropagation(); addToCart({ id: item.id, name: item.name, price: item.price, image: item.image, description: item.description }); }}
                                    className="absolute bottom-2 right-2 p-2 bg-white/90 backdrop-blur-md rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-primary hover:text-white"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            )}

                            {/* Floating Tags for non-compact layouts */}
                            {layout !== "compact" && (
                                <div className="absolute top-4 right-4 flex flex-col gap-2">
                                    {item.isVegan && (
                                        <div className="bg-white/90 backdrop-blur-md p-2 rounded-full shadow-sm">
                                            <Leaf className="w-3 h-3 text-green-600" />
                                        </div>
                                    )}
                                    {item.tags?.includes("Dairy-Free") && (
                                        <div className="bg-white/90 backdrop-blur-md p-2 rounded-full shadow-sm">
                                            <Droplets className="w-3 h-3 text-blue-500" />
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Content Container */}
                        <div className="flex-grow flex flex-col">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex flex-col gap-1">
                                    <h3 className={cn(
                                        "font-bold leading-tight group-hover:text-primary transition-colors",
                                        layout === "compact" ? "text-lg" : "text-xl"
                                    )}>
                                        {item.name}
                                        {layout === "compact" && item.isVegan && (
                                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500 ml-2" />
                                        )}
                                        {layout === "compact" && item.isGF && (
                                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-orange-400 ml-2" />
                                        )}
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 max-w-[280px]">
                                        {item.description}
                                    </p>
                                </div>
                                <div className="text-primary font-black text-lg">{item.price}</div>
                            </div>

                            {/* Action Buttons for Grid Layout */}
                            {layout === "grid" && (
                                <button
                                    onClick={(e) => { e.stopPropagation(); addToCart({ id: item.id, name: item.name, price: item.price, image: item.image, description: item.description }); }}
                                    className="mt-auto w-full py-4 bg-secondary text-white font-bold rounded-2xl hover:bg-secondary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-secondary/20"
                                >
                                    <ShoppingBag className="w-5 h-5" />
                                    Add to Order
                                </button>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default MenuSection;
