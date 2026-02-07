"use client";

import React from "react";
import { Users, Clock, Calendar, CheckCircle2 } from "lucide-react";
import ProcessingButton from "@/components/shared/ProcessingButton";

const upcomingReservations = [
    { id: 1, type: "Afternoon Tea", date: "OCT 24", time: "03:00 PM", guests: "2 People", status: "Confirmed" },
    { id: 2, type: "Weekend Brunch", date: "NOV 12", time: "10:30 AM", guests: "4 People", status: "Confirmed" }
];

const pastReservations = [
    { id: 3, type: "Morning Brew Session", date: "SEP 15", time: "09:00 AM", guests: "2 People" },
    { id: 4, type: "Study Corner", date: "AUG 28", time: "01:30 PM", guests: "1 Person" }
];

export default function ReservationsPage() {
    const handleModify = async () => {
        await new Promise(resolve => setTimeout(resolve, 1500));
    };

    const handleCancel = async () => {
        await new Promise(resolve => setTimeout(resolve, 2000));
    };

    const handleRebook = async () => {
        await new Promise(resolve => setTimeout(resolve, 1000));
    };

    return (
        <div className="space-y-12">
            <h1 className="text-4xl font-black tracking-tight text-[#1A1A1A] serif">My Reservations</h1>

            <div className="space-y-8">
                <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground ml-1">Upcoming Reservations</h2>
                <div className="grid grid-cols-1 gap-6">
                    {upcomingReservations.map((res) => (
                        <div key={res.id} className="group bg-white rounded-[1.5rem] p-8 border border-accent/10 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row items-center gap-8">
                            {/* Date Block */}
                            <div className="flex-shrink-0 w-24 h-24 bg-white rounded-2xl flex flex-col items-center justify-center p-4 border border-accent/10 shadow-sm">
                                <span className="text-[10px] font-bold tracking-widest text-muted-foreground/60 uppercase">{res.date.split(' ')[0]}</span>
                                <span className="text-3xl font-black text-foreground">{res.date.split(' ')[1]}</span>
                            </div>

                            {/* Details */}
                            <div className="flex-grow space-y-2">
                                <h3 className="text-2xl font-bold text-[#1A1A1A]">{res.type}</h3>
                                <div className="flex flex-wrap gap-4 text-sm font-medium text-muted-foreground">
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-primary" />
                                        {res.time}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Users className="w-4 h-4 text-primary" />
                                        {res.guests}
                                    </div>
                                </div>
                                <div className="mt-2 inline-flex items-center gap-2 bg-[#00D084]/5 text-[#00D084] px-4 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest border border-[#00D084]/10">
                                    Confirmed
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 w-full md:w-auto">
                                <ProcessingButton
                                    onClick={handleModify}
                                    variant="outline"
                                    className="flex-1 md:w-28 py-3 rounded-lg font-bold text-[11px] uppercase tracking-wider border-accent/20 hover:border-primary/30"
                                >
                                    Modify
                                </ProcessingButton>
                                <ProcessingButton
                                    onClick={handleCancel}
                                    variant="danger"
                                    className="flex-1 md:w-28 py-3 rounded-lg font-bold text-[11px] uppercase tracking-wider border-red-50 text-red-500 hover:bg-red-50"
                                >
                                    Cancel
                                </ProcessingButton>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="space-y-8 pt-6">
                <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground ml-1">Past Reservations</h2>
                <div className="grid grid-cols-1 gap-4">
                    {pastReservations.map((res) => (
                        <div key={res.id} className="group bg-white rounded-[1.5rem] p-8 border border-accent/5 flex flex-col md:flex-row items-center gap-8 hover:bg-white/80 transition-all">
                            {/* Date Block */}
                            <div className="flex-shrink-0 w-20 h-20 bg-accent/5 rounded-xl flex flex-col items-center justify-center p-4">
                                <span className="text-[9px] font-bold tracking-widest text-muted-foreground/40 uppercase">{res.date.split(' ')[0]}</span>
                                <span className="text-xl font-bold text-foreground/40">{res.date.split(' ')[1]}</span>
                            </div>

                            <div className="flex-grow space-y-1 text-center md:text-left">
                                <h3 className="text-xl font-bold text-foreground/70">{res.type}</h3>
                                <p className="text-xs font-medium text-muted-foreground/40">{res.time} • {res.guests}</p>
                            </div>

                            <ProcessingButton
                                onClick={handleRebook}
                                variant="ghost"
                                className="font-bold text-[11px] uppercase tracking-wider text-muted-foreground/60 hover:text-primary transition-colors"
                            >
                                Rebook Table
                            </ProcessingButton>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
