"use client";

import React, { useState } from "react";
import MenuHero from "@/components/menu/MenuHero";
import MenuFilters from "@/components/menu/MenuFilters";
import MenuSection from "@/components/menu/MenuSection";
import { menuData, Tag } from "@/lib/menu-data";

export default function MenuPage() {
    const [activeFilter, setActiveFilter] = useState<Tag | "All">("All");

    const filteredData = activeFilter === "All"
        ? menuData
        : menuData.filter(item => item.tags?.includes(activeFilter as Tag));

    const coffeeItems = filteredData.filter(item => item.category === "Coffee");
    const brunchItems = filteredData.filter(item => item.category === "Brunch");
    const pastryItems = filteredData.filter(item => item.category === "Pastries");

    return (
        <div className="bg-background min-h-screen pt-24 pb-20">
            <MenuHero />
            <MenuFilters activeFilter={activeFilter} setActiveFilter={setActiveFilter} />

            <div className="max-w-7xl mx-auto px-6 space-y-20">
                <MenuSection title="Artisanal Coffee" items={coffeeItems} layout="compact" />
                <MenuSection title="Elevated Brunch" items={brunchItems} layout="grid" />
                <MenuSection title="Artisan Pastries" items={pastryItems} layout="row" />
            </div>
        </div>
    );
}
