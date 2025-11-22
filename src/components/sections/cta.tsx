"use client";


import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";

export function CTA() {
    return (
        <section className="py-24 px-6 relative z-20">
            <div className="container mx-auto max-w-5xl">
                <GlassCard className="p-12 md:p-20 text-center relative overflow-hidden bg-white/5 backdrop-blur-3xl border-white/20" glowEffect>
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/10 to-brand-secondary/10 opacity-50" />

                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-6xl font-bold mb-6">
                            Ready to level up <br />
                            your content?
                        </h2>
                        <p className="text-xl text-neutral-300 mb-10 max-w-2xl mx-auto">
                            Let&apos;s create something that stops the scroll and converts viewers into customers.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <GlassButton size="lg">
                                Let&apos;s Work Together
                            </GlassButton>
                            <GlassButton variant="outline" size="lg">
                                WhatsApp Chat
                            </GlassButton>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </section>
    );
}
