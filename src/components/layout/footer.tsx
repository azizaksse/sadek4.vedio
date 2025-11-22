import Link from "next/link";
import { Instagram, Youtube, Linkedin } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-neutral-900/50 backdrop-blur-md pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="text-2xl font-bold tracking-tighter text-white mb-4 block">
                            sadek<span className="text-brand-primary">4vedio</span>
                        </Link>
                        <p className="text-neutral-400 max-w-sm">
                            Turning raw footage into cinematic stories that sell. Professional video editing and motion graphics for brands and creators.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Links</h3>
                        <ul className="space-y-2">
                            <li><Link href="/work" className="text-neutral-400 hover:text-brand-primary transition-colors">Work</Link></li>
                            <li><Link href="/about" className="text-neutral-400 hover:text-brand-primary transition-colors">About</Link></li>
                            <li><Link href="/pricing" className="text-neutral-400 hover:text-brand-primary transition-colors">Pricing</Link></li>
                            <li><Link href="/contact" className="text-neutral-400 hover:text-brand-primary transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Socials</h3>
                        <div className="flex gap-4">
                            <a
                                href="https://www.instagram.com/sadek4ve?igsh=aGh2bjRtdWtoN2pt"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-neutral-400 hover:text-brand-primary transition-colors"
                            >
                                <Instagram size={20} />
                            </a>
                            <a
                                href="https://www.tiktok.com/@sadek4ve"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-neutral-400 hover:text-brand-primary transition-colors"
                            >
                                {/* Custom TikTok Icon since Lucide doesn't have one */}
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
                                    className="lucide lucide-music-2"
                                >
                                    <path d="M9 18V5l12-2v13" />
                                    <circle cx="6" cy="18" r="3" />
                                    <circle cx="18" cy="16" r="3" />
                                </svg>
                            </a>
                            <a href="#" className="text-neutral-400 hover:text-brand-primary transition-colors"><Youtube size={20} /></a>
                            <a href="#" className="text-neutral-400 hover:text-brand-primary transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-neutral-500 text-sm">
                        © {new Date().getFullYear()} sadek4vedio. All rights reserved.
                    </p>
                    <p className="text-neutral-500 text-sm">
                        Designed & Built with <span className="text-brand-primary">♥</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
