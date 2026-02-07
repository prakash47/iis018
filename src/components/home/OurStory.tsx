"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Leaf, Award } from "lucide-react";

const OurStory = () => {
    return (
        <section className="py-24 px-6 bg-accent/30">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">Our Story</h2>
                    <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                        Crafting moments of tranquility through the perfect brew since 2010.
                        Our journey began with a simple mission: to bring the world's most
                        exquisite beans to a space that honors their heritage. Every cup we
                        serve is a testament to the hands that grow the beans and the heart
                        that pours the milk.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div className="flex flex-col gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                <Leaf className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-xl">Ethically Sourced</h3>
                            <p className="text-sm text-muted-foreground">
                                Supporting sustainable farms across three continents.
                            </p>
                        </div>
                        <div className="flex flex-col gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                <Award className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-xl">Premium Quality</h3>
                            <p className="text-sm text-muted-foreground">
                                Micro-batch roasted for peak freshness and flavor.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Image Grid */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative grid grid-cols-2 gap-4 h-[500px]"
                >
                    <div className="relative rounded-3xl overflow-hidden mt-12 shadow-2xl">
                        <Image
                            src="/images/about/story_1.jpg"
                            alt="Coffee Beans"
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 50vw, 33vw"
                        />
                    </div>
                    <div className="relative rounded-3xl overflow-hidden mb-12 shadow-2xl">
                        <Image
                            src="/images/about/story_2.jpg"
                            alt="Cafe Interior"
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 50vw, 33vw"
                        />
                    </div>

                    {/* Decorative element */}
                    <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-2 border-primary/20 rounded-[3rem] scale-110 rotate-3" />
                </motion.div>
            </div>
        </section>
    );
};

export default OurStory;
