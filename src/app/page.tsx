import Hero from "./components/Hero";
import StorySections from "./components/StorySections";
import Certifications from "./components/Certifications";
import HallOfFame from "./components/HallOfFame";
import TechStack from "./components/TechStack";
import Timeline from "./components/Timeline";
import Highlights from "./components/Highlights";
import Footer from "./components/Footer";
import { readDb } from "@/lib/db";

export const dynamic = 'force-dynamic';

export default function Home() {
  const data = readDb();

  return (
    <main className="relative w-full overflow-hidden">
      <Hero />
      <StorySections />
      <TechStack />
      <Certifications data={data.certifications} />
      <HallOfFame data={data.hallOfFame} />
      <Timeline />
      <Highlights />
      <Footer />
    </main>
  );
}
