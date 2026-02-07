"use client";

import React from "react";
import { Bell, Sparkles } from "lucide-react";

export default function NotificationsPage() {
    return (
        <div className="bg-white rounded-[2.5rem] p-16 shadow-sm border border-accent/20 text-center min-h-[500px] flex flex-col items-center justify-center">
            <div className="w-24 h-24 bg-primary/5 rounded-[2rem] flex items-center justify-center text-primary mb-8">
                <Bell className="w-10 h-10" />
            </div>
            <h1 className="text-4xl font-black mb-4 tracking-tight">Stay Updated</h1>
            <p className="text-muted-foreground text-lg max-w-md mx-auto font-medium leading-relaxed">
                You're all caught up! We'll notify you here about your orders, table reservations, and exclusive offers.
            </p>
            <div className="mt-12 p-8 bg-accent/10 rounded-[2rem] border border-accent/20 flex items-center gap-4">
                <Sparkles className="w-8 h-8 text-primary" />
                <p className="text-left text-sm font-bold text-foreground/80">
                    Tip: Enable push notifications in your browser settings to never miss a fresh brew alert.
                </p>
            </div>
        </div>
    );
}
