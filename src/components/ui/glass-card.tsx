"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps, useMotionValue, useSpring, useTransform } from "framer-motion";
import React from "react";

interface GlassCardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
    glowEffect?: boolean;
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
    ({ children, className, hoverEffect = true, glowEffect = false, ...props }, ref) => {
        const mouseX = useMotionValue(0);
        const mouseY = useMotionValue(0);

        const handleMouseMove = ({ clientX, clientY, currentTarget }: React.MouseEvent) => {
            const { left, top, width, height } = currentTarget.getBoundingClientRect();
            mouseX.set(clientX - left);
            mouseY.set(clientY - top);
        };

        const rotateX = useTransform(mouseY, [0, 400], [5, -5]);
        const rotateY = useTransform(mouseX, [0, 400], [-5, 5]);

        const springConfig = { stiffness: 300, damping: 20 };
        const springRotateX = useSpring(rotateX, springConfig);
        const springRotateY = useSpring(rotateY, springConfig);

        const glowX = useTransform(mouseX, [0, 400], [0, 100]);
        const glowY = useTransform(mouseY, [0, 400], [0, 100]);
        const glowOpacity = useTransform(mouseX, [0, 400], [0, 0.3]);

        return (
            <motion.div
                ref={ref}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                onMouseMove={handleMouseMove}
                onMouseLeave={() => {
                    mouseX.set(0);
                    mouseY.set(0);
                }}
                style={{
                    rotateX: hoverEffect ? springRotateX : 0,
                    rotateY: hoverEffect ? springRotateY : 0,
                    transformStyle: "preserve-3d",
                }}
                className={cn(
                    "relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/40 backdrop-blur-2xl shadow-2xl transition-all duration-500 group perspective-1000",
                    "before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-b before:from-white/5 before:to-transparent before:opacity-50",
                    glowEffect && "shadow-[0_0_50px_-10px_rgba(0,229,255,0.2)] border-brand-primary/30",
                    className
                )}
                {...props}
            >
                {/* Glow effect that follows the mouse */}
                {hoverEffect && (
                    <motion.div
                        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 z-0"
                        style={{
                            opacity: glowOpacity,
                            background: `radial-gradient(600px at ${glowX}% ${glowY}%, rgba(0, 229, 255, 0.15), transparent 40%)`,
                        }}
                    />
                )}

                {/* Liquid reflection effect */}
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.1),transparent_50%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Content */}
                <div className="relative z-10" style={{ transform: "translateZ(20px)" }}>{children}</div>

                {/* Subtle noise texture for realism */}
                <div className="absolute inset-0 -z-20 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
            </motion.div>
        );
    }
);

GlassCard.displayName = "GlassCard";
