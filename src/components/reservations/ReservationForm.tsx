"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Users, Clock, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const timeSlots = ["09:00 AM", "10:30 AM", "12:00 PM", "01:30 PM", "03:00 PM", "04:30 PM"];

const ReservationForm = () => {
    const [selectedTime, setSelectedTime] = useState("12:00 PM");

    return (
        <section className="relative px-6 -mt-32 z-10">
            <div className="max-w-4xl mx-auto bg-white rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] p-8 md:p-12 border border-accent/50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                    {/* Date Picker Section */}
                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5" />
                            Select Date
                        </label>
                        <div className="relative">
                            <input
                                type="date"
                                defaultValue="2024-02-04"
                                className="w-full bg-accent/30 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary/20 transition-all font-medium text-foreground outline-none cursor-pointer"
                            />
                        </div>
                    </div>

                    {/* Guests Picker Section */}
                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                            <Users className="w-3.5 h-3.5" />
                            Number of Guests
                        </label>
                        <select
                            defaultValue="2 People"
                            className="w-full bg-accent/30 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary/20 transition-all font-medium text-foreground outline-none cursor-pointer appearance-none"
                        >
                            <option>1 Person</option>
                            <option>2 People</option>
                            <option>3 People</option>
                            <option>4 People</option>
                            <option>5+ People</option>
                        </select>
                    </div>
                </div>

                {/* Time Selection */}
                <div className="space-y-4 mb-10">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" />
                        Available Times
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                        {timeSlots.map((time) => (
                            <button
                                key={time}
                                onClick={() => setSelectedTime(time)}
                                className={cn(
                                    "py-3 px-4 rounded-xl text-xs font-bold transition-all border",
                                    selectedTime === time
                                        ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                                        : "bg-white text-muted-foreground border-accent hover:border-primary/50"
                                )}
                            >
                                {time}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Special Requests */}
                <div className="space-y-4 mb-12">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                        <Info className="w-3.5 h-3.5" />
                        Special Requests (Optional)
                    </label>
                    <textarea
                        placeholder="Let us know about allergies, special occasions, or seating preferences..."
                        className="w-full bg-accent/30 border-none rounded-[2rem] py-6 px-8 focus:ring-2 focus:ring-primary/20 transition-all font-medium text-foreground outline-none min-h-[120px] resize-none"
                    />
                </div>

                {/* Confirm Button */}
                <button className="w-full py-5 bg-secondary text-white font-black text-lg rounded-2xl hover:bg-secondary/90 transition-all shadow-xl shadow-secondary/20 active:scale-[0.98]">
                    Confirm Your Table
                </button>
            </div>
        </section>
    );
};

export default ReservationForm;
