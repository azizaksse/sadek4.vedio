"use client";


import { LogoCloud } from "@/components/ui/logo-cloud";

const logos = [
    {
        src: "https://svgl.app/library/nvidia-wordmark-light.svg",
        alt: "Nvidia Logo",
    },
    {
        src: "https://svgl.app/library/supabase_wordmark_light.svg",
        alt: "Supabase Logo",
    },
    {
        src: "https://svgl.app/library/openai_wordmark_light.svg",
        alt: "OpenAI Logo",
    },
    {
        src: "https://svgl.app/library/turso-wordmark-light.svg",
        alt: "Turso Logo",
    },
    {
        src: "https://svgl.app/library/vercel_wordmark.svg",
        alt: "Vercel Logo",
    },
    {
        src: "https://svgl.app/library/github_wordmark_light.svg",
        alt: "GitHub Logo",
    },
    {
        src: "https://svgl.app/library/claude-ai-wordmark-icon_light.svg",
        alt: "Claude AI Logo",
    },
    {
        src: "https://svgl.app/library/clerk-wordmark-light.svg",
        alt: "Clerk Logo",
    },
];

export function TrustedBy() {
    return (
        <section className="py-20 px-6 relative z-20">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-10">
                    <h2 className="text-xl md:text-2xl font-medium text-white tracking-tight">
                        <span className="text-neutral-400">Trusted by experts.</span>
                        <br />
                        <span className="font-semibold text-brand-primary">Used by the leaders.</span>
                    </h2>
                </div>

                <div className="mx-auto my-5 h-px max-w-sm bg-gradient-to-r from-transparent via-brand-primary/30 to-transparent" />

                <LogoCloud logos={logos} />

                <div className="mt-5 h-px bg-gradient-to-r from-transparent via-brand-primary/30 to-transparent" />
            </div>
        </section>
    );
}
