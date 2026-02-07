"use client";

import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProcessingButtonProps {
    onClick: () => Promise<void> | void;
    children: React.ReactNode;
    className?: string;
    variant?: "primary" | "secondary" | "outline" | "danger" | "ghost";
}

const ProcessingButton: React.FC<ProcessingButtonProps> = ({
    onClick,
    children,
    className,
    variant = "primary",
}) => {
    const [isProcessing, setIsProcessing] = useState(false);

    const handleClick = async (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsProcessing(true);
        try {
            await onClick();
            // Simulate processing time if not a promise
            if (!(onClick instanceof Promise)) {
                await new Promise((resolve) => setTimeout(resolve, 1500));
            }
        } finally {
            setIsProcessing(false);
        }
    };

    const variants = {
        primary: "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20",
        secondary: "bg-secondary text-white hover:bg-secondary/90",
        outline: "border-2 border-accent text-foreground hover:border-primary hover:text-primary",
        danger: "bg-red-50 text-red-600 hover:bg-red-100",
        ghost: "text-primary hover:text-primary/80 px-0",
    };

    return (
        <button
            onClick={handleClick}
            disabled={isProcessing}
            className={cn(
                "relative flex items-center justify-center gap-2 font-bold transition-all disabled:opacity-70 disabled:cursor-not-allowed",
                variants[variant],
                className
            )}
            suppressHydrationWarning
        >
            {isProcessing ? (
                <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing...</span>
                </>
            ) : (
                children
            )}
        </button>
    );
};

export default ProcessingButton;
