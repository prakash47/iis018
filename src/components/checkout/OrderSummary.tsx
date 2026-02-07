"use client";

import React from "react";
import Image from "next/image";
import { Lock, Loader2, Plus, Minus } from "lucide-react";

import { useCart } from "@/lib/CartContext";

interface OrderSummaryProps {
    onPlaceOrder: () => void;
    isProcessing: boolean;
}

const OrderSummary = ({ onPlaceOrder, isProcessing }: OrderSummaryProps) => {
    const { cart, subtotal, updateQuantity } = useCart();

    const deliveryFee = subtotal > 0 ? 2.00 : 0;
    const tax = subtotal * 0.08;
    const total = subtotal + deliveryFee + tax;

    return (
        <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-accent/20 sticky top-32">
            <h2 className="text-xl font-black mb-8">Order Summary</h2>

            <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                {cart.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-muted-foreground text-sm">Your cart is empty</p>
                    </div>
                ) : (
                    cart.map((item) => (
                        <div key={item.id} className="flex gap-4 items-center">
                            <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-accent/20 shrink-0">
                                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="64px" />
                            </div>
                            <div className="flex-grow min-w-0">
                                <h4 className="font-bold text-sm line-clamp-1">{item.name}</h4>
                                <div className="flex items-center gap-3 mt-1">
                                    <div className="flex items-center bg-accent/30 rounded-lg p-0.5">
                                        <button
                                            onClick={() => updateQuantity(item.id, -1)}
                                            className="w-6 h-6 flex items-center justify-center hover:bg-white rounded-md transition-colors text-muted-foreground hover:text-primary"
                                        >
                                            <Minus className="w-3 h-3" />
                                        </button>
                                        <span className="w-6 text-center text-xs font-black">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, 1)}
                                            className="w-6 h-6 flex items-center justify-center hover:bg-white rounded-md transition-colors text-muted-foreground hover:text-primary"
                                        >
                                            <Plus className="w-3 h-3" />
                                        </button>
                                    </div>
                                    <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tighter">Qty</span>
                                </div>
                            </div>
                            <div className="font-bold text-sm whitespace-nowrap">${(parseFloat(item.price.replace("$", "")) * item.quantity).toFixed(2)}</div>
                        </div>
                    ))
                )}
            </div>

            <div className="space-y-3 py-6 border-t border-accent/30 text-sm font-medium">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-bold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery Fee</span>
                    <span className="font-bold">${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax (8%)</span>
                    <span className="font-bold">${tax.toFixed(2)}</span>
                </div>
            </div>

            <div className="flex justify-between items-baseline pt-4 mb-8">
                <span className="text-xl font-black italic">Total</span>
                <span className="text-2xl font-black">${total.toFixed(2)}</span>
            </div>

            <button
                onClick={onPlaceOrder}
                disabled={cart.length === 0 || isProcessing}
                className="w-full py-4 bg-[#0A261E] text-white font-black rounded-2xl hover:opacity-90 transition-opacity mb-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
                {isProcessing ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Processing...
                    </>
                ) : (
                    "Place Order"
                )}
            </button>

            <p className="text-[10px] text-center text-muted-foreground font-bold tracking-widest uppercase flex items-center justify-center gap-2">
                <Lock className="w-3 h-3" />
                Secure Encrypted Payment
            </p>
        </div>
    );
};

export default OrderSummary;
