"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/utils";

const steps = [
    {
        number: "01",
        title: "Brief & Goal",
        description: "We define the target audience, platform, and key message.",
    },
    {
        number: "02",
        title: "Story Cut",
        description: "I craft the narrative arc to ensure maximum retention.",
    },
    {
        number: "03",
        title: "Sound Design",
        description: "Adding SFX, music, and mixing for an immersive experience.",
    },
    {
        number: "04",
        title: "Color & Polish",
        description: "Professional grading and motion graphics for that premium look.",
    },
    {
        number: "05",
        title: "Final Delivery",
        description: "Optimized formats for all platforms, ready to upload.",
    },
];

export function Process() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"],
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <section ref={containerRef} className="py-24 px-6 relative z-20 overflow-hidden">
            <div className="container mx-auto">
                <div className="text-center mb-24">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">My Process</h2>
                    <p className="text-neutral-400">Streamlined workflow for consistent results.</p>
                </div>

                <div className="relative max-w-5xl mx-auto">
                    {/* Vertical Line Container */}
                    <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block">
                        {/* Filling Line */}
                        <motion.div
                            style={{ scaleY, transformOrigin: "top" }}
                            className="absolute top-0 left-0 right-0 bg-gradient-to-b from-brand-primary via-brand-secondary to-brand-primary w-full h-full shadow-[0_0_20px_rgba(0,229,255,0.5)]"
                        />

                        {/* Flying Paper Plane */}
                        <motion.div
                            style={{ top: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
                            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center"
                        >
                            <div className="relative w-full h-full animate-pulse flex items-center justify-center">
                                {/* Glow Effect */}
                                <div className="absolute inset-0 bg-brand-primary/30 blur-xl rounded-full" />
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    className="w-8 h-8 text-brand-primary rotate-180 drop-shadow-[0_0_10px_rgba(0,229,255,0.8)]"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M12 2L2 22L12 18L22 22L12 2Z"
                                        fill="currentColor"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                        </motion.div>
                    </div>

                    <div className="space-y-24 relative z-10">
                        {steps.map((step, index) => (
                            <StepCard key={index} step={step} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            className={cn(
                "flex flex-col md:flex-row gap-12 items-center",
                index % 2 === 0 ? "md:flex-row-reverse" : ""
            )}
        >
            <div className="flex-1 w-full">
                <GlassCard className="p-8 md:p-10 relative overflow-hidden group border-white/5 hover:border-brand-primary/30 transition-colors duration-500" hoverEffect>
                    <div className="absolute -right-4 -top-4 w-24 h-24 bg-brand-primary/10 rounded-full blur-2xl group-hover:bg-brand-primary/20 transition-all duration-500" />

                    <div className="relative z-10">
                        <div className="text-sm font-bold text-brand-primary mb-2 uppercase tracking-widest">Step {step.number}</div>
                        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-brand-primary transition-colors duration-300">{step.title}</h3>
                        <p className="text-neutral-400 leading-relaxed group-hover:text-neutral-300 transition-colors duration-300">{step.description}</p>
                    </div>
                </GlassCard>
            </div>

            {/* Center Dot */}
            <div className="relative z-10 hidden md:flex items-center justify-center w-4 h-4">
                <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ margin: "-50% 0px -50% 0px" }}
                    className="w-4 h-4 rounded-full bg-brand-primary shadow-[0_0_15px_rgba(0,229,255,0.8)]"
                />
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 2, opacity: 0.3 }}
                    viewport={{ margin: "-50% 0px -50% 0px" }}
                    className="absolute inset-0 bg-brand-primary rounded-full"
                />
            </div>

            <div className="flex-1 hidden md:block" />
        </motion.div>
    );
}
