"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import OrderSummary from "@/components/checkout/OrderSummary";
import { motion, AnimatePresence } from "framer-motion";

export default function CheckoutPage() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        address: "",
        cardNumber: "",
        expiryDate: "",
        cvv: "",
        deliveryType: "delivery" as "delivery" | "pickup",
        paymentType: "card" as "card" | "wallet"
    });

    const [showError, setShowError] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleFormChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (showError) setShowError(false);
    };

    const handlePlaceOrder = async () => {
        // Validation logic
        const { firstName, email, address, cardNumber, expiryDate, cvv, paymentType } = formData;

        const isPersonalInfoValid = firstName.trim() !== "" && email.trim() !== "" && address.trim() !== "";
        const isPaymentValid = paymentType === "card"
            ? (cardNumber.trim() !== "" && expiryDate.trim() !== "" && cvv.trim() !== "")
            : true; // Wallet always valid for now as per requirement (balance is random)

        if (!isPersonalInfoValid || !isPaymentValid) {
            setShowError(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        setIsProcessing(true);
        // Simulate Order Placement
        await new Promise(resolve => setTimeout(resolve, 3000));
        setIsProcessing(false);
        // Redirect or show success
        alert("Order placed successfully!");
    };

    return (
        <div className="bg-[#F9F9F7] min-h-screen pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto">
                <AnimatePresence>
                    {showError && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-2xl mb-8 font-bold text-sm text-center shadow-sm"
                        >
                            First enter your details: Personal Information and Payment Details
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Breadcrumbs */}
                <nav className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-12">
                    <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                    <ChevronRight className="w-3 h-3" />
                    <Link href="/menu" className="hover:text-primary transition-colors">Order Online</Link>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-foreground">Checkout</span>
                </nav>

                {/* Page Title */}
                <motion.h1
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-4xl md:text-5xl font-black mb-16 tracking-tight text-foreground serif"
                >
                    Complete Your Order
                </motion.h1>

                {/* Main Content: Two Columns */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <CheckoutForm
                            formData={formData}
                            onChange={handleFormChange}
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <OrderSummary
                            onPlaceOrder={handlePlaceOrder}
                            isProcessing={isProcessing}
                        />
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
