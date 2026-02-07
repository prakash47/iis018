"use client";

import React from "react";
import AboutHero from "@/components/about/AboutHero";
import AboutPhilosophy from "@/components/about/AboutPhilosophy";
import AboutDedication from "@/components/about/AboutDedication";
import AboutCoreValues from "@/components/about/AboutCoreValues";

export default function AboutPage() {
    return (
        <div className="bg-background min-h-screen">
            <AboutHero />
            <div className="space-y-0">
                <AboutPhilosophy />
                <AboutDedication />
                <AboutCoreValues />
            </div>
        </div>
    );
}
