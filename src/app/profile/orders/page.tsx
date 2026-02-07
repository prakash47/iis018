"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, DollarSign, CreditCard, MapPin, HelpCircle, FileText, RotateCcw } from "lucide-react";
import ProcessingButton from "@/components/shared/ProcessingButton";

export default function OrderDetailsPage() {
    const handleReorder = async () => {
        // Simulated Reorder Logic
        await new Promise(resolve => setTimeout(resolve, 2000));
    };

    const handleInvoice = async () => {
        // Simulated Invoice Download
        await new Promise(resolve => setTimeout(resolve, 1500));
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black mb-2 text-foreground tracking-tight serif">Order Details</h1>
                    <p className="text-xs text-muted-foreground font-medium">
                        Order #AB-987241 • Placed on October 24, 2023
                    </p>
                </div>
                <div className="flex gap-3">
                    <ProcessingButton
                        onClick={handleInvoice}
                        variant="outline"
                        className="px-6 py-3 rounded-lg flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider"
                    >
                        <FileText className="w-4 h-4" />
                        Invoice
                    </ProcessingButton>
                    <ProcessingButton
                        onClick={handleReorder}
                        variant="primary"
                        className="px-6 py-3 rounded-lg bg-[#00D084] hover:bg-[#00B875] border-none flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider"
                    >
                        <RotateCcw className="w-4 h-4" />
                        Reorder All
                    </ProcessingButton>
                </div>
            </div>

            {/* Status Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-[1.5rem] p-6 border border-accent/10 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-muted-foreground uppercase text-[9px] font-bold tracking-widest">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                        Status
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-xl font-bold">Completed</span>
                        <span className="bg-green-100/50 text-green-600 text-[9px] font-bold px-2 py-1 rounded uppercase">Verified</span>
                    </div>
                </div>
                <div className="bg-white rounded-[1.5rem] p-6 border border-accent/10 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-muted-foreground uppercase text-[9px] font-bold tracking-widest">
                        <DollarSign className="w-3.5 h-3.5" />
                        Total Amount
                    </div>
                    <span className="text-xl font-bold">$42.50</span>
                </div>
                <div className="bg-white rounded-[1.5rem] p-6 border border-accent/10 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-muted-foreground uppercase text-[9px] font-bold tracking-widest">
                        <CreditCard className="w-3.5 h-3.5" />
                        Payment Method
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-7 h-4 bg-neutral-800 rounded flex items-center justify-center">
                            <div className="w-3 h-1.5 bg-neutral-600 rounded-sm" />
                        </div>
                        <span className="text-lg font-bold italic">Visa ••• 4242</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Items List */}
                <div className="lg:col-span-2 bg-white rounded-[1.5rem] overflow-hidden border border-accent/10 shadow-sm">
                    <div className="p-6 border-b border-accent/5">
                        <h2 className="text-lg font-bold">Items Ordered</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-[#FAFAFA] text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                <tr>
                                    <th className="px-8 py-4">Product</th>
                                    <th className="px-8 py-4 text-center">QTY</th>
                                    <th className="px-8 py-4 text-right">Price</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-accent/10">
                                {[
                                    { name: "Signature Cappuccino", sub: "Extra shot, Oat milk", price: "$6.50", qty: 1, img: "/images/menu/latte.jpg" },
                                    { name: "Avocado Sourdough Toast", sub: "With poached egg and chili flakes", price: "$28.00", qty: 2, img: "/images/menu/avocado_toast.jpg" },
                                    { name: "Dark Chocolate Brownie", sub: "Gluten-free, sea salt", price: "$8.00", qty: 1, img: "/images/menu/brownie.jpg" }
                                ].map((item, idx) => (
                                    <tr key={idx} className="group hover:bg-accent/5 transition-colors">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-accent/20 flex-shrink-0">
                                                    <Image src={item.img} alt={item.name} width={64} height={64} className="object-cover w-full h-full" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-foreground mb-1">{item.name}</p>
                                                    <p className="text-xs text-muted-foreground">{item.sub}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-center font-bold text-muted-foreground">{item.qty}</td>
                                        <td className="px-8 py-6 text-right font-black text-foreground">{item.price}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* Summary Lines */}
                    <div className="p-6 bg-[#FAFAFA]/30 space-y-2 font-medium text-xs border-t border-accent/5">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span className="font-bold text-foreground">$42.50</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Delivery Fee</span>
                            <span className="text-green-500 font-bold tracking-widest text-[9px] uppercase">Free</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Tax</span>
                            <span className="font-bold text-foreground">$0.00</span>
                        </div>
                        <div className="pt-3 border-t border-accent/10 flex justify-between items-end">
                            <span className="text-lg font-bold">Total Paid</span>
                            <span className="text-2xl font-black text-[#00D084] tracking-tight">$42.50</span>
                        </div>
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-8">
                    <div className="bg-white rounded-[1.5rem] p-8 border border-accent/10 shadow-sm">
                        <div className="flex items-center gap-3 text-[#00D084] mb-5">
                            <MapPin className="w-4 h-4 fill-current" />
                            <h3 className="text-md font-bold text-foreground">Delivery Address</h3>
                        </div>
                        <div className="space-y-1 text-xs">
                            <p className="font-bold text-md mb-1">Jane Doe</p>
                            <p className="text-muted-foreground font-medium leading-relaxed">123 Coffee Lane, Suite 402<br />Brewtown, CA 90210</p>
                        </div>

                        <div className="h-px bg-accent/5 my-6" />

                        <div className="flex items-center gap-3 text-[#00D084] mb-3">
                            <HelpCircle className="w-4 h-4 fill-current" />
                            <h3 className="text-md font-bold text-foreground">Need Help?</h3>
                        </div>
                        <p className="text-[10px] text-muted-foreground leading-relaxed mb-5 font-medium">
                            Have questions regarding this order? Our concierge is here to help.
                        </p>
                        <button className="w-full py-3 bg-white border border-accent rounded-xl font-bold text-[11px] uppercase tracking-wider hover:border-primary hover:text-primary transition-all shadow-sm" suppressHydrationWarning>
                            Contact Support
                        </button>
                    </div>

                    {/* Mini Map */}
                    <div className="relative aspect-[4/3] rounded-[1.5rem] overflow-hidden border border-accent/10 shadow-sm min-h-[160px]">
                        <Image
                            src="/images/shared/experience.jpg"
                            alt="Map Location"
                            fill
                            className="object-cover opacity-60 grayscale"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white border-4 border-white shadow-xl animate-pulse">
                                <MapPin className="w-4 h-4" />
                            </div>
                        </div>
                        <div className="absolute inset-x-0 bottom-3 px-3">
                            <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-[9px] font-bold text-center shadow-lg">
                                Currently in Transit
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
