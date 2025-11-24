"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { GlassButton } from "@/components/ui/glass-button";
import { TextReveal } from "@/components/ui/text-reveal";
import { ShaderAnimation } from "@/components/ui/shader-animation";
import { useRef } from "react";
import Link from "next/link";
import { scrollToSection } from "@/lib/utils/scroll-utils";

export function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    const handleShowreelClick = () => {
        scrollToSection("showreel");
    };

    return (
        <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background Elements */}
            <ShaderAnimation />

            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,#05060A_90%)]" />
            </div>

            {/* Content */}
            <motion.div
                style={{ y, opacity }}
                className="relative z-10 container mx-auto px-6 text-center"
            >
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <TextReveal
                        text="Crafting Visual Stories That Defy Gravity"
                        className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 leading-tight justify-center"
                    />
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-lg md:text-xl text-neutral-400 mb-10 max-w-2xl mx-auto"
                >
                    Editing • Color Grading • Motion Graphics • Ads • Reels
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <GlassButton
                        size="lg"
                        className="w-full sm:w-auto"
                        onClick={handleShowreelClick}
                    >
                        Watch Showreel
                    </GlassButton>
                    <Link href="/work" className="w-full sm:w-auto">
                        <GlassButton variant="outline" size="lg" className="w-full">
                            See My Work
                        </GlassButton>
                    </Link>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs text-neutral-500 uppercase tracking-widest">Scroll</span>
                <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-px h-12 bg-gradient-to-b from-brand-primary to-transparent"
                />
            </motion.div>
        </section >
    );
}
