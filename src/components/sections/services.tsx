"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { Film, MonitorPlay, Wand2, Smartphone, Youtube, Camera } from "lucide-react";

const services = [
    {
        icon: Film,
        title: "Video Editing",
        description: "Cinematic storytelling that keeps viewers hooked from start to finish.",
    },
    {
        icon: Wand2,
        title: "Color Grading",
        description: "Professional color correction and grading to set the perfect mood.",
    },
    {
        icon: MonitorPlay,
        title: "Motion Graphics",
        description: "Dynamic text and visual effects to elevate your production value.",
    },
    {
        icon: Smartphone,
        title: "Short-form Reels",
        description: "High-retention edits for TikTok, Instagram Reels, and Shorts.",
    },
    {
        icon: Youtube,
        title: "YouTube Long-form",
        description: "Engaging pacing and retention-focused editing for growth.",
    },
    {
        icon: Camera,
        title: "Event Films",
        description: "Capturing the essence of weddings and corporate events.",
    },
];

export function Services() {
    return (
        <section className="py-24 px-6 relative">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4"
                    >
                        Services
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-neutral-400 max-w-xl mx-auto"
                    >
                        Everything you need to create world-class video content.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <GlassCard
                            key={index}
                            className="p-8 flex flex-col items-start gap-4 group"
                            glowEffect
                        >
                            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
                                <service.icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-white">{service.title}</h3>
                            <p className="text-neutral-400 text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
