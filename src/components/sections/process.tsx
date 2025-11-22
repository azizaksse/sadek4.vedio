"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";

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
    return (
        <section className="py-24 px-6 relative z-20 overflow-hidden">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">My Process</h2>
                    <p className="text-neutral-400">Streamlined workflow for consistent results.</p>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />

                    <div className="space-y-12">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                    }`}
                            >
                                <div className="flex-1 w-full">
                                    <GlassCard className="p-6 md:p-8 relative overflow-hidden group" hoverEffect>
                                        <div className="absolute top-0 right-0 p-4 opacity-10 font-bold text-6xl text-brand-primary group-hover:opacity-20 transition-opacity">
                                            {step.number}
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                                        <p className="text-neutral-400">{step.description}</p>
                                    </GlassCard>
                                </div>

                                {/* Center Dot */}
                                <div className="relative z-10 hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-neutral-900 border border-brand-primary/50 shadow-[0_0_20px_-5px_rgba(212,175,55,0.5)]">
                                    <div className="w-3 h-3 bg-brand-primary rounded-full" />
                                </div>

                                <div className="flex-1 hidden md:block" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
