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
        url: "https://images.openai.com/static-rsc-4/SMbhe8UEu7DCzm24UhAODMcazLSMy1_VZiSGJUq91b3Zd0qcl8LxOpKIEkcRVxpXwJQtuZ5g_TwVouC1K32C8H375BpFpJPFXGGqI2JcJmfqYFaA4yAdl7KHcGGooO-HrdyTUpW22m-wqtmjCkbM4cRItG8Ypvf2MmOSLxgTIvw?purpose=inline",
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

