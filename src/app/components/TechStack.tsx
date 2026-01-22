"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const techStack = [
    "Next.js", "React", "TypeScript", "GSAP", "Tailwind CSS",
    "WebGL", "Three.js", "Node.js", "Python", "Cyber Security",
    "Linux", "Docker", "AWS", "Framer Motion"
];

export default function TechStack() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        let xPercent = 0;
        let direction = -1;

        // Marquee animation
        const animate = () => {
            if (xPercent <= -100) xPercent = 0;
            if (xPercent > 0) xPercent = -100;

            gsap.set(textRef.current, { xPercent: xPercent });
            xPercent += 0.05 * direction;
            requestAnimationFrame(animate);
        }

        const animationFrame = requestAnimationFrame(animate);

        // Scroll effect (reverse direction)
        ScrollTrigger.create({
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) => {
                direction = self.direction === 1 ? -1 : 1;
            }
        });

        return () => cancelAnimationFrame(animationFrame);
    }, []);

    return (
        <section ref={containerRef} className="py-24 bg-accent text-black overflow-hidden select-none">
            <div className="relative flex whitespace-nowrap overflow-hidden">
                <div ref={textRef} className="flex gap-16 text-6xl md:text-8xl font-syne font-bold uppercase tracking-tighter">
                    {/* Duplicated for seamless loop */}
                    {techStack.map((tech, i) => (
                        <span key={`t1-${i}`}>{tech}</span>
                    ))}
                    {techStack.map((tech, i) => (
                        <span key={`t2-${i}`}>{tech}</span>
                    ))}
                    {techStack.map((tech, i) => (
                        <span key={`t3-${i}`}>{tech}</span>
                    ))}
                </div>
            </div>
        </section>
    );
}
