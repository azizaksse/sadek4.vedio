"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";
import { Check, HelpCircle } from "lucide-react";

const packages = [
    {
        name: "Starter",
        price: "$500",
        period: "/ project",
        description: "Perfect for short-form content, reels, and TikToks.",
        features: [
            "Up to 60s Video",
            "Basic Color Grading",
            "Simple Motion Graphics",
            "Sound Design & Mixing",
            "1 Revision Round",
            "3-Day Turnaround"
        ],
    },
    {
        name: "Pro",
        price: "$1,200",
        period: "/ project",
        description: "Ideal for YouTube videos, ads, and corporate promos.",
        features: [
            "Up to 10min Video",
            "Advanced Color Grading",
            "Custom Motion Graphics",
            "Advanced Sound Design",
            "Thumbnail Design",
            "2 Revision Rounds",
            "5-Day Turnaround"
        ],
        popular: true,
    },
    {
        name: "Premium",
        price: "Custom",
        period: "",
        description: "Full-service production for events, documentaries, and campaigns.",
        features: [
            "Unlimited Length",
            "Cinematic Grading",
            "VFX & 3D Elements",
            "Full Audio Mastering",
            "Source Files Included",
            "Unlimited Revisions",
            "Priority Support"
        ],
    },
];

const faqs = [
    {
        question: "What is your turnaround time?",
        answer: "For most projects, I deliver the first draft within 3-5 business days. Rush delivery is available for an additional fee."
    },
    {
        question: "Do you offer revisions?",
        answer: "Yes! All packages include revision rounds to ensure you're 100% happy with the final result."
    },
    {
        question: "How do I send you the footage?",
        answer: "I use Google Drive, Dropbox, or WeTransfer. Once we start, I'll send you a dedicated upload link."
    },
    {
        question: "Do you do custom packages?",
        answer: "Absolutely. If your project doesn't fit into these boxes, let's chat and build a custom quote."
    },
];

export default function PricingPage() {
    return (
        <div className="min-h-screen py-24 px-6">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Invest in Quality</h1>
                    <p className="text-neutral-400 max-w-2xl mx-auto">
                        Transparent pricing. No hidden fees. Just high-impact video editing.
                    </p>
                </div>

                {/* Packages */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    {packages.map((pkg, index) => (
                        <GlassCard
                            key={index}
                            className={`p-8 flex flex-col relative ${pkg.popular ? "border-brand-primary/50 shadow-[0_0_40px_-10px_rgba(122,92,255,0.2)] bg-neutral-900/80" : ""}`}
                            hoverEffect
                        >
                            {pkg.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-xl font-bold text-white mb-2">{pkg.name}</h3>
                            <div className="flex items-baseline gap-1 mb-2">
                                <span className="text-4xl font-bold text-white">{pkg.price}</span>
                                <span className="text-sm text-neutral-400">{pkg.period}</span>
                            </div>
                            <p className="text-neutral-400 text-sm mb-8">{pkg.description}</p>

                            <div className="space-y-4 mb-8 flex-grow">
                                {pkg.features.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-3 text-sm text-neutral-300">
                                        <Check className="text-brand-primary shrink-0" size={18} />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <GlassButton
                                variant={pkg.popular ? "primary" : "outline"}
                                className="w-full"
                            >
                                Get Started
                            </GlassButton>
                        </GlassCard>
                    ))}
                </div>

                {/* FAQ */}
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
                    <div className="space-y-6">
                        {faqs.map((faq, index) => (
                            <GlassCard key={index} className="p-6">
                                <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
                                    <HelpCircle size={18} className="text-brand-secondary" />
                                    {faq.question}
                                </h3>
                                <p className="text-neutral-400 pl-7">{faq.answer}</p>
                            </GlassCard>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
