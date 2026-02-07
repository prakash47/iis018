"use client";

import React, { useState, useEffect } from "react";
import { Bike, Store, CreditCard, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";

interface CheckoutFormProps {
    formData: {
        firstName: string;
        lastName: string;
        email: string;
        address: string;
        cardNumber: string;
        expiryDate: string;
        cvv: string;
        deliveryType: "delivery" | "pickup";
        paymentType: "card" | "wallet";
    };
    onChange: (field: string, value: string) => void;
}

const CheckoutForm = ({ formData, onChange }: CheckoutFormProps) => {
    const [walletBalance, setWalletBalance] = useState<number | null>(null);

    useEffect(() => {
        // Generate a random wallet balance between 0 and 1000
        setWalletBalance(Math.floor(Math.random() * 1001));
    }, []);

    return (
        <div className="space-y-8 pb-20">
            {/* Step 1: Delivery or Pickup */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-accent/20">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-black text-sm">
                        1
                    </div>
                    <h3 className="text-xl font-black">Delivery or Pickup</h3>
                </div>

                <div className="flex bg-accent/30 p-1.5 rounded-2xl w-fit">
                    <button
                        onClick={() => onChange("deliveryType", "delivery")}
                        className={cn(
                            "flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all",
                            formData.deliveryType === "delivery"
                                ? "bg-white text-primary shadow-sm"
                                : "text-muted-foreground hover:text-foreground"
                        )}
                        suppressHydrationWarning
                    >
                        <Bike className="w-4 h-4" />
                        Delivery
                    </button>
                    <button
                        onClick={() => onChange("deliveryType", "pickup")}
                        className={cn(
                            "flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all",
                            formData.deliveryType === "pickup"
                                ? "bg-white text-primary shadow-sm"
                                : "text-muted-foreground hover:text-foreground"
                        )}
                        suppressHydrationWarning
                    >
                        <Store className="w-4 h-4" />
                        Store Pickup
                    </button>
                </div>
            </div>

            {/* Step 2: Personal Information */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-accent/20">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-black text-sm">
                        2
                    </div>
                    <h3 className="text-xl font-black">Personal Information</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase text-foreground/70 ml-1">First Name <span className="text-primary">*</span></label>
                        <input
                            type="text"
                            placeholder="John"
                            value={formData.firstName}
                            onChange={(e) => onChange("firstName", e.target.value)}
                            required
                            className="w-full bg-white border border-accent rounded-2xl py-4 px-6 focus:ring-1 focus:ring-primary/20 transition-all font-medium outline-none"
                            suppressHydrationWarning
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase text-foreground/70 ml-1">Last Name</label>
                        <input
                            type="text"
                            placeholder="Doe"
                            value={formData.lastName}
                            onChange={(e) => onChange("lastName", e.target.value)}
                            className="w-full bg-white border border-accent rounded-2xl py-4 px-6 focus:ring-1 focus:ring-primary/20 transition-all font-medium outline-none"
                            suppressHydrationWarning
                        />
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase text-foreground/70 ml-1">Email Address <span className="text-primary">*</span></label>
                        <input
                            type="email"
                            placeholder="john.doe@example.com"
                            value={formData.email}
                            onChange={(e) => onChange("email", e.target.value)}
                            required
                            className="w-full bg-white border border-accent rounded-2xl py-4 px-6 focus:ring-1 focus:ring-primary/20 transition-all font-medium outline-none"
                            suppressHydrationWarning
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase text-foreground/70 ml-1">Delivery Address <span className="text-primary">*</span></label>
                        <input
                            type="text"
                            placeholder="123 Coffee Street, Suite 400"
                            value={formData.address}
                            onChange={(e) => onChange("address", e.target.value)}
                            required
                            className="w-full bg-white border border-accent rounded-2xl py-4 px-6 focus:ring-1 focus:ring-primary/20 transition-all font-medium outline-none"
                            suppressHydrationWarning
                        />
                    </div>
                </div>
            </div>

            {/* Step 3: Payment Details */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-accent/20">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-black text-sm">
                        3
                    </div>
                    <h3 className="text-xl font-black">Payment Details</h3>
                </div>

                <div className="flex gap-4 mb-8">
                    <button
                        onClick={() => onChange("paymentType", "card")}
                        className={cn(
                            "flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl border-2 transition-all font-bold",
                            formData.paymentType === "card"
                                ? "border-primary bg-primary/5 text-primary"
                                : "border-accent bg-transparent text-muted-foreground hover:border-accent-foreground/20"
                        )}
                        suppressHydrationWarning
                    >
                        <CreditCard className="w-5 h-5" />
                        Card
                    </button>
                    <button
                        onClick={() => onChange("paymentType", "wallet")}
                        className={cn(
                            "flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl border-2 transition-all font-bold",
                            formData.paymentType === "wallet"
                                ? "border-primary bg-primary/5 text-primary"
                                : "border-accent bg-transparent text-muted-foreground hover:border-accent-foreground/20"
                        )}
                        suppressHydrationWarning
                    >
                        <Wallet className="w-5 h-5" />
                        Wallet
                    </button>
                </div>

                <div className="min-h-[160px]">
                    {formData.paymentType === "card" ? (
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase text-foreground/70 ml-1">Card Number <span className="text-primary">*</span></label>
                                <div className="relative">
                                    <CreditCard className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                    <input
                                        type="text"
                                        placeholder="XXXX XXXX XXXX XXXX"
                                        value={formData.cardNumber}
                                        onChange={(e) => onChange("cardNumber", e.target.value)}
                                        required
                                        className="w-full bg-white border border-accent rounded-2xl py-4 pl-14 pr-6 focus:ring-1 focus:ring-primary/20 transition-all font-medium outline-none"
                                        suppressHydrationWarning
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase text-foreground/70 ml-1">Expiry Date <span className="text-primary">*</span></label>
                                    <input
                                        type="text"
                                        placeholder="MM/YY"
                                        value={formData.expiryDate}
                                        onChange={(e) => onChange("expiryDate", e.target.value)}
                                        required
                                        className="w-full bg-white border border-accent rounded-2xl py-4 px-6 focus:ring-1 focus:ring-primary/20 transition-all font-medium outline-none"
                                        suppressHydrationWarning
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase text-foreground/70 ml-1">CVV <span className="text-primary">*</span></label>
                                    <input
                                        type="text"
                                        placeholder="123"
                                        value={formData.cvv}
                                        onChange={(e) => onChange("cvv", e.target.value)}
                                        required
                                        className="w-full bg-white border border-accent rounded-2xl py-4 px-6 focus:ring-1 focus:ring-primary/20 transition-all font-medium outline-none"
                                        suppressHydrationWarning
                                    />
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-primary/5 rounded-3xl p-8 border border-primary/10 flex flex-col items-center justify-center text-center space-y-4">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
                                <Wallet className="w-8 h-8" />
                            </div>
                            <div>
                                <h4 className="font-black text-lg">Aura Wallet</h4>
                                <p className="text-muted-foreground text-sm font-medium">Your current balance is</p>
                            </div>
                            <div className="text-3xl font-black text-primary tracking-tight">
                                ${walletBalance !== null ? walletBalance.toLocaleString() : "..."}.00
                            </div>
                            <p className="text-[10px] uppercase font-black tracking-widest text-primary/60">
                                Instant checkout enabled
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CheckoutForm;
