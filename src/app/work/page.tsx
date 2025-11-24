"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { projects } from "@/lib/data/projects";
import Link from "next/link";

const categories = ["All", "Ads", "Reels", "YouTube", "Events", "Motion Graphics"];

export default function WorkPage() {
    const [activeCategory, setActiveCategory] = useState("All");

    // Adjust video playback speed on scroll
    useEffect(() => {
        const handleScroll = () => {
            const videos = document.querySelectorAll<HTMLVideoElement>("video");
            videos.forEach((video) => {
                video.playbackRate = 1.25;
            });
        };
        // Set initial speed
        handleScroll();
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter(
                (p) => p.category === activeCategory || p.tags.includes(activeCategory)
            );

    return (
        <div className="min-h-screen py-24 px-6">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Selected Work</h1>
                    <p className="text-neutral-400 max-w-2xl mx-auto">
                        A collection of commercial projects, social media content, and cinematic films.
                    </p>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${activeCategory === category
                                ? "bg-brand-primary text-white border-brand-primary shadow-[0_0_20px_-5px_rgba(122,92,255,0.5)]"
                                : "bg-white/5 text-neutral-400 border-white/10 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence>
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                key={project.slug}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                            >
                                <Link href={`/work/${project.slug}`}>
                                    <GlassCard className="h-full group cursor-pointer overflow-hidden" hoverEffect>
                                        {/* Media Container */}
                                        <div className="aspect-video bg-neutral-800 relative overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 to-transparent opacity-60 z-10 pointer-events-none" />
                                            {project.video ? (
                                                <video
                                                    src={project.video}
                                                    className="w-full h-full object-cover"
                                                    muted
                                                    loop
                                                    playsInline
                                                    autoPlay
                                                    ref={(el) => {
                                                        if (el) el.playbackRate = 1.25;
                                                    }}
                                                />
                                            ) : (
                                                <div className="absolute inset-0 bg-neutral-800 flex items-center justify-center text-neutral-600">
                                                    {project.title}
                                                </div>
                                            )}

                                            {/* Overlay */}
                                            <div className="absolute inset-0 bg-brand-primary/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center pointer-events-none">
                                                <span className="text-white font-bold text-lg border border-white/20 px-6 py-2 rounded-full bg-white/10">
                                                    View Project
                                                </span>
                                            </div>
                                        </div>

                                        <div className="p-6 relative z-10">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="text-xs font-medium text-brand-secondary uppercase tracking-wider">
                                                    {project.category}
                                                </span>
                                            </div>
                                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-primary transition-colors">
                                                {project.title}
                                            </h3>
                                            <p className="text-neutral-400 text-sm mb-4">{project.metric}</p>
                                            <div className="flex flex-wrap gap-2">
                                                {project.tags.map((tag) => (
                                                    <span key={tag} className="text-xs text-neutral-500 bg-white/5 px-2 py-1 rounded">
                                                        #{tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </GlassCard >
                                </Link >
                            </motion.div >
                        ))
                        }
                    </AnimatePresence >
                </motion.div >
            </div >
        </div >
    );
}
