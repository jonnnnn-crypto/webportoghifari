"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const tl = gsap.timeline();

        // Initial reveal
        tl.fromTo(
            ".hero-text-line",
            { y: 100, opacity: 0, rotateX: -20 },
            {
                y: 0,
                opacity: 1,
                rotateX: 0,
                stagger: 0.1,
                duration: 1.5,
                ease: "power4.out",
                delay: 2.2, // Wait for loader
            }
        );

        // Parallax on Scroll
        gsap.to(textRef.current, {
            yPercent: 50,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
            },
        });
    }, []);

    return (
        <section
            id="home"
            ref={containerRef}
            className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden"
        >
            {/* Background with Grain */}
            <div className="absolute inset-0 -z-10 bg-[#0a0a0a]">
                <div className="absolute inset-0 bg-gradient-radial from-[#1e1e1e] to-transparent opacity-40 pointer-events-none" />
                <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                        transform: 'scale(1)',
                    }}
                />
            </div>

            <div ref={textRef} className="z-10 flex flex-col items-center text-center">
                <div className="overflow-hidden">
                    <h2 className="hero-text-line text-xl md:text-2xl font-space uppercase tracking-[0.2em] mb-4 text-accent">
                        Cyber Security Enthusiast
                    </h2>
                </div>
                <div className="overflow-hidden">
                    <h1 className="hero-text-line text-[12vw] md:text-[10vw] font-syne font-bold leading-[0.85] uppercase tracking-tighter">
                        Ghifari
                    </h1>
                </div>
                <div className="overflow-hidden">
                    <h1 className="hero-text-line text-[12vw] md:text-[10vw] font-syne font-bold leading-[0.85] uppercase tracking-tighter ml-[10vw]">
                        Azhar
                    </h1>
                </div>
            </div>

            <div className="absolute bottom-10 animate-bounce">
                <span className="text-sm font-space uppercase tracking-widest text-white/50">Scroll</span>
            </div>
        </section>
    );
}
