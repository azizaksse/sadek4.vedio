import { projects } from "@/lib/data/projects";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";
import { ArrowLeft, Play } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VideoPlayer } from "@/components/ui/video-player";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export default async function CaseStudyPage({ params }: PageProps) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <div className="min-h-screen py-24 px-6">
            <div className="container mx-auto max-w-5xl">
                <Link href="/work" className="inline-flex items-center text-neutral-400 hover:text-white mb-8 transition-colors">
                    <ArrowLeft size={20} className="mr-2" /> Back to Work
                </Link>

                {/* Hero */}
                <div className="mb-12">
                    <span className="text-brand-secondary font-medium uppercase tracking-wider text-sm mb-2 block">
                        {project.category}
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">{project.title}</h1>
                    <div className="flex flex-wrap gap-4 text-sm text-neutral-400">
                        <span className="bg-white/5 px-3 py-1 rounded-full">Client: Confidential</span>
                        <span className="bg-white/5 px-3 py-1 rounded-full">Timeline: 2 Weeks</span>
                        <span className="bg-white/5 px-3 py-1 rounded-full">Role: Editor & Colorist</span>
                    </div>
                </div>

                {/* Video Player */}
                <GlassCard className="aspect-video w-full mb-16 flex items-center justify-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-neutral-900" />

                    {project.video ? (
                        <VideoPlayer src={project.video} poster={project.image} />
                    ) : (
                        <div className="relative z-10 flex flex-col items-center gap-4">
                            <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-[0_0_40px_-10px_rgba(0,229,255,0.3)]">
                                <Play className="w-8 h-8 text-neutral-500 ml-1" />
                            </div>
                            <p className="text-neutral-500">Video not available</p>
                        </div>
                    )}
                </GlassCard>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="md:col-span-2 space-y-12">
                        <section>
                            <h2 className="text-2xl font-bold mb-4">The Challenge</h2>
                            <p className="text-neutral-300 leading-relaxed">
                                The client needed a high-energy commercial to launch their new product line.
                                The raw footage was great, but it lacked the pacing and color depth needed to stand out on social media.
                                Our goal was to create a scroll-stopping edit that communicated the brand&apos;s premium value in under 30 seconds.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-4">The Solution</h2>
                            <p className="text-neutral-300 leading-relaxed mb-6">
                                We focused on a rhythm-based edit synced to a custom sound design.
                                Using dynamic transitions and speed ramps, we kept the energy high without losing clarity.
                            </p>
                            <ul className="space-y-2 list-disc list-inside text-neutral-300">
                                <li>Custom sound design and mixing</li>
                                <li>Advanced color grading (Teal & Orange look)</li>
                                <li>Motion graphics for key feature callouts</li>
                                <li>Format optimization for IG Reels and TikTok</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-4">The Result</h2>
                            <div className="grid grid-cols-2 gap-4">
                                <GlassCard className="p-6 text-center">
                                    <div className="text-3xl font-bold text-brand-primary mb-1">{project.metric}</div>
                                    <div className="text-sm text-neutral-400">Key Metric</div>
                                </GlassCard>
                                <GlassCard className="p-6 text-center">
                                    <div className="text-3xl font-bold text-brand-secondary mb-1">48h</div>
                                    <div className="text-sm text-neutral-400">Turnaround</div>
                                </GlassCard>
                            </div>
                        </section>
                    </div>

                    <div className="space-y-8">
                        <GlassCard className="p-6">
                            <h3 className="font-bold mb-4">Tools Used</h3>
                            <div className="flex flex-wrap gap-2">
                                {["Premiere Pro", "After Effects", "DaVinci Resolve", "Photoshop"].map((tool) => (
                                    <span key={tool} className="text-xs bg-white/5 border border-white/10 px-2 py-1 rounded">
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </GlassCard>

                        <GlassCard className="p-6 text-center">
                            <h3 className="font-bold mb-4">Ready for similar results?</h3>
                            <GlassButton className="w-full">Book a Call</GlassButton>
                        </GlassCard>
                    </div>
                </div>
            </div>
        </div>
    );
}
