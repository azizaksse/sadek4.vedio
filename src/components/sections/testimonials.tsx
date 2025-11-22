"use client";


import { GlassCard } from "@/components/ui/glass-card";
import { testimonials } from "@/lib/data/testimonials";
import { Quote } from "lucide-react";

export function Testimonials() {
    return (
        <section className="py-24 px-6 relative z-20">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Client Love</h2>
                    <p className="text-neutral-400">Don&apos;t just take my word for it.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <GlassCard
                            key={index}
                            className="p-8"
                            hoverEffect
                        >
                            <Quote className="text-brand-primary mb-4 opacity-50" size={32} />
                            <p className="text-lg text-neutral-200 mb-6 italic">&ldquo;{testimonial.content}&rdquo;</p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-neutral-800 border border-white/10 overflow-hidden">
                                    {/* Placeholder for avatar */}
                                    <div className="w-full h-full bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                                    <p className="text-sm text-neutral-400">{testimonial.role}</p>
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
