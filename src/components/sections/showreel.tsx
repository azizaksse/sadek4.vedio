"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

export function Showreel() {
    return (
        <section className="py-20 px-6 relative z-20">
            <div className="container mx-auto">
                <GlassCard className="aspect-video w-full max-w-5xl mx-auto flex items-center justify-center group cursor-pointer overflow-hidden relative">
                    {/* Placeholder Background */}
                    <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 opacity-50" />
                        <p className="text-neutral-600 font-medium">Showreel Placeholder (YouTube/Vimeo)</p>
                    </div>

                    {/* Play Button */}
                    <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative z-10 w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-[0_0_40px_-10px_rgba(212,175,55,0.3)] group-hover:bg-brand-primary group-hover:border-brand-primary transition-colors duration-300"
                    >
                        <Play className="w-8 h-8 text-white fill-white ml-1" />
                    </motion.div>

                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 bg-brand-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl" />
                </GlassCard>
            </div>
        </section>
    );
}
