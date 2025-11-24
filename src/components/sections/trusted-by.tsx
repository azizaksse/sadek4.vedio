"use client";

import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { Youtube, Instagram, Facebook, Twitter, Linkedin, Twitch } from "lucide-react";
import { SiTiktok, SiVimeo } from "react-icons/si";

const socialIcons = [
    { Icon: Youtube, name: "YouTube" },
    { Icon: Instagram, name: "Instagram" },
    { Icon: SiTiktok, name: "TikTok" },
    { Icon: Facebook, name: "Facebook" },
    { Icon: Twitter, name: "Twitter" },
    { Icon: Linkedin, name: "LinkedIn" },
    { Icon: Twitch, name: "Twitch" },
    { Icon: SiVimeo, name: "Vimeo" },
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

                <div className="overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black,transparent)]">
                    <InfiniteSlider gap={42} reverse duration={25} durationOnHover={50}>
                        {socialIcons.map(({ Icon, name }) => (
                            <div
                                key={name}
                                className="flex items-center gap-3 pointer-events-none select-none opacity-70 hover:opacity-100 transition-opacity"
                            >
                                <Icon className="h-8 w-8 md:h-10 md:w-10 text-white" />
                                <span className="text-white font-medium text-lg md:text-xl whitespace-nowrap">
                                    {name}
                                </span>
                            </div>
                        ))}
                    </InfiniteSlider>
                </div>

                <div className="mt-5 h-px bg-gradient-to-r from-transparent via-brand-primary/30 to-transparent" />
            </div>
        </section>
    );
}
