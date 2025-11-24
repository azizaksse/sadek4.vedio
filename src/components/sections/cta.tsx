"use client";


import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export function CTA() {
    return (
        <section className="py-24 px-6 relative z-20">
            <div className="container mx-auto max-w-5xl">

                <GlassCard className="p-12 md:p-20 text-center relative overflow-hidden backdrop-blur-3xl border-white/20" glowEffect>
                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-6xl font-bold mb-6">
                            Ready to level up <br />
                            your content?
                        </h2>
                        <p className="text-xl text-neutral-300 mb-10 max-w-2xl mx-auto">
                            Let&apos;s create something that stops the scroll and converts viewers into customers.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/contact" className="w-full sm:w-auto">
                                <GlassButton size="lg" className="w-full">
                                    <Sparkles className="mr-2 w-5 h-5" />
                                    Let&apos;s Work Together
                                </GlassButton>
                            </Link>
                            <a
                                href="https://wa.me/YOUR_PHONE_NUMBER"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto"
                            >
                                <GlassButton
                                    variant="outline"
                                    size="lg"
                                    className="w-full border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10 hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:border-[#25D366]"
                                >
                                    <FaWhatsapp className="mr-2 text-xl" />
                                    WhatsApp Chat
                                </GlassButton>
                            </a>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </section>
    );
}
