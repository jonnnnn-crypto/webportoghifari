"use client";
import Link from "next/link";

export default function Footer() {
    return (
        <footer id="contact" className="relative min-h-screen bg-black flex flex-col justify-between p-8 md:p-16 text-white pb-32">
            <div className="flex-grow flex flex-col justify-center items-center">
                <h2 className="text-[12vw] font-syne font-bold uppercase leading-none text-center">
                    Let's Build<br />
                    <span className="text-accent">Securely.</span>
                </h2>

                <Link
                    href="mailto:fahriazhar148@gmail.com"
                    className="mt-12 px-8 py-4 border border-white/20 rounded-full text-xl md:text-2xl font-space uppercase hover:bg-accent hover:text-black transition-all duration-300"
                >
                    fahriazhar148@gmail.com
                </Link>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-end border-t border-white/20 pt-8 uppercase font-space text-sm tracking-widest text-white/50">
                <div>
                    <p>Lampung Barat</p>
                    <p>Indonesia</p>
                </div>
                <div className="flex gap-6 mt-6 md:mt-0">
                    <a href="https://linkedin.com/in/ghifari-azhar" className="hover:text-white transition-colors">LinkedIn</a>
                    <a href="https://instagram.com/jonobaek" className="hover:text-white transition-colors">Instagram</a>
                </div>
                <div className="mt-6 md:mt-0">
                    <p>{new Date().getFullYear()} Ghifari Azhar</p>
                </div>
            </div>
        </footer>
    );
}
