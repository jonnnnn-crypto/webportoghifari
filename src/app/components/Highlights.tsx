"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const highlights = [
    { label: "Vulnerabilities Found", value: "50+" },
    { label: "Awards Won", value: "12" },
    { label: "Years Experience", value: "4" },
    { label: "Coffee Consumed", value: "∞" },
];

export default function Highlights() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.utils.toArray(".highlight-card").forEach((card, i) => {
            gsap.to(card as HTMLElement, {
                y: -50,
                scrollTrigger: {
                    trigger: card as HTMLElement,
                    start: "top bottom",
                    scrub: true,
                },
            });
        });
    }, []);

    return (
        <section ref={containerRef} className="py-40 container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {highlights.map((item, i) => (
                    <div
                        key={i}
                        className="highlight-card bg-neutral-900 border border-white/10 p-10 flex flex-col justify-between aspect-square rounded-2xl hover:border-accent transition-colors duration-300 group"
                    >
                        <span className="text-sm font-space uppercase tracking-widest text-white/50">{item.label}</span>
                        <span className="text-6xl md:text-7xl font-syne font-bold text-white group-hover:text-accent transition-colors">{item.value}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}
