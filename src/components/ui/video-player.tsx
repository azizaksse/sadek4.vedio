"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

interface VideoPlayerProps {
    src: string;
    poster?: string;
}

export function VideoPlayer({ src, poster }: VideoPlayerProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <div className="relative w-full h-full group/video cursor-pointer" onClick={togglePlay}>
            <video
                ref={videoRef}
                src={src}
                poster={poster}
                className="w-full h-full object-cover"
                playsInline
                onEnded={() => setIsPlaying(false)}
                onPause={() => setIsPlaying(false)}
                onPlay={() => setIsPlaying(true)}
            />

            {/* Play Button Overlay */}
            <div className={`absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity duration-300 ${isPlaying ? "opacity-0 group-hover/video:opacity-100" : "opacity-100"}`}>
                <div className="w-20 h-20 rounded-full bg-brand-primary/20 backdrop-blur-md border border-brand-primary/50 flex items-center justify-center shadow-[0_0_40px_-10px_rgba(0,229,255,0.5)] transition-transform duration-300 hover:scale-110">
                    {isPlaying ? (
                        <div className="w-6 h-6 bg-brand-primary rounded-sm" />
                    ) : (
                        <Play className="w-8 h-8 text-brand-primary fill-brand-primary ml-1" />
                    )}
                </div>
            </div>
        </div>
    );
}
