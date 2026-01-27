"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

interface CertificationsProps {
    data: any[];
}

export default function Certifications({ data = [] }: CertificationsProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [selectedDoc, setSelectedDoc] = useState<{ file: string, type: string } | null>(null);
    const [certifications, setCertifications] = useState(data);

    useEffect(() => {
        if (data.length > 0) {
            setCertifications(data);
        }
    }, [data]);

    useEffect(() => {
        const interval = setInterval(async () => {
            try {
                const res = await fetch('/api/content');
                const json = await res.json();
                if (json.certifications) {
                    setCertifications(json.certifications);
                }
            } catch (error) {
                console.error("Failed to poll certifications", error);
            }
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        // Removed fade-in animation to ensure visibility
    }, []);

    // Prevent scrolling when modal is open
    useEffect(() => {
        if (selectedDoc) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        }
    }, [selectedDoc]);

    return (
        <section id="certifications" ref={containerRef} className="relative z-20 bg-background py-32 px-4 md:px-8 container-custom">
            <div className="mb-24">
                <h2 className="text-[5vw] font-syne font-bold uppercase leading-none mb-6">
                    Certification Bug Bounty
                </h2>
                <p className="max-w-2xl font-space text-white/60 mb-8 text-lg">
                    I would like to express my deepest gratitude to the organizations and government bodies that have acknowledged my contributions to their security. It is an honor to help build a safer digital environment.
                </p>
                <div className="w-full h-[1px] bg-white/20" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {certifications.map((cert) => (
                    <div
                        key={cert.id}
                        onClick={() => setSelectedDoc({ file: cert.file, type: cert.type })}
                        className="cert-item group relative p-8 border border-white/10 hover:border-accent transition-colors duration-300 bg-neutral-900/50 rounded-lg flex flex-col justify-between min-h-[250px] cursor-pointer"
                    >
                        <div>
                            <div className="flex justify-between items-start mb-6">
                                <span className="text-accent font-space text-sm uppercase tracking-wider">{cert.type}</span>
                                <span className="text-white/40 font-space text-sm">{cert.date}</span>
                            </div>

                            <h3 className="text-2xl font-syne font-bold uppercase mb-4 group-hover:text-accent transition-colors duration-300">
                                {cert.title}
                            </h3>
                        </div>

                        <div className="flex items-center gap-2 text-sm uppercase font-bold tracking-widest text-white/50 group-hover:text-white transition-colors mt-6">
                            View Document ↗
                        </div>
                    </div>
                ))}
            </div>

            {/* Content Modal */}
            {selectedDoc && (
                <div
                    className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex justify-center items-center p-4 md:p-8"
                    onClick={() => setSelectedDoc(null)}
                >
                    <div
                        className="relative w-full max-w-6xl h-full md:h-[90vh] bg-neutral-900 border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="flex justify-between items-center p-4 border-b border-white/10 bg-black/50">
                            <h3 className="text-white font-space uppercase text-sm tracking-wider">Document Viewer</h3>
                            <button
                                onClick={() => setSelectedDoc(null)}
                                className="text-white/70 hover:text-red-500 transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-grow bg-white/5 w-full h-full relative">
                            {selectedDoc.type === 'PDF' ? (
                                <iframe
                                    src={selectedDoc.file.replace(/ /g, "%20")}
                                    className="w-full h-full"
                                    title="PDF Viewer"
                                />
                            ) : (
                                <div className="w-full h-full flex justify-center items-center p-4">
                                    <img
                                        src={selectedDoc.file.replace(/ /g, "%20")}
                                        alt="Certification"
                                        className="max-w-full max-h-full object-contain"
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
