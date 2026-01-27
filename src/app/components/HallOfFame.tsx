"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

interface HallOfFameProps {
    data: any[];
}

export default function HallOfFame({ data = [] }: HallOfFameProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [hallOfFame, setHallOfFame] = useState(data);

    useEffect(() => {
        if (data && data.length > 0) {
            setHallOfFame(data);
        }
    }, [data]);

    useEffect(() => {
        const interval = setInterval(async () => {
            try {
                const res = await fetch('/api/content');
                const json = await res.json();
                if (json.hallOfFame) {
                    setHallOfFame(json.hallOfFame);
                }
            } catch (error) {
                console.error("Failed to poll hall of fame", error);
            }
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.utils.toArray(".hof-item").forEach((item, i) => {
            gsap.fromTo(item as HTMLElement,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    delay: i * 0.1,
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 80%",
                    }
                }
            );
        });
    }, []);

    return (
        <section ref={containerRef} className="py-24 px-4 md:px-8 container-custom border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-start mb-16">
                <h2 className="text-[4vw] font-syne font-bold uppercase leading-none mb-6 md:mb-0">
                    Hall of Fame
                </h2>
                <p className="max-w-md font-space text-white/50">
                    Acknowledgments for responsible disclosure and security contributions to major organizations.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {hallOfFame.map((item: any, i: number) => (
                    <Link
                        key={i}
                        href={item.url}
                        target="_blank"
                        className="hof-item group relative p-6 border border-white/10 bg-neutral-900/30 hover:bg-neutral-800/50 transition-all duration-300 rounded-xl overflow-hidden"
                    >
                        <div className="absolute top-4 right-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            ↗
                        </div>
                        <h3 className="text-2xl font-syne font-bold uppercase group-hover:text-accent transition-colors duration-300">
                            {item.name}
                        </h3>
                        <span className="text-sm font-space text-white/40 mt-2 block group-hover:text-white/70 transition-colors">
                            View Acknowledgement
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
}
