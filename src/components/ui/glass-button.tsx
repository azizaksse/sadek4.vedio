"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";
import React from "react";

interface GlassButtonProps extends HTMLMotionProps<"button"> {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    children: React.ReactNode;
    className?: string;
}

export const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
    ({ variant = "primary", size = "md", children, className, ...props }, ref) => {
        const variants = {
            primary: "bg-brand-primary/90 text-white hover:bg-brand-primary shadow-[0_0_20px_-5px_rgba(122,92,255,0.5)] border-transparent",
            secondary: "bg-brand-secondary/90 text-neutral-900 hover:bg-brand-secondary shadow-[0_0_20px_-5px_rgba(0,229,255,0.5)] border-transparent",
            outline: "bg-transparent border-white/20 text-white hover:bg-white/10 hover:border-white/40",
            ghost: "bg-transparent border-transparent text-white hover:bg-white/5",
        };

        const sizes = {
            sm: "px-4 py-2 text-sm",
            md: "px-6 py-3 text-base",
            lg: "px-8 py-4 text-lg",
        };

        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                    "relative inline-flex items-center justify-center rounded-full border font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:ring-offset-2 focus:ring-offset-neutral-900",
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            >
                {children}
            </motion.button>
        );
    }
);

GlassButton.displayName = "GlassButton";
