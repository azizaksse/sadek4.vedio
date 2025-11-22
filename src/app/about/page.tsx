"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";

import { WorkspaceWelcome, type ActionItem } from "@/components/ui/welcome";
import { Scissors, Video, Signal } from "lucide-react";

export default function AboutPage() {
    const actions: ActionItem[] = [
        {
            icon: <Scissors className="h-4 w-4 text-brand-primary" />,
            label: "Create Project",
            onClick: () => console.log("Create Project clicked!"),
        },
        {
            icon: <Video className="h-4 w-4 text-brand-secondary" />,
            label: "Record Video",
            onClick: () => console.log("Record Video clicked!"),
        },
        {
            icon: <Signal className="h-4 w-4 text-accent-pink" />,
            label: "Go Live",
            isBeta: true,
            onClick: () => console.log("Go Live clicked!"),
        },
    ];

    return (
        <div className="min-h-screen py-24 px-6">
            <div className="container mx-auto max-w-5xl">
                {/* Hero */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Behind the <span className="text-brand-primary">Timeline</span>
                        </h1>
                        <p className="text-lg text-neutral-300 mb-6 leading-relaxed">
                            Hi, I&apos;m Sadek. I&apos;m a professional video editor and motion designer obsessed with storytelling.
                            I don&apos;t just cut footage; I craft experiences that evoke emotion and drive action.
                        </p>
                        <p className="text-neutral-400 mb-8 leading-relaxed">
                            With over 5 years of experience working with brands, creators, and agencies, I&apos;ve honed a style that blends cinematic aesthetics with high-retention pacing.
                            Whether it&apos;s a 15-second ad or a 20-minute documentary, my goal is always the same: keep the viewer watching.
                        </p>
                        <GlassButton>Let&apos;s Talk</GlassButton>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="relative flex justify-center"
                    >
                        <WorkspaceWelcome
                            userName="Visitor"
                            actions={actions}
                            videoThumbnail="https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=2000&auto=format&fit=crop"
                            videoTitle="Welcome to My World"
                            videoDescription="A glimpse into my creative process."
                            onPlayVideo={() => console.log("Play video")}
                            className="bg-neutral-900/50 backdrop-blur-xl border border-white/10 shadow-2xl"
                        />
                        {/* Decorative elements */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-primary/20 rounded-full blur-3xl -z-10" />
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-secondary/20 rounded-full blur-3xl -z-10" />
                    </motion.div>
                </div>

                {/* Skills */}
                <div className="mb-24">
                    <h2 className="text-3xl font-bold mb-8 text-center">My Toolkit</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {["Premiere Pro", "After Effects", "DaVinci Resolve", "Photoshop", "Illustrator", "Audition", "Blender", "Figma"].map((skill, index) => (
                            <GlassCard key={index} className="p-4 text-center hover:bg-white/5 transition-colors">
                                <span className="font-medium text-neutral-300">{skill}</span>
                            </GlassCard>
                        ))}
                    </div>
                </div>

                {/* Journey/Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <GlassCard className="p-8 text-center" glowEffect>
                        <div className="text-4xl font-bold text-white mb-2">5+</div>
                        <div className="text-neutral-400">Years Experience</div>
                    </GlassCard>
                    <GlassCard className="p-8 text-center" glowEffect>
                        <div className="text-4xl font-bold text-brand-primary mb-2">200+</div>
                        <div className="text-neutral-400">Projects Delivered</div>
                    </GlassCard>
                    <GlassCard className="p-8 text-center" glowEffect>
                        <div className="text-4xl font-bold text-brand-secondary mb-2">10M+</div>
                        <div className="text-neutral-400">Views Generated</div>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
}
