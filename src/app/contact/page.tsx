import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import InteractiveLocationMap from "@/components/InteractiveLocationMap";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact Us | TN29 Computers, Tattoo Studio & Photo Frames Marandahalli",
  description:
    "Visit TN29 Computers & Multi-Studio Hub at Vellichandai Road, 4-Road Junction, Marandahalli, Dharmapuri. Call or WhatsApp for CCTV, Tattoo & Photo Framing.",
  openGraph: {
    type: "website",
    siteName: "TN29 Computers & Multi-Studio Hub",
    title: "Contact Us | TN29 Computers, Tattoo Studio & Photo Frames Marandahalli",
    description:
      "Visit TN29 Computers & Multi-Studio Hub at Vellichandai Road, 4-Road Junction, Marandahalli, Dharmapuri. Call or WhatsApp for CCTV, Tattoo & Photo Framing.",
    url: "/contact",
    images: [
      {
        url: "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Contact TN29 Computers & Multi-Studio Hub",
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="w-full pt-20 bg-background min-h-screen">
        <InteractiveLocationMap />
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}

