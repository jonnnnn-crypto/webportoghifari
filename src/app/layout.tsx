import type { Metadata } from "next";
import { Syne, Space_Grotesk } from "next/font/google";
import Navbar from "./components/Navbar";
import Loader from "./components/Loader";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";

// Fonts
const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ghifari Azhar | Creative Developer",
  description: "Portfolio of Ghifari Azhar - Cyber Security Enthusiast & Creative Developer.",
  keywords: ["Creative Developer", "Next.js", "GSAP", "Cyber Security", "Portfolio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-background text-foreground antialiased selection:bg-accent selection:text-black">
        <Loader />
        <Navbar />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
