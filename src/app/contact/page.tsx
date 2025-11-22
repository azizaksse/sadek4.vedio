"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";
import { Mail, Phone, MapPin, Instagram, Youtube, Linkedin } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="min-h-screen py-24 px-6">
            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Info */}
                    <div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">Let&apos;s Create Something Awesome</h1>
                        <p className="text-lg text-neutral-300 mb-12">
                            Ready to take your content to the next level? Fill out the form or reach out directly.
                            I usually respond within 24 hours.
                        </p>

                        <div className="space-y-8 mb-12">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                    <Mail className="text-brand-primary" />
                                </div>
                                <div>
                                    <div className="text-sm text-neutral-400">Email</div>
                                    <div className="text-lg font-medium text-white">hello@sadek4vedio.com</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                    <Phone className="text-brand-secondary" />
                                </div>
                                <div>
                                    <div className="text-sm text-neutral-400">Phone / WhatsApp</div>
                                    <div className="text-lg font-medium text-white">+1 (555) 123-4567</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                    <MapPin className="text-accent-pink" />
                                </div>
                                <div>
                                    <div className="text-sm text-neutral-400">Location</div>
                                    <div className="text-lg font-medium text-white">Remote / Worldwide</div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-white font-semibold mb-4">Connect on Social</h3>
                            <div className="flex gap-4">
                                <a
                                    href="https://www.instagram.com/sadek4ve?igsh=aGh2bjRtdWtoN2pt"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <GlassButton variant="ghost" size="sm" className="w-12 h-12 p-0 rounded-full border border-white/10">
                                        <Instagram size={20} />
                                    </GlassButton>
                                </a>
                                <a
                                    href="https://www.tiktok.com/@sadek4ve"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <GlassButton variant="ghost" size="sm" className="w-12 h-12 p-0 rounded-full border border-white/10">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M9 18V5l12-2v13" />
                                            <circle cx="6" cy="18" r="3" />
                                            <circle cx="18" cy="16" r="3" />
                                        </svg>
                                    </GlassButton>
                                </a>
                                <GlassButton variant="ghost" size="sm" className="w-12 h-12 p-0 rounded-full border border-white/10">
                                    <Youtube size={20} />
                                </GlassButton>
                                <GlassButton variant="ghost" size="sm" className="w-12 h-12 p-0 rounded-full border border-white/10">
                                    <Linkedin size={20} />
                                </GlassButton>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <GlassCard className="p-8 md:p-10">
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-neutral-300">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-neutral-300">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="service" className="text-sm font-medium text-neutral-300">Service Interested In</label>
                                <select
                                    id="service"
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all [&>option]:bg-neutral-900"
                                >
                                    <option value="">Select a service...</option>
                                    <option value="editing">Video Editing</option>
                                    <option value="motion">Motion Graphics</option>
                                    <option value="color">Color Grading</option>
                                    <option value="full">Full Production</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-neutral-300">Project Details</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all resize-none"
                                    placeholder="Tell me about your project goals, timeline, and budget..."
                                />
                            </div>

                            <GlassButton className="w-full" size="lg">
                                Send Message
                            </GlassButton>
                        </form>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
}
