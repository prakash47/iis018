"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/CartContext";
import { useRouter } from "next/navigation";

const delights = [
    {
        name: "Signature Espresso",
        price: "$3.50",
        description: "Rich, bold, and intense profile.",
        image: "/images/menu/espresso.jpg",
    },
    {
        name: "Almond Croissant",
        price: "$5.75",
        description: "Buttery, flaky, and golden brown.",
        image: "/images/menu/croissant.jpg",
    },
    {
        name: "Velvet Latte",
        price: "$5.25",
        description: "Smooth, creamy, with micro-foam.",
        image: "/images/menu/latte.jpg",
    },
    {
        name: "Artisan Scone",
        price: "$4.95",
        description: "Sweet berries with savory dough.",
        image: "/images/menu/scone.jpg",
    },
];

const FeaturedDelights = () => {
    const { addToCart } = useCart();
    const router = useRouter();

    const handleItemClick = (item: any) => {
        addToCart({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            description: item.description
        });
        router.push("/menu");
    };

    const handleQuickAdd = (e: React.MouseEvent, item: any) => {
        e.stopPropagation();
        addToCart({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            description: item.description
        });
    };

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-12">
                <div>
                    <h2 className="text-4xl md:text-5xl font-black mb-4">Featured Delights</h2>
                    <p className="text-muted-foreground text-lg">Our barista's top recommendations for you.</p>
                </div>
                <button className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                    See All <ArrowRight className="w-5 h-5" />
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {delights.map((item, index) => (
                    <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="group cursor-pointer h-full"
                    >
                        <div
                            className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-6 bg-accent/50 group/img"
                            onClick={() => handleItemClick({ ...item, id: `feat-${index}` })}
                        >
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            />
                            {/* Quick Add Overlay */}
                            <div className="absolute bottom-4 right-4 opacity-0 translate-y-4 group-hover/img:opacity-100 group-hover/img:translate-y-0 transition-all duration-300">
                                <button
                                    onClick={(e) => handleQuickAdd(e, { ...item, id: `feat-${index}` })}
                                    className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
                                    title="Quick Add to Cart"
                                >
                                    <Plus className="w-6 h-6" />
                                </button>
                            </div>
                        </div>
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-xl">{item.name}</h3>
                            <span className="text-primary font-bold">{item.price}</span>
                        </div>
                        <p className="text-muted-foreground text-sm line-clamp-2 pb-4">{item.description}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default FeaturedDelights;
