"use client";

import React from "react";

const AccountDetails = () => {
    const details = [
        { label: "Full Name", value: "Julian Thorne" },
        { label: "Email Address", value: "j.thorne@example.com" },
        { label: "Phone Number", value: "+1 (555) 123-4567" },
        { label: "Loyalty Points", value: "1,240 pts", extra: "(Gold Tier)" },
    ];

    return (
        <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-accent/20">
            <h3 className="text-[10px] font-black tracking-[0.2em] uppercase text-muted-foreground mb-10">Account Details</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-16">
                {details.map((detail) => (
                    <div key={detail.label}>
                        <div className="text-[9px] font-black tracking-widest uppercase text-muted-foreground mb-2">
                            {detail.label}
                        </div>
                        <div className="font-bold flex items-baseline gap-2">
                            {detail.value}
                            {detail.extra && <span className="text-[9px] text-muted-foreground font-black uppercase tracking-widest">{detail.extra}</span>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AccountDetails;
