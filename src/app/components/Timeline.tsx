"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const timelineEvents = [
    { year: "2022", title: "Started Journey", description: "Discovered the world of Cyber Security." },
    { year: "2023", title: "Bug Hunting", description: "Found first vulnerability in a major platform." },
    { year: "2024", title: "Creative Coding", description: "Started experimenting with WebGL and Next.js." },
    { year: "2025", title: "Phoenix Scanner", description: "Built customized vulnerability scanner tool." },
    { year: "2026", title: "Full Stack Sec", description: "Merging secure architecture with creative frontend." },
];

export default function Timeline() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const scrollTween = gsap.to(containerRef.current, {
            xPercent: -100 * (timelineEvents.length - 1) / timelineEvents.length, // Adjust calculation based on width
            ease: "none",
            scrollTrigger: {
                trigger: sectionRef.current,
                pin: true,
                scrub: 1,
                end: "+=3000",
            },
        });

        return () => {
            scrollTween.kill();
        };
    }, []);

    return (
        <section ref={sectionRef} className="h-screen w-full relative bg-neutral-900 overflow-hidden flex items-center">
            <div className="absolute top-10 left-10 md:left-20 text-white/20 text-[10vw] font-syne font-bold uppercase leading-none">
                Timeline
            </div>

            <div ref={containerRef} className="flex px-10 md:px-20 gap-20 md:gap-40 h-[60vh] items-center">
                {timelineEvents.map((event, i) => (
                    <div key={i} className="min-w-[80vw] md:min-w-[40vw] flex flex-col justify-start">
                        <span className="text-8xl md:text-9xl font-syne font-bold text-accent mb-4 block">
                            {event.year}
                        </span>
                        <h3 className="text-3xl md:text-4xl font-bold uppercase mb-4 text-white">
                            {event.title}
                        </h3>
                        <p className="text-xl md:text-2xl font-space text-white/70 max-w-lg">
                            {event.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
