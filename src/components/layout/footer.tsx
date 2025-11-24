import Link from "next/link";
import { Instagram, Youtube } from "lucide-react";
import { SiTiktok } from "react-icons/si";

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
                        <div className="flex gap-6">
                            <a
                                href="https://www.instagram.com/sadek4ve?igsh=aGh2bjRtdWtoN2pt"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-neutral-400 hover:text-brand-primary transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]"
                            >
                                <Instagram size={24} />
                            </a>
                            <a
                                href="https://www.tiktok.com/@sadek4ve"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-neutral-400 hover:text-brand-primary transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]"
                            >
                                <SiTiktok size={22} />
                            </a>
                            <a
                                href="#"
                                className="text-neutral-400 hover:text-brand-primary transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]"
                            >
                                <Youtube size={26} />
                            </a>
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
