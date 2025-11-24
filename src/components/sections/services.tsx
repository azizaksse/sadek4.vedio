"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import Image from "next/image";
import Link from "next/link";
import { TextReveal } from "@/components/ui/text-reveal";

const services = [
    {
        title: "Video Editing",
        description: "Cinematic storytelling that keeps viewers hooked from start to finish.",
    },
    {
        title: "Color Grading",
        description: "Professional color correction and grading to set the perfect mood.",
    },
    {
        title: "Motion Graphics",
        description: "Dynamic text and visual effects to elevate your production value.",
    },
    {
        title: "Short-form Reels",
        description: "High-retention edits for TikTok, Instagram Reels, and Shorts.",
    },
    {
        title: "YouTube Long-form",
        description: "Engaging pacing and retention-focused editing for growth.",
    },
    {
        title: "Event Films",
        description: "Capturing the essence of weddings and corporate events.",
    },
];

export function Services() {
    return (
        <section className="py-24 px-6 relative" id="services">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <TextReveal
                        text="Services"
                        className="text-3xl md:text-5xl font-bold mb-4 justify-center"
                    />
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
                        <Link href="/contact" key={index}>
                            <GlassCard
                                className="overflow-hidden cursor-pointer group h-full"
                                glowEffect
                                hoverEffect
                            >
                                {/* Content */}
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-primary transition-colors duration-300">
                                        {service.title}
                                    </h3>
                                    <p className="text-neutral-400 text-sm leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
                            </GlassCard>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
