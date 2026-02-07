"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/CartContext";

const selections = [
    {
        category: "BREAKFAST SPECIAL",
        name: "Artisan Avocado Toast",
        price: "$14.00",
        description: "Sourdough bread topped with mashed Hass avocado, poached organic egg, and smoked paprika.",
        image: "/images/menu/avocado_toast.jpg",
    },
    {
        category: "COLD BREW",
        name: "Caramel Nitro Brew",
        price: "$8.50",
        description: "12-hour steeped cold brew infused with house-made salted caramel and nitrogen for a silky finish.",
        image: "/images/menu/caramel_nitro_brew.jpg",
    },
    {
        category: "PASTRY SPECIAL",
        name: "Lemon Poppyseed Loaf",
        price: "$6.25",
        description: "Zesty lemon glaze over a moist, tender sponge. Perfect with an Earl Grey tea.",
        image: "/images/menu/lemon_poppyseed.jpg",
    },
];

const DailySelection = () => {
    const { addToCart } = useCart();

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-black mb-4">Chef's Daily Selection</h2>
                <div className="w-24 h-1 bg-primary mx-auto" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {selections.map((item, index) => (
                    <motion.div
                        key={item.name}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="group bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-accent/50 border border-accent/50 flex flex-col cursor-pointer"
                    >
                        <div
                            className="relative aspect-square overflow-hidden group/img cursor-pointer"
                            onClick={() => addToCart({
                                id: `daily-${index}`,
                                name: item.name,
                                price: item.price,
                                image: item.image,
                                description: item.description
                            })}
                        >
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                        </div>
                        <div className="p-8 flex flex-col flex-grow">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-[10px] sm:text-xs font-bold tracking-widest text-primary bg-primary/5 px-3 py-1 rounded-full border border-primary/10">
                                    {item.category}
                                </span>
                                <span className="font-black text-xl">{item.price}</span>
                            </div>
                            <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                                {item.name}
                            </h3>
                            <p className="text-muted-foreground text-sm mb-8 leading-relaxed line-clamp-3">
                                {item.description}
                            </p>
                            <button
                                onClick={() => addToCart({
                                    id: `daily-${index}`,
                                    name: item.name,
                                    price: item.price,
                                    image: item.image,
                                    description: item.description
                                })}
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

export default DailySelection;
