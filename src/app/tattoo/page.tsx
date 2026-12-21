import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Impressive Tattoo Studioz | TN29 Hub",
  alternates: {
    canonical: "/tattoo",
  },
  description:
    "Looking for the best tattoo studio in Marandahalli, Dharmapuri? Visit Impressive Tattoo Studioz by Vijay for custom tattoos, portrait ink, cover-ups & sterile piercings.",
  keywords: [
    "Best Tattoo Studio in Marandahalli Dharmapuri",
    "Best Tattoo Studio in Marandahalli",
    "Tattoo Studio in Dharmapuri",
    "Tattoo Artist in Marandahalli",
    "Tattoo Shop in Marandahalli",
    "Custom Tattoo Design Marandahalli",
    "Tattoo Studio Near Me",
    "Impressive Tattoo Studioz Marandahalli",
  ],
  openGraph: {
    type: "website",
    siteName: "TN29 Computers & Multi-Studio Hub",
    title: "Impressive Tattoo Studioz | TN29 Hub",
    description:
      "Looking for the best tattoo studio in Marandahalli, Dharmapuri? Visit Impressive Tattoo Studioz by Vijay for custom tattoos, portrait ink, cover-ups & sterile piercings.",
    url: "/tattoo",
    images: [
      {
        url: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Impressive Tattoo Studioz Marandahalli",
      },
    ],
  },
};

