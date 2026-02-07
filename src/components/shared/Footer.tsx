"use client";

import React from "react";
import Link from "next/link";
import { Send, Instagram, Twitter, Facebook } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-secondary text-white py-24 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
                {/* Brand Section */}
                <div className="flex flex-col gap-6">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                            A
                        </div>
                        <span className="font-bold text-2xl tracking-tight">Aura Brew</span>
                    </Link>
                    <p className="text-white/60 leading-relaxed">
                        Premium coffee experiences curated with passion. Find us in
                        the heart of the city for a moment of peace.
                    </p>
                    <div className="flex gap-4">
                        <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors" suppressHydrationWarning>
                            <Instagram className="w-5 h-5" />
                        </button>
                        <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors" suppressHydrationWarning>
                            <Twitter className="w-5 h-5" />
                        </button>
                        <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors" suppressHydrationWarning>
                            <Facebook className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="flex flex-col gap-6">
                    <h4 className="font-bold text-xl">Quick Links</h4>
                    <ul className="flex flex-col gap-4 text-white/60">
                        <li><Link href="#" className="hover:text-primary transition-colors">Full Menu</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors">Locations</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                    </ul>
                </div>

                {/* Visit Us */}
                <div className="flex flex-col gap-6">
                    <h4 className="font-bold text-xl">Visit Us</h4>
                    <div className="flex flex-col gap-4 text-white/60">
                        <p>123 Serenity Lane<br />Brew City, BC 56789</p>
                        <p>Mon–Fri: 7am – 8pm<br />Sat–Sun: 8am – 9pm</p>
                    </div>
                </div>

                {/* Newsletter */}
                <div className="flex flex-col gap-6">
                    <h4 className="font-bold text-xl">Newsletter</h4>
                    <p className="text-white/60">Join our brew club for exclusive offers and updates.</p>
                    <div className="relative">
                        <input
                            type="email"
                            placeholder="Your email"
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-primary transition-colors"
                            suppressHydrationWarning
                        />
                        <button className="absolute right-2 top-2 bottom-2 bg-primary px-4 rounded-xl hover:bg-primary/90 transition-all" suppressHydrationWarning>
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 text-center text-white/40 text-sm">
                <p>&copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> Aura Brew Ltd. All Rights Reserved. Designed for premium experiences.</p>
            </div>
        </footer>
    );
};

export default Footer;
