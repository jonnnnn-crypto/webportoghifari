"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import Image from "next/image";

const projects = [
    {
        id: 1,
        title: "Phoenix Scanner",
        category: "Cyber Security Tool",
        image: "/project1.jpg", // Placeholder
        year: "2025",
    },
    {
        id: 2,
        title: "Neural Network",
        category: "AI visualizer",
        image: "/project2.jpg",
        year: "2024",
    },
    {
        id: 3,
        title: "Dark Web Crawler",
        category: "Security Research",
        image: "/project3.jpg",
        year: "2025",
    },
    {
        id: 4,
        title: "Crypto Vault",
        category: "Web3",
        image: "/project4.jpg",
        year: "2023",
    },
];

export default function FeaturedWorks() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const matchMedia = gsap.matchMedia();

        matchMedia.add("(min-width: 768px)", () => {
            const items = gsap.utils.toArray(".project-item") as HTMLElement[];
            items.forEach((item) => {
                gsap.fromTo(item,
                    { y: 100, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: item,
                            start: "top 85%",
                        }
                    }
                );
            });
        });

        return () => matchMedia.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-32 px-4 md:px-8 container-custom">
            <div className="mb-24">
                <h2 className="text-[5vw] font-syne font-bold uppercase leading-none mb-4">
                    Selected<br />Works
                </h2>
                <div className="w-full h-[1px] bg-white/20" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-24">
                {projects.map((project, index) => (
                    <div key={project.id} className={`project-item group relative ${index % 2 === 1 ? "md:mt-32" : ""}`}>
                        <Link href={`/work/${project.id}`} className="block">
                            <div className="w-full aspect-[4/5] overflow-hidden bg-gray-800 relative mb-6">
                                {/* Image Placeholder - In real use, use dynamic images */}
                                <div className="absolute inset-0 bg-neutral-800 group-hover:scale-105 transition-transform duration-700 ease-out-expo" />
                                <div className="absolute inset-0 flex items-center justify-center opacity-50 text-9xl font-syne text-neutral-700 group-hover:text-accent transition-colors duration-500">
                                    {index + 1}
                                </div>
                            </div>

                            <div className="flex justify-between items-start border-b border-white/20 pb-4 group-hover:border-accent transition-colors duration-300">
                                <div>
                                    <h3 className="text-2xl md:text-3xl font-syne font-bold uppercase group-hover:text-accent transition-colors duration-300">
                                        {project.title}
                                    </h3>
                                    <p className="font-space text-white/60 mt-1">{project.category}</p>
                                </div>
                                <span className="font-space text-sm">{project.year}</span>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    );
}
