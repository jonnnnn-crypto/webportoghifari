"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const linksRef = useRef<HTMLDivElement>(null);
    const hamburgerRef = useRef<HTMLDivElement>(null);
    const navbarRef = useRef<HTMLElement>(null);

    // Toggle Menu
    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    useEffect(() => {
        // Initial set
        gsap.set(menuRef.current, { y: "-100%", display: "none" });
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (isOpen) {
                gsap.to(menuRef.current, {
                    y: "0%",
                    duration: 0.8,
                    ease: "power4.inOut",
                    display: "flex",
                });
                gsap.fromTo(".menu-link",
                    { y: 50, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.5,
                        stagger: 0.1,
                        delay: 0.4,
                        ease: "power3.out",
                    }
                );
                document.body.style.overflow = "hidden";
            } else {
                gsap.to(menuRef.current, {
                    y: "-100%",
                    duration: 0.8,
                    ease: "power4.inOut",
                    display: "none",
                });
                document.body.style.overflow = "";
            }
        }, menuRef);

        return () => ctx.revert();
    }, [isOpen]);

    // Scroll visibility (simple hide/show)
    useEffect(() => {
        let lastScroll = 0;
        const handleScroll = () => {
            const currentScroll = window.scrollY;
            if (currentScroll > lastScroll && currentScroll > 50 && !isOpen) {
                gsap.to(navbarRef.current, { yPercent: -100, duration: 0.3 });
            } else {
                gsap.to(navbarRef.current, { yPercent: 0, duration: 0.3 });
            }
            lastScroll = currentScroll;
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isOpen]);

    return (
        <>
            <nav ref={navbarRef} className="fixed top-0 left-0 w-full z-[100] px-6 py-6 pointer-events-none flex justify-between items-center transition-transform">
                <Link href="/" className="text-xl font-bold font-syne uppercase tracking-wider relative z-[101] pointer-events-auto text-white mix-blend-difference">
                    Ghifari.
                </Link>

                <button onClick={toggleMenu} className="group flex flex-col gap-1.5 focus:outline-none p-2 relative z-[101] cursor-pointer pointer-events-auto">
                    <span className={`block w-8 h-[2px] bg-white mix-blend-difference transition-transform duration-300 ${isOpen ? "rotate-45 translate-y-2 bg-white" : ""}`} />
                    <span className={`block w-8 h-[2px] bg-white mix-blend-difference transition-opacity duration-300 ${isOpen ? "opacity-0" : ""}`} />
                    <span className={`block w-8 h-[2px] bg-white mix-blend-difference transition-transform duration-300 ${isOpen ? "-rotate-45 -translate-y-2 bg-white" : ""}`} />
                </button>
            </nav>

            {/* Fullscreen Menu */}
            <div
                ref={menuRef}
                className="fixed inset-0 z-[90] bg-black text-white flex-col justify-center items-center h-screen w-full"
                style={{ display: 'none' }}
            >
                <div ref={linksRef} className="flex flex-col items-center gap-8 text-5xl md:text-7xl font-syne font-bold uppercase overflow-hidden">
                    {[
                        { name: "Home", href: "/" },
                        { name: "Certifications", href: "/#certifications" },
                        { name: "About", href: "/#about" },
                        { name: "Contact", href: "/#contact" }
                    ].map((item, i) => (
                        <div key={item.name} className="overflow-hidden">
                            <Link
                                href={item.href}
                                className="menu-link block hover:text-accent transition-colors"
                                onClick={() => setIsOpen(false)}
                            >
                                {item.name}
                            </Link>
                        </div>
                    ))}
                </div>

                <div className="absolute bottom-10 flex gap-6 text-sm font-space uppercase tracking-widest text-white/50">
                    <a href="https://linkedin.com/in/ghifari-azhar" target="_blank" className="hover:text-white transition-colors">LinkedIn</a>
                    <a href="https://instagram.com/jonobaek" target="_blank" className="hover:text-white transition-colors">Instagram</a>
                    <a href="mailto:fahriazhar148@gmail.com" className="hover:text-white transition-colors">Email</a>
                </div>
            </div>
        </>
    );
}
