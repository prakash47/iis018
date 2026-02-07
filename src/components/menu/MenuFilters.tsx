"use client";

import React from "react";
import { Leaf, Wheat, Droplets, Nut, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tag } from "@/lib/menu-data";

interface MenuFiltersProps {
    activeFilter: Tag | "All";
    setActiveFilter: (filter: Tag | "All") => void;
}

const MenuFilters: React.FC<MenuFiltersProps> = ({ activeFilter, setActiveFilter }) => {
    const filters: { name: Tag | "All"; icon?: React.ReactNode }[] = [
        { name: "All" },
        { name: "Vegan", icon: <Leaf className="w-4 h-4" /> },
        { name: "Gluten-Free", icon: <Wheat className="w-4 h-4" /> },
        { name: "Dairy-Free", icon: <Droplets className="w-4 h-4" /> },
        { name: "Nut-Free", icon: <Nut className="w-4 h-4" /> },
    ];

    return (
        <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Search Bar - Matching Homepage but for menu */}
            <div className="md:hidden w-full mb-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search menu..."
                        className="w-full pl-10 pr-4 py-3 bg-accent/30 rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
                    />
                </div>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-3">
                {filters.map((filter) => (
                    <button
                        key={filter.name}
                        onClick={() => setActiveFilter(filter.name)}
                        className={cn(
                            "flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all border",
                            activeFilter === filter.name
                                ? "bg-secondary text-white border-secondary shadow-lg shadow-secondary/20"
                                : "bg-white text-muted-foreground border-accent hover:border-primary/50"
                        )}
                    >
                        {filter.icon && <span className={cn(activeFilter === filter.name ? "text-primary" : "text-primary/70")}>{filter.icon}</span>}
                        {filter.name === "All" ? "All Items" : filter.name}
                    </button>
                ))}
            </div>

            {/* Legend Markers */}
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-[10px] sm:text-xs font-black tracking-widest text-muted-foreground uppercase">Vegan</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-orange-400" />
                    <span className="text-[10px] sm:text-xs font-black tracking-widest text-muted-foreground uppercase">GF</span>
                </div>
            </div>
        </div>
    );
};

export default MenuFilters;
