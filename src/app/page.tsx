import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroInteractive from "@/components/HeroInteractive";
import StudioExplorer from "@/components/StudioExplorer";
import CreativeBentoGrid from "@/components/CreativeBentoGrid";
import InstantQuoteCalculator from "@/components/InstantQuoteCalculator";
import InteractiveLocationMap from "@/components/InteractiveLocationMap";
import FaqSection from "@/components/FaqSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "TN29 Computers & Multi-Studio Hub | Technology • Creativity • Memories",
  description:
    "Marandahalli's premier multi-service hub: Advanced CCTV & security surveillance engineering, Impressive Tattoo Studioz by artist Vijay, and Happy Frame archival fine-art framing.",
  openGraph: {
    type: "website",
    siteName: "TN29 Computers & Multi-Studio Hub",
    title: "TN29 Computers & Multi-Studio Hub | Technology • Creativity • Memories",
    description:
      "Marandahalli's premier multi-service hub: Advanced CCTV & security surveillance engineering, Impressive Tattoo Studioz by artist Vijay, and Happy Frame archival fine-art framing.",
    url: "/",
    images: [
      {
        url: "https://images.openai.com/static-rsc-4/SMbhe8UEu7DCzm24UhAODMcazLSMy1_VZiSGJUq91b3Zd0qcl8LxOpKIEkcRVxpXwJQtuZ5g_TwVouC1K32C8H375BpFpJPFXGGqI2JcJmfqYFaA4yAdl7KHcGGooO-HrdyTUpW22m-wqtmjCkbM4cRItG8Ypvf2MmOSLxgTIvw?purpose=inline",
        width: 1200,
        height: 630,
        alt: "TN29 Computers & Multi-Studio Hub",
      },
    ],
  },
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

        {/* SEO FAQ Section */}
        <FaqSection
          title="Frequently Asked Questions"
          subtitle="Common questions about TN29 CCTV, Impressive Tattoo Studioz, and Happy Frame Photography in Marandahalli."
          faqs={[
            {
              question: "Where is TN29 Computers & Multi-Studio Hub located?",
              answer: "We are located at Vellichandai Road, 4-Road Junction, Marandahalli, Dharmapuri District, Tamil Nadu - 636806. Walk-ins are welcome Monday to Sunday from 9:00 AM to 8:30 PM.",
            },
            {
              question: "What services do you offer under one roof?",
              answer: "We operate three specialized studios: TN29 Computers (CCTV & 4K AI security camera installation, Solar & 4G SIM cameras, AMC), Impressive Tattoo Studioz by Vijay (custom tattoos & piercings), and Happy Frame Photography (archival framing & photo restoration).",
            },
            {
              question: "Do you provide free CCTV site surveys in Dharmapuri district?",
              answer: "Yes! Barath M and our engineering team provide free on-site CCTV surveys and custom quotes across Marandahalli, Palacode, and Dharmapuri district.",
            },
            {
              question: "How can I book an appointment or get an instant quote?",
              answer: "You can use our Instant Quote Calculator on this page, message us directly on WhatsApp (+91 6374904387 for CCTV, +91 87606 61182 for Tattoo & Frames), or call our desk.",
            },
            {
              question: "Which CCTV brands do you supply and install?",
              answer: "We are authorized installers for Hikvision, CP Plus, and Dahua, offering Bullet, Dome, PTZ, Wi-Fi, 4G SIM, and Solar cameras.",
            },
            {
              question: "Are tattoo needles and inks safe and sterile?",
              answer: "Yes, Impressive Tattoo Studioz uses 100% single-use sterile needles, medical-grade autoclave sterilization, and vegan-friendly certified inks.",
            },
            {
              question: "Can you restore old or damaged family photos?",
              answer: "Yes, Happy Frame Photography digitally restores faded, torn, or water-damaged photos and prints them on archival-grade paper.",
            },
            {
              question: "Do you offer same-day service and delivery?",
              answer: "We offer same-day CCTV technician dispatch in Marandahalli and fast turnaround on custom photo framing and tattoo consultations.",
            },
          ]}
        />
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}
