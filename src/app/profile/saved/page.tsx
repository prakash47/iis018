"use client";

import React from "react";
import Image from "next/image";
import { Heart, ShoppingBag, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/lib/CartContext";
import ProcessingButton from "@/components/shared/ProcessingButton";

const favorites = [
    {
        id: "s6",
        name: "Lavender Honey Latte",
        price: "$6.50",
        description: "Signature double-shot espresso infused with wild lavender and locally sourced clover honey.",
        image: "/images/menu/lavender_mocha.jpg"
    },
    {
        id: "feat-1",
        name: "Truffle Avocado Toast",
        price: "$14.00",
        description: "Sourdough toast topped with smashed organic avocados, shaved black truffles, and sea salt.",
        image: "/images/menu/avocado_toast.jpg"
    },
    {
        id: "p1",
        name: "Artisan Croissant",
        price: "$4.50",
        description: "Buttery, multi-layered pastry baked fresh every morning in our traditional stone oven.",
        image: "/images/menu/croissant.jpg"
    },
    {
        id: "b4",
        name: "Matcha Zen Bowl",
        price: "$12.50",
        description: "Premium grade ceremonial matcha whisked with oat milk and topped with fresh berries.",
        image: "/images/menu/latte.jpg"
    },
    {
        id: "b5",
        name: "Smoked Salmon Bagel",
        price: "$13.50",
        description: "Fresh bagel with Norwegian smoked salmon, herb cream cheese, capers, and red onion.",
        image: "/images/menu/salmon_benedict.jpg"
    },
    {
        id: "c4",
        name: "Iced Vanilla Bean",
        price: "$5.75",
        description: "12-hour cold brew infused with organic vanilla bean pods and a dash of sweet cream.",
        image: "/images/menu/iced_vanilla_bean.jpg"
    }
];

export default function FavoritesPage() {
    const { addToCart } = useCart();

    const handleAddAll = async () => {
        for (const item of favorites) {
            addToCart({
                id: item.id,
                name: item.name,
                price: item.price,
                image: item.image,
                description: item.description
            });
        }
        await new Promise(resolve => setTimeout(resolve, 1500));
    };

    return (
        <div className="space-y-10">
            <div>
                <h1 className="text-4xl font-black mb-3 tracking-tight serif">Your Favorites</h1>
                <p className="text-muted-foreground text-base leading-relaxed font-medium">
                    A curated list of your go-to flavors at Aura Brew. Re-order with a single click.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {favorites.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="group bg-white rounded-[1.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-accent/10 cursor-pointer flex flex-col"
                    >
                        <div className="relative aspect-square overflow-hidden bg-accent/10">
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                            {/* Heart Badge */}
                            <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#00D084] shadow-lg hover:scale-110 transition-transform" suppressHydrationWarning>
                                <Heart className="w-5 h-5 fill-current" />
                            </button>
                        </div>
                        <div className="p-6 flex flex-col flex-grow">
                            <div className="flex justify-between items-start mb-3">
                                <h3 className="text-xl font-bold tracking-tight pr-4 leading-tight">
                                    {item.name}
                                </h3>
                                <span className="text-[#00D084] font-black text-lg whitespace-nowrap">
                                    {item.price}
                                </span>
                            </div>
                            <p className="text-muted-foreground text-xs leading-relaxed mb-6 line-clamp-2 font-medium">
                                {item.description}
                            </p>
                            <ProcessingButton
                                onClick={() => addToCart({
                                    id: item.id,
                                    name: item.name,
                                    price: item.price,
                                    image: item.image,
                                    description: item.description
                                })}
                                variant="primary"
                                className="mt-auto w-full py-4 rounded-xl bg-[#00D084] hover:bg-[#00B875] border-none text-white font-bold text-[10px] tracking-widest uppercase flex items-center justify-center gap-3 shadow-lg shadow-[#00D084]/20 transition-all"
                            >
                                <ShoppingBag className="w-4 h-4" />
                                Quick Add
                            </ProcessingButton>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Event Banner */}
            <div className="bg-white rounded-[1.5rem] p-8 border border-accent/10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="max-w-xl text-center md:text-left">
                    <h3 className="text-2xl font-black mb-2 serif">Planning an Event?</h3>
                    <p className="text-muted-foreground text-base leading-relaxed font-medium">
                        Order all your favorites in one go for your next gathering.
                    </p>
                </div>
                <ProcessingButton
                    onClick={handleAddAll}
                    variant="primary"
                    className="w-full md:w-auto px-10 py-4 rounded-xl bg-[#00D084] hover:bg-[#00B875] border-none text-white font-bold text-[10px] tracking-widest uppercase flex items-center gap-3 whitespace-nowrap"
                >
                    <Sparkles className="w-4 h-4" />
                    Add All to Cart
                </ProcessingButton>
            </div>
        </div>
    );
}
