"use client";

import React from "react";
import SpecialsHero from "@/components/specials/SpecialsHero";
import SpecialsGrid from "@/components/specials/SpecialsGrid";
import SpecialsCTA from "@/components/specials/SpecialsCTA";

export default function SpecialsPage() {
    return (
        <main className="min-h-screen bg-background pb-20">
            <SpecialsHero />
            <SpecialsGrid />
            <SpecialsCTA />
        </main>
    );
}
