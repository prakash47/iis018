"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/CartContext";
import { allSearchableData, MenuItem } from "@/lib/menu-data";

const Navbar = () => {
    const { totalItems, addToCart } = useCart();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState<MenuItem[]>([]);
    const [isSearchFocused, setIsSearchFocused] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (searchQuery.trim() === "") {
            setSearchResults([]);
            return;
        }

        const filtered = allSearchableData.filter(item =>
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.category.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setSearchResults(filtered.slice(0, 5));
    }, [searchQuery]);

    const navLinks = [
        { name: "Menu", href: "/menu" },
        { name: "Our Story", href: "/about" },
        { name: "Specials", href: "/specials" },
        { name: "Reservations", href: "/reservations" },
    ];

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
                isScrolled ? "bg-background/80 backdrop-blur-md shadow-sm" : "bg-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                        A
                    </div>
                    <span className="font-bold text-xl tracking-tight text-foreground">Aura Brew</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Search and Action Buttons */}
                <div className="hidden md:flex items-center gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search coffee..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onFocus={() => setIsSearchFocused(true)}
                            onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                            className="pl-10 pr-4 py-2 bg-accent/50 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 w-48 focus:w-64 transition-all"
                            suppressHydrationWarning
                        />

                        {/* Search Results Dropdown */}
                        <AnimatePresence>
                            {isSearchFocused && searchResults.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    className="absolute top-full right-0 mt-3 w-80 bg-white/95 backdrop-blur-xl border border-accent/50 rounded-3xl shadow-2xl overflow-hidden z-[60]"
                                >
                                    <div className="p-4 border-b border-accent/50">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Results</p>
                                    </div>
                                    <div className="max-h-96 overflow-y-auto">
                                        {searchResults.map((item) => (
                                            <div
                                                key={item.id}
                                                className="p-4 hover:bg-accent/30 transition-colors flex items-center gap-4 group"
                                            >
                                                <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="flex-grow min-w-0">
                                                    <h4 className="font-bold text-sm truncate">{item.name}</h4>
                                                    <p className="text-xs text-muted-foreground truncate">{item.category} • {item.price}</p>
                                                </div>
                                                <button
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        addToCart({ ...item });
                                                    }}
                                                    className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <ShoppingBag className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                    {searchResults.length >= 5 && (
                                        <Link
                                            href="/menu"
                                            className="block p-4 text-center text-xs font-bold text-primary hover:bg-primary/5 transition-colors border-t border-accent/50"
                                            onClick={() => setIsSearchFocused(false)}
                                        >
                                            View All Results
                                        </Link>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                    <div className="hidden md:flex items-center gap-6">
                        <div className="relative group">
                            <Link href="/checkout" className="text-foreground hover:text-primary transition-colors block p-2">
                                <ShoppingBag className="w-6 h-6" />
                                {totalItems > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                                        {totalItems}
                                    </span>
                                )}
                            </Link>
                        </div>
                        <Link href="/profile" className="text-foreground hover:text-primary transition-colors">
                            <User className="w-6 h-6" />
                        </Link>
                        <Link href="/checkout" className="bg-primary text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-primary/90 transition-all hover:scale-105 shadow-xl shadow-primary/20">
                            Order Online
                        </Link>
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-foreground"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-background shadow-xl border-t border-accent p-6 flex flex-col gap-4 md:hidden"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-lg font-medium text-foreground py-2 border-b border-accent/50"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="flex items-center justify-between border-t border-accent/50 pt-4 mt-2">
                            <Link
                                href="/checkout"
                                className="flex items-center gap-3 text-lg font-medium text-foreground"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <ShoppingBag className="w-5 h-5" />
                                Cart ({totalItems})
                            </Link>
                        </div>
                        <Link
                            href="/checkout"
                            className="bg-primary text-white px-6 py-3 rounded-xl text-center font-semibold mt-4"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Order Online
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
