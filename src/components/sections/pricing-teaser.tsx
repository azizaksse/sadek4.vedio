"use client";


import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";
import { Check } from "lucide-react";

const packages = [
    {
        name: "Starter",
        price: "From $500",
        description: "Perfect for short-form content and reels.",
        features: ["Up to 60s Video", "Basic Color Grading", "Simple Motion Graphics", "1 Revision Round"],
    },
    {
        name: "Pro",
        price: "From $1,200",
        description: "Ideal for YouTube videos and ads.",
        features: ["Up to 10min Video", "Advanced Color Grading", "Custom Motion Graphics", "Sound Design & Mixing", "2 Revision Rounds"],
        popular: true,
    },
    {
        name: "Premium",
        price: "Custom",
        description: "Full-service production for events and campaigns.",
        features: ["Unlimited Length", "Cinematic Grading", "VFX & 3D Elements", "Full Audio Mastering", "Unlimited Revisions"],
    },
];

export function PricingTeaser() {
    return (
        <section className="py-24 px-6 relative z-20">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Simple Pricing</h2>
                    <p className="text-neutral-400">Transparent packages for every need.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {packages.map((pkg, index) => (
                        <GlassCard
                            key={index}
                            className={`p-8 flex flex-col relative ${pkg.popular ? "border-brand-primary/50 shadow-[0_0_40px_-10px_rgba(212,175,55,0.2)]" : ""}`}
                            hoverEffect
                        >
                            {pkg.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-xl font-bold text-white mb-2">{pkg.name}</h3>
                            <div className="text-3xl font-bold text-white mb-2">{pkg.price}</div>
                            <p className="text-neutral-400 text-sm mb-6">{pkg.description}</p>

                            <div className="space-y-3 mb-8 flex-grow">
                                {pkg.features.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-3 text-sm text-neutral-300">
                                        <Check className="text-brand-primary shrink-0" size={16} />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <GlassButton
                                variant={pkg.popular ? "primary" : "outline"}
                                className="w-full"
                            >
                                Choose {pkg.name}
                            </GlassButton>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
