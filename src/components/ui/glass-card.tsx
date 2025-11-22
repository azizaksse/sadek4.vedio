"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";
import React from "react";

interface GlassCardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
    glowEffect?: boolean;
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
    ({ children, className, hoverEffect = true, glowEffect = false, ...props }, ref) => {
        return (
            <motion.div
                ref={ref}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                whileHover={
                    hoverEffect
                        ? {
                            y: -5,
                            boxShadow: "0 20px 40px -10px rgba(212, 175, 55, 0.15)", // Gold shadow
                            borderColor: "rgba(255, 255, 255, 0.3)",
                        }
                        : {}
                }
                className={cn(
                    "relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/40 backdrop-blur-2xl shadow-2xl transition-all duration-500 group",
                    "before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-b before:from-white/5 before:to-transparent before:opacity-50",
                    glowEffect && "shadow-[0_0_50px_-10px_rgba(212,175,55,0.2)] border-brand-primary/30",
                    className
                )}
                {...props}
            >
                {/* Liquid reflection effect */}
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.1),transparent_50%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Content */}
                <div className="relative z-10">{children}</div>

                {/* Subtle noise texture for realism */}
                <div className="absolute inset-0 -z-20 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
            </motion.div>
        );
    }
);

GlassCard.displayName = "GlassCard";
