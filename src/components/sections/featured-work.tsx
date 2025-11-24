"use client";


import { GlassCard } from "@/components/ui/glass-card";
import { projects } from "@/lib/data/projects";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function FeaturedWork() {
    return (
        <section className="py-24 px-6 relative z-20">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Work</h2>
                        <p className="text-neutral-400">Selected projects that drove results.</p>
                    </div>
                    <Link href="/work" className="text-brand-primary hover:text-white transition-colors flex items-center gap-2">
                        View All Projects <ArrowUpRight size={18} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <Link href={`/work/${project.slug}`} key={project.slug}>
                            <GlassCard
                                className="group cursor-pointer overflow-hidden h-full"
                                hoverEffect
                            >
                                {/* Media Container */}
                                <div className="aspect-[4/3] bg-neutral-800 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 to-transparent opacity-60 z-10 pointer-events-none" />

                                    {project.video ? (
                                        <video
                                            ref={(el) => {
                                                if (el) {
                                                    el.playbackRate = 1.25;
                                                }
                                            }}
                                            src={project.video}
                                            className="w-full h-full object-cover"
                                            muted
                                            loop
                                            playsInline
                                            autoPlay
                                        />
                                    ) : (
                                        <div className="absolute inset-0 bg-neutral-800 flex items-center justify-center text-neutral-600">
                                            {project.title} Image
                                        </div>
                                    )}

                                    {/* Overlay on Hover */}
                                    <div className="absolute inset-0 bg-brand-primary/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center pointer-events-none">
                                        <span className="text-white font-bold text-lg border border-white/20 px-6 py-2 rounded-full bg-white/10">
                                            View Case Study
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6 relative z-10">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-xs font-medium text-brand-secondary uppercase tracking-wider">
                                            {project.category}
                                        </span>
                                        <span className="text-xs text-neutral-400 bg-white/5 px-2 py-1 rounded">
                                            {project.metric}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-primary transition-colors">
                                        {project.title}
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="text-xs text-neutral-500">#{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </GlassCard>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
