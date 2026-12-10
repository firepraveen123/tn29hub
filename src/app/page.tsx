import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroInteractive from "@/components/HeroInteractive";
import StudioExplorer from "@/components/StudioExplorer";
import CreativeBentoGrid from "@/components/CreativeBentoGrid";
import InstantQuoteCalculator from "@/components/InstantQuoteCalculator";
import InteractiveLocationMap from "@/components/InteractiveLocationMap";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "TN29 Computers & Multi-Studio Hub | Technology • Creativity • Memories",
  description:
    "Marandahalli's premier multi-service hub: Advanced CCTV & security surveillance engineering, Impressive Tattoo Studioz by artist Vijay, and Happy Frame archival fine-art framing.",
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="w-full pt-20 bg-background min-h-screen">
        {/* Interactive Hero with Aurora & Live Previews */}
        <HeroInteractive />

        {/* Live Studio Explorer Sandbox (CCTV Terminal, Tattoo Studio & Frame Customizer) */}
        <StudioExplorer />

        {/* Bento Services Cards */}
        <CreativeBentoGrid />

        {/* Interactive WhatsApp Quote & Requirement Calculator */}
        <InstantQuoteCalculator />

        {/* Physical Studio Map Coordinates & Contact */}
        <InteractiveLocationMap />
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}
