"use client";

import React from "react";
import Image from "next/image";
import { ShoppingBag, Calendar } from "lucide-react";

const ProfileSummary = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Last Order */}
            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-accent/20">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-[10px] font-black tracking-[0.2em] uppercase text-muted-foreground">Last Order</h3>
                    <ShoppingBag className="w-4 h-4 text-primary" />
                </div>

                <div className="flex items-center gap-4 mb-6">
                    <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-accent/20">
                        <Image
                            src="/images/menu/latte.jpg"
                            alt="Order Item"
                            fill
                            className="object-cover"
                            sizes="64px"
                        />
                    </div>
                    <div>
                        <h4 className="font-bold text-sm">Double Shot Oat Latte</h4>
                        <p className="text-[10px] text-muted-foreground">Ordered 2 days ago</p>
                    </div>
                </div>

                <button className="text-primary text-[10px] font-black tracking-widest uppercase hover:text-primary/80 transition-colors">
                    Reorder this item
                </button>
            </div>

            {/* Upcoming Reservation */}
            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-accent/20">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-[10px] font-black tracking-[0.2em] uppercase text-muted-foreground">Upcoming Reservation</h3>
                    <Calendar className="w-4 h-4 text-primary" />
                </div>

                <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                        <Calendar className="w-8 h-8" />
                    </div>
                    <div>
                        <h4 className="font-bold text-sm">Table for 2 • Window View</h4>
                        <p className="text-[10px] text-muted-foreground">Friday, Nov 24 • 10:30 AM</p>
                    </div>
                </div>

                <div className="flex gap-4">
                    <button className="text-primary text-[10px] font-black tracking-widest uppercase hover:text-primary/80 transition-colors">
                        View details
                    </button>
                    <button className="text-muted-foreground text-[10px] font-black tracking-widest uppercase hover:text-foreground transition-colors">
                        Reschedule
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProfileSummary;