export default function TattooPage() {
  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TattooParlor",
            name: "Impressive Tattoo Studioz - Best Tattoo Studio in Marandahalli, Dharmapuri",
            description:
              "Best tattoo studio in Marandahalli, Dharmapuri District. Custom tattoos, portrait tattoos, cover-ups, and sterile body piercings by artist Vijay.",
            telephone: "+918760661182",
            areaServed: ["Marandahalli", "Dharmapuri", "Palacode", "Pennagaram"],
            address: {
              "@type": "PostalAddress",
              streetAddress: "Vellichandai Road, 4-Road Junction",
              addressLocality: "Marandahalli",
              addressRegion: "Dharmapuri, Tamil Nadu",
              postalCode: "636806",
              addressCountry: "IN",
            },
          }),
        }}
      />
      <main className="w-full pt-20 bg-[#000000] text-white min-h-screen">
        <div className="flex flex-col w-full overflow-hidden">
          {/*  =========================================================================
       SECTION 1: HERO (Deep Black #000000 + Electric Neon Blue #00A3FE + Neon Rose #FC1D95)
       =========================================================================  */}
          <section className="relative w-full overflow-hidden bg-[#000000] pt-space-md pb-space-2xl md:pb-space-section-desktop border-b border-[#00A3FE]/20">
            {/*  Animated Tattoo Session Background (Girl Getting a Tattoo) + Neon Glows  */}
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=1920&q=80"
                alt="Girl getting a custom tattoo in studio"
                className="w-full h-full object-cover opacity-55 filter contrast-125 saturate-125 animate-[pulse_12s_ease-in-out_infinite] scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/80 via-[#000000]/50 to-[#000000]/75"></div>
              <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#00A3FE]/20 rounded-full blur-3xl"></div>
              <div className="absolute top-20 right-12 w-96 h-96 bg-[#FC1D95]/20 rounded-full blur-3xl"></div>
            </div>
            {/*  Decorative Splatter & Ink Rings  */}
            <svg className="absolute top-16 right-8 md:right-28 w-44 h-44 text-[#FC1D95]/30 pointer-events-none z-0 animate-pulse duration-1000" fill="currentColor" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="18"></circle>
              <circle cx="28" cy="32" r="6"></circle>
              <circle cx="74" cy="36" r="8"></circle>
              <circle cx="68" cy="72" r="10"></circle>
              <circle cx="34" cy="68" r="7"></circle>
              <circle cx="86" cy="52" r="4"></circle>
              <circle cx="16" cy="52" r="3"></circle>
            </svg>
            <div className="relative z-10 w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
              {/*  Section Label & Category Monospace  */}
              <div className="flex items-center gap-space-xs mb-space-sm">
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#FC1D95] text-white font-label-code text-label-code uppercase tracking-widest shadow-[0_0_15px_#FC1D9580]">
                  <span className="w-2 h-2 bg-white"></span>
                  Creative Art Studio
                </span>
                <span className="font-label-caps text-[#00A3FE] uppercase tracking-wider text-xs hidden sm:inline">
                  Vertical 02 // Marandahalli HQ
                </span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
                {/*  Text Column  */}
                <div className="lg:col-span-7 flex flex-col items-start">
                  <div className="relative mb-space-sm select-none">
                    <span className="block font-hero-h1 text-4xl sm:text-6xl lg:text-[72px] font-bold text-white uppercase leading-none tracking-tighter">
                      Your Ideas.
                    </span>
                    <span className="block font-hero-h1 text-4xl sm:text-6xl lg:text-[72px] font-bold text-[#00A3FE] uppercase leading-none tracking-tighter my-1">
                      Our Art.
                    </span>
                    <span className="block font-hero-h1 text-4xl sm:text-6xl lg:text-[72px] font-bold text-[#FC1D95] uppercase leading-none tracking-tighter">
                      Your Story.
                    </span>
                  </div>
                  <p className="font-body-default text-neutral-300 font-normal text-base sm:text-lg max-w-xl mb-space-lg leading-relaxed">
                    Every tattoo tells a story. At <strong className="font-semibold text-white">Impressive Tattoo Studioz</strong>, creativity meets artistic expression. Discover unique tattoo designs created to reflect your personality, heritage, and style in our sterile studio in Marandahalli.
                  </p>
                  {/*  Neon CTAs  */}
                  <div className="flex flex-wrap items-center gap-space-sm w-full sm:w-auto">
                    <a className="h-12 px-7 bg-[#00A3FE] hover:bg-[#008ce0] text-[#000000] font-heading-h3 text-sm font-bold inline-flex items-center justify-center shadow-[0_0_20px_#00A3FE60] active:translate-x-0.5 active:translate-y-0.5 transition-all rounded-xl" href="#services">
                      <span>Explore Tattoo Designs</span>
                      <span className="material-symbols-outlined ml-2 text-base">arrow_forward</span>
                    </a>
                    <a className="h-12 px-7 bg-[#FC1D95] hover:bg-[#e01583] text-white font-heading-h3 text-sm font-bold inline-flex items-center justify-center shadow-[0_0_20px_#FC1D9560] active:translate-x-0.5 active:translate-y-0.5 transition-all rounded-xl" href="https://wa.me/918760661182?text=Hi%20Vijay,%20I'd%20like%20to%20consult%20about%20a%20tattoo%20design" rel="noopener noreferrer" target="_blank">
                      <span>Contact the Studio</span>
                      <span className="material-symbols-outlined ml-2 text-base">chat</span>
                    </a>
                  </div>
                  {/*  Monospace Metric Bar  */}
                  <div className="mt-space-lg pt-space-sm flex flex-wrap items-center gap-6 sm:gap-10">
                    <div>
                      <div className="font-heading-h2 text-2xl sm:text-3xl font-bold text-white leading-none">100%</div>
                      <div className="font-label-code text-xs text-[#00A3FE] uppercase tracking-wider mt-1">Sterile Safety Protocol</div>
                    </div>
                    <div>
                      <div className="font-heading-h2 text-2xl sm:text-3xl font-bold text-[#FC1D95] leading-none">Custom</div>
                      <div className="font-label-code text-xs text-neutral-400 uppercase tracking-wider mt-1">Artisan Drafts</div>
                    </div>
                    <div>
                      <div className="font-heading-h2 text-2xl sm:text-3xl font-bold text-[#00A3FE] leading-none">Skin-Safe</div>
                      <div className="font-label-code text-xs text-neutral-400 uppercase tracking-wider mt-1">Tested Organic Pigments</div>
                    </div>
                  </div>
                </div>
                {/*  Visual Hero Media with Hard Offset Frame  */}
                <div className="lg:col-span-5 relative mt-space-md lg:mt-0">
                  <div className="relative mx-auto max-w-md lg:max-w-none">
                    {/*  Background brutalist offset shadow block  */}
                    <div className="absolute -bottom-4 -right-4 w-full h-full bg-accent-tattoo/20 z-0 rounded-2xl"></div>
                    <div className="absolute -top-3 -left-3 w-16 h-16 bg-accent-tattoo z-20 flex items-center justify-center text-white rounded-xl shadow-md">
                      <span className="material-symbols-outlined text-2xl">draw</span>
                    </div>
                    {/*  Main Imagery Frame  */}
                    <div className="relative z-10 bg-[#000000] overflow-hidden shadow-[0_0_25px_#FC1D9540] rounded-2xl border-2 border-[#00A3FE]">
                      <img alt="Impressive Tattoo Studioz Official Logo" className="w-full aspect-square object-contain bg-[#000000] p-2 hover:scale-105 transition-all duration-500" src="/images/tattoo-logo.jpg" />
                      <div className="p-space-sm bg-[#000000] border-t border-[#FC1D95]/40 text-white flex items-center justify-between">
                        <div>
                          <span className="font-label-code text-label-code text-[#00A3FE] uppercase tracking-widest block">Official Studio Emblem</span>
                          <span className="font-heading-h3 text-sm font-bold">Impressive Tattoo Studioz</span>
                        </div>
                        <span className="font-label-caps text-xs px-2.5 py-1 bg-[#FC1D95] text-white rounded uppercase font-bold">Live in Marandahalli</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/*  =========================================================================
       SECTION 2: ABOUT OUR STUDIO (Zine / Paper Collage & Tape Strips)
       =========================================================================  */}
          <section className="relative w-full bg-white py-space-xl md:py-space-section-desktop overflow-hidden">
            {/*  Graph paper background pattern using subtle gradients  */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#0B0B0F_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="relative z-10 w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
                {/*  Collage Illustration / Zine composition  */}
                <div className="lg:col-span-5 relative">
                  {/*  Graphic Tape strip effect  */}
                  <div className="absolute -top-4 left-1/4 w-32 h-8 bg-brand-yellow/80 rotate-[-5deg] z-20 shadow-sm flex items-center justify-center pointer-events-none">
                    <span className="font-label-code text-[10px] tracking-widest text-black uppercase font-bold">ARTISAN MANIFESTO</span>
                  </div>
                  <div className="relative bg-tint-tattoo p-6 sm:p-8 shadow-[6px_6px_0px_#0B0B0F] rotate-[-1.5deg] hover:rotate-0 transition-transform duration-300">
                    {/*  Hand-drawn line flourishes (SVG)  */}
                    <svg className="absolute -bottom-6 -left-6 w-24 h-24 text-accent-tattoo/40 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 100 100">
                      <path d="M10,80 Q30,10 50,70 T90,20" strokeLinecap="round"></path>
                      <circle cx="90" cy="20" fill="currentColor" r="3"></circle>
                    </svg>
                    <div className="bg-white p-6 shadow-sm mb-4">
                      <div className="flex items-center justify-between pb-3 mb-3">
                        <span className="font-label-caps text-xs text-accent-tattoo font-bold tracking-widest uppercase">ZINE ISSUE #03</span>
                        <span className="font-label-code text-[11px] text-ink-soft">EST. MARANDAHALLI</span>
                      </div>
                      <p className="font-heading-h3 text-xl sm:text-2xl font-bold text-black uppercase tracking-tight leading-snug">
                        "Where human skin transforms into permanent authentic art."
                      </p>
                    </div>
                    {/*  Quick Snapshot Card  */}
                    <div className="relative overflow-hidden bg-gradient-to-r from-purple-800 to-indigo-900 text-white p-4 rounded-xl shadow-md">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-accent-tattoo flex items-center justify-center text-white shrink-0 rounded-lg shadow-xs">
                          <span className="material-symbols-outlined text-xl">ink_pen</span>
                        </div>
                        <div>
                          <h4 className="font-heading-h3 text-sm font-bold">100% Bespoke Drafting</h4>
                          <p className="font-body-default text-xs text-purple-200">No recycled templates. Every piece is curated uniquely.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/*  Story & Core Pillars  */}
                <div className="lg:col-span-7 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 mb-space-xs">
                    <span className="w-3 h-3 bg-accent-tattoo"></span>
                    <span className="font-label-caps text-accent-tattoo uppercase tracking-widest text-xs font-bold">About Impressive Tattoo Studioz</span>
                  </div>
                  <h2 className="font-heading-h2 text-heading-h2-mobile sm:text-heading-h2 text-black font-bold uppercase tracking-tight mb-space-sm leading-tight">
                    Artistic Detail. Individual Vision. Pure Expression.
                  </h2>
                  <p className="font-body-default text-ink text-base sm:text-lg mb-space-md leading-relaxed">
                    Impressive Tattoo Studioz is dedicated to creative tattoo artistry and personalized designs. We focus on bringing individual ideas to life through artistic detail, creativity and attention to every design. Every line is deliberate, sterile, and tailored exclusively to the wearer's anatomy and voice.
                  </p>
                  {/*  4 Feature Zine Blocks  */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                    {/*  Block 1  */}
                    <div className="p-space-sm bg-bg-soft hover:bg-tint-tattoo transition-colors">
                      <div className="flex items-center gap-2 text-accent-tattoo mb-2">
                        <span className="material-symbols-outlined text-xl">sanitizer</span>
                        <h3 className="font-heading-h3 text-base font-bold text-black uppercase">100% Sterile Tools</h3>
                      </div>
                      <p className="font-body-default text-xs text-ink-soft leading-normal">Hospital-grade autoclave sterilization, single-use needle cartridges, and strict medical cleanliness.</p>
                    </div>
                    {/*  Block 2  */}
                    <div className="p-space-sm bg-bg-soft hover:bg-tint-tattoo transition-colors">
                      <div className="flex items-center gap-2 text-accent-tattoo mb-2">
                        <span className="material-symbols-outlined text-xl">forum</span>
                        <h3 className="font-heading-h3 text-base font-bold text-black uppercase">Custom Consultations</h3>
                      </div>
                      <p className="font-body-default text-xs text-ink-soft leading-normal">One-on-one deep discovery sessions to translate personal memories, symbols, and emotions into ink.</p>
                    </div>
                    {/*  Block 3  */}
                    <div className="p-space-sm bg-bg-soft hover:bg-tint-tattoo transition-colors">
                      <div className="flex items-center gap-2 text-accent-tattoo mb-2">
                        <span className="material-symbols-outlined text-xl">palette</span>
                        <h3 className="font-heading-h3 text-base font-bold text-black uppercase">Skin-Safe Organic Inks</h3>
                      </div>
                      <p className="font-body-default text-xs text-ink-soft leading-normal">Premium vegan and certified non-toxic organic pigment formulations tested for longevity and rich tone.</p>
                    </div>
                    {/*  Block 4  */}
                    <div className="p-space-sm bg-bg-soft hover:bg-tint-tattoo transition-colors">
                      <div className="flex items-center gap-2 text-accent-tattoo mb-2">
                        <span className="material-symbols-outlined text-xl">health_and_safety</span>
                        <h3 className="font-heading-h3 text-base font-bold text-black uppercase">Aftercare Guidance</h3>
                      </div>
                      <p className="font-body-default text-xs text-ink-soft leading-normal">Comprehensive post-session dressing kits, healing instructions, and check-in support for optimal retention.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/*  =========================================================================
       SECTION 3: OUR SERVICES (Horizontal Bold Numbered Brutalist Panels)
       =========================================================================  */}
          <section className="relative w-full bg-tint-tattoo py-space-xl md:py-space-section-desktop overflow-hidden" id="services">
            <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
              {/*  Section Header  */}
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-lg">
                <div>
                  <span className="font-label-code text-label-code text-accent-tattoo uppercase tracking-widest block mb-1">
                    CATALOGUE // 04 PILLARS
                  </span>
                  <h2 className="font-heading-h2 text-heading-h2-mobile sm:text-heading-h2 text-black font-bold uppercase tracking-tight">
                    Specialized Tattoo Services
                  </h2>
                </div>
                <p className="font-body-default text-ink text-sm sm:text-base max-w-md mt-2 md:mt-0">
                  Crafted with surgical precision and bespoke visual concepts for collectors across Tamil Nadu.
                </p>
              </div>
              {/*  4 High-Contrast Horizontal Numbered Panels  */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-sm">
                {/*  Panel 01  */}
                <div className="group relative bg-white p-space-md shadow-[4px_4px_0px_#0B0B0F] hover:shadow-[6px_6px_0px_#7C3AED] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between mb-space-sm">
                      <span className="font-hero-h1 text-5xl font-bold text-transparent [-webkit-text-stroke:2px_#7C3AED] group-hover:text-accent-tattoo transition-colors duration-200">
                        01
                      </span>
                      <span className="material-symbols-outlined text-ink-soft group-hover:text-accent-tattoo transition-colors">brush</span>
                    </div>
                    <h3 className="font-heading-h3 text-xl font-bold text-black uppercase mb-space-xs tracking-tight">
                      Custom Tattoo Designs
                    </h3>
                    <p className="font-body-default text-sm text-ink-soft leading-relaxed">
                      Personalized designs inspired by your ideas, personal narratives, cultural motifs, and aesthetic preferences. Tailored from initial pencil sketches to skin.
                    </p>
                  </div>
                  <div className="mt-space-md pt-space-xs flex items-center justify-between text-xs font-label-code uppercase tracking-wider text-black">
                    <span>Concept to Ink</span>
                    <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                  </div>
                </div>
                {/*  Panel 02  */}
                <div className="group relative bg-white p-space-md shadow-[4px_4px_0px_#0B0B0F] hover:shadow-[6px_6px_0px_#7C3AED] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between mb-space-sm">
                      <span className="font-hero-h1 text-5xl font-bold text-transparent [-webkit-text-stroke:2px_#0B0B0F] group-hover:text-black transition-colors duration-200">
                        02
                      </span>
                      <span className="material-symbols-outlined text-ink-soft group-hover:text-black transition-colors">tonality</span>
                    </div>
                    <h3 className="font-heading-h3 text-xl font-bold text-black uppercase mb-space-xs tracking-tight">
                      Black &amp; Grey Tattoos
                    </h3>
                    <p className="font-body-default text-sm text-ink-soft leading-relaxed">
                      Artistic black and grey tattoo masterpieces with fine gradient washes, detailed realistic shading, hyper-contrast portraits, and dramatic depth.
                    </p>
                  </div>
                  <div className="mt-space-md pt-space-xs flex items-center justify-between text-xs font-label-code uppercase tracking-wider text-black">
                    <span>Smooth Shading</span>
                    <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                  </div>
                </div>
                {/*  Panel 03  */}
                <div className="group relative bg-white p-space-md shadow-[4px_4px_0px_#0B0B0F] hover:shadow-[6px_6px_0px_#7C3AED] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between mb-space-sm">
                      <span className="font-hero-h1 text-5xl font-bold text-transparent [-webkit-text-stroke:2px_#7C3AED] group-hover:text-accent-tattoo transition-colors duration-200">
                        03
                      </span>
                      <span className="material-symbols-outlined text-ink-soft group-hover:text-accent-tattoo transition-colors">palette</span>
                    </div>
                    <h3 className="font-heading-h3 text-xl font-bold text-black uppercase mb-space-xs tracking-tight">
                      Color Tattoos
                    </h3>
                    <p className="font-body-default text-sm text-ink-soft leading-relaxed">
                      Vibrant, creative color-based tattoo artwork that stands out. High-saturation floral work, neotraditional colors, and watercolor accents that endure.
                    </p>
                  </div>
                  <div className="mt-space-md pt-space-xs flex items-center justify-between text-xs font-label-code uppercase tracking-wider text-black">
                    <span>Vivid Pigments</span>
                    <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                  </div>
                </div>
                {/*  Panel 04  */}
                <div className="group relative bg-white p-space-md shadow-[4px_4px_0px_#0B0B0F] hover:shadow-[6px_6px_0px_#7C3AED] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between mb-space-sm">
                      <span className="font-hero-h1 text-5xl font-bold text-transparent [-webkit-text-stroke:2px_#0B0B0F] group-hover:text-black transition-colors duration-200">
                        04
                      </span>
                      <span className="material-symbols-outlined text-ink-soft group-hover:text-black transition-colors">gesture</span>
                    </div>
                    <h3 className="font-heading-h3 text-xl font-bold text-black uppercase mb-space-xs tracking-tight">
                      Minimal &amp; Fine Line
                    </h3>
                    <p className="font-body-default text-sm text-ink-soft leading-relaxed">
                      Simple, elegant, discreet, and meaningful geometric tattoo designs. Single-needle precision for microscopic typography, botanicals, and sacred geometries.
                    </p>
                  </div>
                  <div className="mt-space-md pt-space-xs flex items-center justify-between text-xs font-label-code uppercase tracking-wider text-black">
                    <span>Micro Needle Precision</span>
                    <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/*  =========================================================================
       SECTION 4: MEET THE OWNER (Offset Purple Outline Frame Portrait)
       =========================================================================  */}
          <section className="relative w-full bg-white py-space-xl md:py-space-section-desktop overflow-hidden">
            <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
                {/*  Offset Framed Portrait  */}
                <div className="lg:col-span-5 relative order-2 lg:order-1 flex justify-center">
                  <div className="relative w-full max-w-sm">
                    {/*  Graphic Brutalist Offset Frame with Electric Purple Accent  */}
                    <div className="absolute -top-4 -left-4 w-full h-full bg-tint-tattoo shadow-[6px_6px_0px_#7C3AED] z-0 rounded-2xl"></div>
                    {/*  Floating Monospace Stamp  */}
                    <div className="absolute -bottom-4 -right-4 z-20 bg-accent-tattoo text-white px-4 py-2 font-label-code text-xs uppercase tracking-widest shadow-md rounded-lg">
                      Lead Artist // Vijay
                    </div>
                    {/*  The Portrait Canvas  */}
                    <div className="relative z-10 bg-[#000000] p-3 shadow-[0_0_25px_#00A3FE40] rounded-2xl border-2 border-[#FC1D95]">
                      <img alt="Impressive Tattoo Studioz Official Logo — Artist Vijay" className="w-full h-96 sm:h-[420px] object-cover rounded-xl" src="/images/tattoo-logo.jpg" />
                    </div>
                  </div>
                </div>
                {/*  Bio & Quote  */}
                <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start">
                  <div className="inline-flex items-center gap-2 mb-space-xs">
                    <span className="w-2.5 h-2.5 bg-accent-tattoo"></span>
                    <span className="font-label-caps text-ink-soft uppercase tracking-widest text-xs font-semibold">Artist Profile</span>
                  </div>
                  <h2 className="font-heading-h2 text-heading-h2-mobile sm:text-heading-h2 font-bold text-neutral-900 uppercase tracking-tight leading-tight mb-2">
                    Vijay
                  </h2>
                  <span className="font-label-code text-accent-tattoo text-sm font-semibold uppercase tracking-widest mb-space-md block">
                    Studio Owner &amp; Tattoo Artist
                  </span>
                  {/*  Blockquote with brutalist left highlight bar  */}
                  <div className="bg-purple-50/80 p-space-md mb-space-md rounded-xl border-l-4 border-accent-tattoo shadow-xs">
                    <p className="font-heading-h3 text-lg sm:text-xl font-medium text-neutral-900 italic leading-relaxed">
                      “Dedicated to creativity, artistic expression and personalized tattoo designs.”
                    </p>
                  </div>
                  <p className="font-body-default text-ink text-base sm:text-lg mb-space-md leading-relaxed">
                    With years of experience guiding collectors from their first modest piece to expansive full-sleeve compositions, Vijay blends classical artistic intuition with surgical hygiene standards. Every consultation begins with your story, ensuring your skin carries meaning that lasts a lifetime.
                  </p>
                  {/*  Interactive Action Link  */}
                  <a className="h-12 px-6 bg-accent-tattoo hover:bg-purple-700 text-white font-heading-h3 text-sm font-semibold inline-flex items-center justify-center shadow-lg shadow-purple-600/30 rounded-xl active:translate-x-0.5 active:translate-y-0.5 transition-all" href="https://wa.me/918760661182?text=Hi%20Vijay,%20I'd%20like%20to%20book%20a%20consultation%20for%20a%20tattoo" rel="noopener noreferrer" target="_blank">
                    <span className="material-symbols-outlined mr-2 text-lg">calendar_month</span>
                    <span>Book A Design Session With Vijay</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
          {/*  =========================================================================
       SECTION 5: STUDIO GALLERY (Tilted Masonry Grid)
       =========================================================================  */}
          <section className="relative w-full bg-bg-soft py-space-xl md:py-space-section-desktop overflow-hidden">
            <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
              {/*  Section Title & Filter Tags  */}
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-lg">
                <div>
                  <span className="font-label-code text-label-code text-accent-tattoo uppercase tracking-widest block mb-1">
                    ARCHIVE // WORK SAMPLES
                  </span>
                  <h2 className="font-heading-h2 text-heading-h2-mobile sm:text-heading-h2 font-bold text-black uppercase tracking-tight">
                    Studio Portfolio Gallery
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2 mt-4 md:mt-0 font-label-code text-xs uppercase">
                  <span className="px-3 py-1 bg-accent-tattoo text-white rounded-md shadow-xs font-semibold">Floral</span>
                  <span className="px-3 py-1 bg-white text-purple-950 rounded-md border border-purple-200 shadow-xs">Geometric</span>
                  <span className="px-3 py-1 bg-white text-purple-950 rounded-md border border-purple-200 shadow-xs">Realism</span>
                  <span className="px-3 py-1 bg-white text-purple-950 rounded-md border border-purple-200 shadow-xs">Script</span>
                </div>
              </div>
              {/*  Tilted Masonry Grid with 1-2 deg Rotations  */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md pt-2">
                {/*  Gallery Card 1: Floral (Rotated -1.5deg)  */}
                <div className="group relative bg-white p-3 shadow-md rounded-2xl border border-purple-200 rotate-[-1.5deg] hover:rotate-0 hover:scale-[1.02] transition-all duration-300">
                  <div className="relative overflow-hidden h-72 rounded-xl">
                    <img className="w-full h-full object-cover contrast-110 group-hover:scale-105 transition-all duration-500" data-alt="Intricate black and grey botanical floral tattoo on human forearm featuring blooming peonies and delicate leaves with subtle dot-work shading, studio lighting, sharp focus on skin texture, high visual contrast." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYsyNVg5nxKjPoxqLJtJBp5JDbX4H_wd75ipCg0anJVaLLt1Ux-xtjm93qnI5GlhYVAzw2ycgbM3PctFwQSQV-vvA9iIgjVd0Qcp4IrXeK9vnyg-R10RT8YAJf4Xr4ev8zFq3kwmBvGpwo1Aoc6AlAhKXzLlK8kHMkbABAn96YlXj4znxL1J39lPSmqJD6uR1XxFxLESUIQO2sVYdLsWpBH8LTo7RTIfwCbrkp_6k" />
                    <div className="absolute bottom-0 inset-x-0 bg-white/95 backdrop-blur-sm p-2.5 text-purple-950 border-t border-purple-200 flex justify-between items-center shadow-md">
                      <span className="font-heading-h3 text-xs font-bold uppercase">Floral Peony</span>
                      <span className="font-label-code text-[10px] text-accent-tattoo font-bold">DOTWORK</span>
                    </div>
                  </div>
                </div>
                {/*  Gallery Card 2: Geometric (Rotated +1.5deg)  */}
                <div className="group relative bg-white p-3 shadow-md rounded-2xl border border-purple-200 rotate-[1.5deg] hover:rotate-0 hover:scale-[1.02] transition-all duration-300">
                  <div className="relative overflow-hidden h-72 rounded-xl">
                    <img className="w-full h-full object-cover contrast-110 group-hover:scale-105 transition-all duration-500" data-alt="Complex sacred geometry tattoo on shoulder and upper arm with mandala concentric patterns, crisp ultra-fine lines, deep black linework, flawless symmetry, clean skin tone." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCH-Ukk99cjtxkM0fSw0mW8yrW-6JBUpadqsyrld5BQLLhJhI77M_C9PNj8lCaF_DUxCrryrCSHSyba7qeuxlIXoJFd30VLRczV_0yBtUY8gc7DLMf8_c7YPZZUovlOWJDMX1Mi3nQn6YnqoW-JkEBNWeEylBPwgzm-_6ZXVginLgpnydGRUvTusS7QUfAq3MzG6VYm-6-wv78XRrOZQ7DptZCemukYCY4z7Mtneo" />
                    <div className="absolute bottom-0 inset-x-0 bg-white/95 backdrop-blur-sm p-2.5 text-purple-950 border-t border-purple-200 flex justify-between items-center shadow-md">
                      <span className="font-heading-h3 text-xs font-bold uppercase">Mandala Geometry</span>
                      <span className="font-label-code text-[10px] text-accent-tattoo font-bold">FINE-LINE</span>
                    </div>
                  </div>
                </div>
                {/*  Gallery Card 3: Realism (Rotated -1deg)  */}
                <div className="group relative bg-white p-3 shadow-md rounded-2xl border border-purple-200 rotate-[-1deg] hover:rotate-0 hover:scale-[1.02] transition-all duration-300">
                  <div className="relative overflow-hidden h-72 rounded-xl">
                    <img className="w-full h-full object-cover contrast-110 group-hover:scale-105 transition-all duration-500" data-alt="Hyper-realistic animal lion portrait tattoo on bicep with intense expressive eyes, intricate fur textures rendered in soft black and grey gradients, masterful realism artwork." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHwHaFXqmlWDksoRHEi-N1b6b8i6w11Fl32A9sepP2HV1QfLqkMZih_GRf2hUVUwfFW5yQzTk9wW4B49MnM7V0xXZaTbIqLPx06crg75XW8EyOZF8viNTgw147l3Gp5EmlN--vTg9eqJMzwevgl2-aoU6mcTl5IMog1n3k7a_YQxxDl4CV3UiBcYtGHq9Irxn7wYgYClQqIRdIDRnvwZtS47BzAdFPNPJsLQ5eSz8" />
                    <div className="absolute bottom-0 inset-x-0 bg-white/95 backdrop-blur-sm p-2.5 text-purple-950 border-t border-purple-200 flex justify-between items-center shadow-md">
                      <span className="font-heading-h3 text-xs font-bold uppercase">Realistic Portrait</span>
                      <span className="font-label-code text-[10px] text-accent-tattoo font-bold">SHADING</span>
                    </div>
                  </div>
                </div>
                {/*  Gallery Card 4: Script & Minimal (Rotated +2deg)  */}
                <div className="group relative bg-white p-3 shadow-md rounded-2xl border border-purple-200 rotate-[2deg] hover:rotate-0 hover:scale-[1.02] transition-all duration-300">
                  <div className="relative overflow-hidden h-72 rounded-xl">
                    <img className="w-full h-full object-cover contrast-110 group-hover:scale-105 transition-all duration-500" data-alt="Delicate custom calligraphy script tattoo along the inner wrist and collarbone, micro typographic precision, elegant razor-sharp strokes in pitch black pigment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_MJnozUASiUuAXWqSCtbi63N_hrBsvMciiuHaipNx_CMdMh-OimvsG-3BIMK6B3Ay94QSxpmEAA8nEFMWDjcLw8MoAMum5TRgGhjItBlgjZDZA4E0_eXtFhllIo4QWTux6sdOt7ridEvz8BuKOxFRoLuDqGg1xMrAQjSXo7Z2kNSovDEHELRSVOivQlivs7nOVrGGlSdiEpucc-_a0SjldWt0d_jarEyhugfNe5w" />
                    <div className="absolute bottom-0 inset-x-0 bg-white/95 backdrop-blur-sm p-2.5 text-purple-950 border-t border-purple-200 flex justify-between items-center shadow-md">
                      <span className="font-heading-h3 text-xs font-bold uppercase">Custom Script</span>
                      <span className="font-label-code text-[10px] text-accent-tattoo font-bold">MICRO-NEEDLE</span>
                    </div>
                  </div>
                </div>
              </div>
              {/*  Studio Walkthrough Sub-banner  */}
              <div className="mt-space-lg p-space-sm bg-gradient-to-r from-purple-800 via-indigo-900 to-purple-800 text-white rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-emerald-400 rounded-full animate-ping"></span>
                  <span className="font-label-code text-xs uppercase tracking-wider">Accepting New Custom Projects • Walk-Ins Welcome Based on Schedule</span>
                </div>
                <a className="text-purple-200 hover:text-white hover:underline font-label-code text-xs uppercase tracking-widest flex items-center gap-1 font-bold" href="https://instagram.com/impressive_tattoo_studioz" rel="noopener noreferrer" target="_blank">
                  <span>View 120+ Posts on Instagram</span>
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                </a>
              </div>
            </div>
          </section>
          {/*  =========================================================================
       SECTION 6: CONNECT WITH US (Die-Cut Sticker CTA Badge)
       =========================================================================  */}
          <section className="relative w-full bg-white py-space-xl md:py-space-section-desktop overflow-hidden">
            {/*  Diagonal background flourish  */}
            <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 relative">
              {/*  Big Die-Cut Sticker Card Container  */}
              <div className="relative bg-tint-tattoo p-6 sm:p-12 lg:p-16 shadow-xl rounded-3xl border border-purple-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/*  Background giant stroke text stamp  */}
                <div className="absolute -right-8 -bottom-10 pointer-events-none select-none font-hero-h1 text-[120px] sm:text-[180px] font-bold text-transparent [-webkit-text-stroke:2px_rgba(124,58,237,0.15)] leading-none uppercase">
                  INK
                </div>
                <div className="relative z-10 lg:col-span-7">
                  {/*  Stamp Tag  */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent-tattoo text-white font-label-code text-xs uppercase tracking-widest mb-space-sm shadow-sm rounded-lg">
                    <span className="material-symbols-outlined text-purple-200 text-sm">alternate_email</span>
                    <span>@impressive_tattoo_studioz</span>
                  </div>
                  <h2 className="font-heading-h2 text-heading-h2-mobile sm:text-heading-h2 font-bold text-neutral-900 uppercase tracking-tight leading-tight mb-space-sm">
                    Have a tattoo idea? Connect with our studio to discuss your design.
                  </h2>
                  <p className="font-body-default text-ink text-base sm:text-lg mb-space-lg leading-relaxed">
                    Send us your reference images, sketches, or abstract thoughts. Vijay will personally review your placement, skin tone, scale, and provide estimated session timings and honest artistic feedback.
                  </p>
                  {/*  Action Buttons Group  */}
                  <div className="flex flex-wrap items-center gap-space-sm">
                    <a className="h-12 px-8 bg-accent-tattoo hover:bg-purple-700 text-white font-heading-h3 text-sm font-semibold inline-flex items-center justify-center shadow-lg shadow-purple-600/30 rounded-xl active:translate-x-0.5 active:translate-y-0.5 transition-all" href="https://wa.me/918760661182?text=Hi%20Vijay,%20I'd%20like%20to%20discuss%20a%20tattoo%20idea" rel="noopener noreferrer" target="_blank">
                      <span className="material-symbols-outlined mr-2 text-lg">chat</span>
                      <span>Start WhatsApp Consultation (+91 8760661182)</span>
                    </a>
                    <a className="h-12 px-6 bg-white hover:bg-purple-50 text-purple-900 border-2 border-purple-600 font-heading-h3 text-sm font-semibold inline-flex items-center justify-center shadow-sm rounded-xl active:translate-x-0.5 active:translate-y-0.5 transition-all" href="https://instagram.com/impressive_tattoo_studioz" rel="noopener noreferrer" target="_blank">
                      <span className="material-symbols-outlined mr-2 text-lg">photo_camera</span>
                      <span>Follow on Instagram</span>
                    </a>
                  </div>
                {/*  Studio Physical Footnote  */}
                <a
                  href="https://share.google/I35DIlkBCUuEYmqlB"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-space-lg pt-space-sm inline-flex items-center gap-2 text-ink-soft hover:text-accent-tattoo text-xs font-label-code uppercase tracking-wider transition-colors"
                >
                  <span className="material-symbols-outlined text-sm text-accent-tattoo">pin_drop</span>
                  <span className="underline underline-offset-4">Near Impressive Tattoo Studio, Vellchandai Road, 4-Road, Marandahalli (Open Map)</span>
                </a>
              </div>
              <div className="relative z-10 lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border-4 border-white shadow-xl aspect-[4/3] bg-purple-100">
                  <img
                    src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=900&q=80"
                    alt="Tattoo Studio and Tattoo Artwork"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
        </div>
      </section>

      {/* Tattoo Design & Customer Consent */}
      <section className="relative w-full bg-[#0B0B0F] text-white py-16 sm:py-24 overflow-hidden border-t border-white/10" id="customer-consent">
        <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-label-code font-bold uppercase tracking-wider text-[#00A3FE] mb-4">
              <span>Safety • Quality • Transparency</span>
            </div>
            <h2 className="font-heading-h2 text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Tattoo Design &amp; Customer Consent
            </h2>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-3">
              We offer a wide range of tattoo designs and styles, including traditional, modern, custom and personalized tattoos.
            </p>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-8">
              Customers can browse our tattoo designs, select their preferred artwork, and discuss any modifications with our tattoo artist.
            </p>

            <h3 className="font-heading-h3 text-lg sm:text-xl font-bold text-white mb-4">
              Customer Approval Process
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 mb-8">
              {[
                "Browse and select your preferred tattoo design.",
                "Discuss the design, size, colour and placement with our tattoo artist.",
                "We will show you the final tattoo design before starting.",
                "Review and approve the final design.",
                "Tattooing will begin only after receiving your confirmation and consent.",
              ].map((step, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white/5 border border-white/10 p-4 flex flex-col gap-2"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#FC1D95] text-white font-label-code text-xs font-bold flex items-center justify-center">
                    0{idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#FC1D95]/15 border border-[#FC1D95]/40 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-white font-medium">
                <strong className="text-[#FC1D95] uppercase font-label-code mr-1.5">Important:</strong>
                We will not proceed with tattooing until the customer has reviewed and approved the final design.
              </p>
              <span className="text-xs font-label-code text-[#00A3FE] font-bold shrink-0">
                Customer satisfaction, safety &amp; quality first
              </span>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        title="Tattoo & Piercing Studio FAQs"
        subtitle="Safety, hygiene, custom designs, and booking details for Impressive Tattoo Studioz by Vijay."
        faqs={[
          {
            question: "Are your tattoo needles and equipment 100% sterile?",
            answer: "Yes. We use single-use, sealed sterile needles for every client, medical-grade autoclave sterilization, and certified vegan-friendly inks.",
          },
          {
            question: "Can I bring my own custom tattoo design or get a cover-up?",
            answer: "Absolutely! Artist Vijay specializes in custom portrait, geometric, minimalist, and cover-up tattoos tailored to your skin tone and placement.",
          },
          {
            question: "How do I book a tattoo or piercing session?",
            answer: "You can message us on WhatsApp at +91 87606 61182 or walk in at Vellichandai Road, 4-Road Junction, Marandahalli.",
          },
          {
            question: "Do you provide aftercare instructions?",
            answer: "Yes, every client receives a complete aftercare guide and healing balm recommendations to keep your tattoo crisp and vibrant.",
          },
          {
            question: "Can you cover up an old or faded tattoo?",
            answer: "Yes, artist Vijay specializes in designing custom cover-up tattoos that seamlessly transform old ink into new artwork.",
          },
          {
            question: "What tattoo styles do you specialize in?",
            answer: "We do realism portraits, geometric & mandala art, minimalist fine-line tattoos, script lettering, and traditional sleeve work.",
          },
          {
            question: "How is tattoo pricing calculated?",
            answer: "Pricing depends on size, detail, and placement. Share your reference image on WhatsApp for a free, transparent estimate.",
          },
          {
            question: "Do you offer ear and nose piercings?",
            answer: "Yes, we perform hygienic, sterile ear, nose, and body piercings using medical-grade studs.",
          },
        ]}
      />
    </div >
      </main >
      <WhatsAppButton />
      <Footer />
    </>
  );
}
