"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Loader() {
    const [progress, setProgress] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tl = gsap.timeline();

        // Simulate loading
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + Math.floor(Math.random() * 10);
            });
        }, 100);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (progress === 100) {
            const tl = gsap.timeline();

            // Animate out
            tl.to(textRef.current, {
                opacity: 0,
                y: -20,
                duration: 0.5,
                delay: 0.2,
            })
                .to(barRef.current, {
                    width: "100%",
                    duration: 0.3
                })
                .to(containerRef.current, {
                    yPercent: -100,
                    duration: 1,
                    ease: "power4.inOut",
                })
                .set(containerRef.current, { display: "none" });
        }
    }, [progress]);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-foreground"
        >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md px-4">
                <div ref={textRef} className="flex justify-between items-end mb-2 font-syne text-xl uppercase">
                    <span>Loading Experience</span>
                    <span>{Math.min(progress, 100)}%</span>
                </div>
                <div className="h-[2px] w-full bg-white/20 overflow-hidden">
                    <div ref={barRef} className="h-full bg-accent" style={{ width: `${progress}%`, transition: "width 0.1s linear" }} />
                </div>
            </div>

            <div className="absolute bottom-8 text-xs text-white/50 uppercase font-space tracking-widest">
                Ghifari Azhar &copy; 2026
            </div>
        </div>
    );
}
