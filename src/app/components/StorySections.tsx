"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const sections = [
    {
        title: "About",
        content: "I am a cyber security enthusiast and creative developer based in Lampung Barat. I blend security with design.",
        color: "bg-[#111]",
        textColor: "text-white"
    },
    {
        title: "Philosophy",
        content: "I believe in the beauty of code and the security of systems. Every line of code is a potential vulnerability or a masterpiece.",
        color: "bg-[#ededed]",
        textColor: "text-black"
    },
    {
        title: "Skills",
        content: "Cyber Security, Bug Hunting, Next.js, WebGL, GSAP, Python, Linux. I explore the depths of the web.",
        color: "bg-accent",
        textColor: "text-white"
    }
];

export default function StorySections() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const cards = gsap.utils.toArray(".story-card") as HTMLElement[];

        cards.forEach((card, i) => {
            ScrollTrigger.create({
                trigger: card,
                start: "top top",
                end: "bottom top",
                pin: true,
                pinSpacing: false,
                scrub: true,
            });

            // Scale down previous card effect
            //   if(i > 0) {
            //       gsap.from(card, {
            //           y: "100vh",
            //           ease: "none",
            //           scrollTrigger: {
            //               trigger: card,
            //               start: "top bottom",
            //               end: "top top",
            //               scrub: true
            //           }
            //       })
            //   }
        });
    }, []);

    return (
        <div id="about" ref={containerRef} className="relative w-full">
            {sections.map((section, index) => (
                <section
                    key={index}
                    className={`story-card sticky top-0 h-screen w-full flex flex-col justify-center items-center p-8 md:p-20 ${section.color} ${section.textColor}`}
                    style={{ zIndex: index + 1 }}
                >
                    <div className="max-w-4xl text-center">
                        <h2 className="text-[10vw] md:text-[8vw] font-syne font-bold uppercase leading-none opacity-20 mb-10 absolute top-10 left-10 pointer-events-none">
                            {section.title}
                        </h2>

                        <div className="relative z-10">
                            <h3 className="text-4xl md:text-6xl font-syne font-bold leading-tight uppercase">
                                {section.content}
                            </h3>
                        </div>
                    </div>
                </section>
            ))}
        </div>
    );
}
