import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CctvHeroBanner from "@/components/CctvHeroBanner";
import CctvProjectsGallery from "@/components/CctvProjectsGallery";
import CctvCatalogSection from "@/components/CctvCatalogSection";
import FaqSection from "@/components/FaqSection";
import CctvAllServicesSector from "@/components/CctvAllServicesSector";

export const metadata: Metadata = {
  title: "Best Camera & CCTV Service in Marandahalli, Dharmapuri & Palacode | TN29",
  description:
    "Best camera & CCTV service in Marandahalli, Dharmapuri, and Palacode. 4K CCTV installation, Solar 4G cameras, repair, AMC & wedding photography by TN29.",
  keywords: [
    "Best Camera Service in Marandahalli",
    "Best Camera Service in Dharmapuri",
    "Best Camera Service in Palacode",
    "CCTV Installation in Marandahalli",
    "CCTV Installation in Dharmapuri",
    "CCTV Installation in Palacode",
    "CCTV Repair in Marandahalli",
    "Solar Camera Installation Dharmapuri",
    "Camera Shop Near Me",
  ],
  openGraph: {
    type: "website",
    siteName: "TN29 Computers & Multi-Studio Hub",
    title: "Best Camera & CCTV Service in Marandahalli, Dharmapuri & Palacode | TN29",
    description:
      "Best camera & CCTV service in Marandahalli, Dharmapuri, and Palacode. 4K CCTV installation, Solar 4G cameras, repair, AMC & wedding photography by TN29.",
    url: "/camera",
    images: [
      {
        url: "https://images.openai.com/static-rsc-4/SMbhe8UEu7DCzm24UhAODMcazLSMy1_VZiSGJUq91b3Zd0qcl8LxOpKIEkcRVxpXwJQtuZ5g_TwVouC1K32C8H375BpFpJPFXGGqI2JcJmfqYFaA4yAdl7KHcGGooO-HrdyTUpW22m-wqtmjCkbM4cRItG8Ypvf2MmOSLxgTIvw?purpose=inline",
        width: 1200,
        height: 630,
        alt: "TN29 Computers CCTV Solutions",
      },
    ],
  },
};

export default function CameraPage() {
  return (
    <>
      <Navbar />
      <main className="w-full pt-20 bg-bg-soft min-h-screen">
        <div className="flex flex-col w-full">
          {/* High-Impact Hero Slider Banner Section (Inspired by Surveillance Dark Theme) */}
          <CctvHeroBanner />

          {/* All Industry Security Sectors: Agriculture, Construction, Home Safety, Retail, Industry */}
          <CctvAllServicesSector />

          {/* Real Security Projects & Installation Portfolio (Matching Project Showcase) */}
          <CctvProjectsGallery />

          
{/*  SECTION 2: ABOUT OUR CAMERA BUSINESS - GLASS PANEL ON SHIELD  */}
<section className="relative w-full py-space-section-mobile sm:py-space-section-desktop bg-surface overflow-hidden">
{/*  Architectural Watermark Shield (from TN29 Brand Shield)  */}
<div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 pointer-events-none opacity-[0.06] text-black">
<svg fill="currentColor" height="780" viewBox="0 0 100 115" width="680">
<path d="M50 0 L100 20 C100 70, 70 105, 50 115 C30 105, 0 70, 0 20 Z"></path>
</svg>
</div>
<div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-center">
{/*  Left: Image Showcase with Tech Lens Framing  */}
<div className="lg:col-span-5 order-2 lg:order-1 relative">
<div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-tint-camera">
<img className="w-full h-[420px] object-cover" data-alt="CCTV security system technician wearing professional blue workwear configuring a modern multi-screen video surveillance control wall with camera feeds in a tech hub environment" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIeBSm9xh9f69_6FfWtR-I-weE8zTvNCxrIINGC1Ys3CYzKcXFc85tuWau96-9Fb0E3qSrDZ4kaFTUStSc9mjUEUBPAjq6Kk6ZYdwOqwwuGz6hgNHlTPiN7UigmrknoKD4zShe7gXI1uMDuZPpilfmd8btTBDe2UVZEDmzaXLkJ6zFK43a0sTjWDo64C2NS0WD_rb4bgj7AU6chuJwlLB7e-1TpDMR957cFSMWvC8" />
<div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
<div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-surface/90 backdrop-blur-md border border-border shadow-lg">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-lens-blue/10 text-lens-blue flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[24px]">verified_user</span>
</div>
<div>
<div className="font-heading-h3 text-base font-bold text-ink">Certified Security Engineers</div>
<div className="font-body-default text-xs text-ink-soft">Marandahalli &amp; Dharmapuri District Coverage</div>
</div>
</div>
</div>
</div>
</div>
{/*  Right: Glassmorphism Shield Panel  */}
<div className="lg:col-span-7 order-1 lg:order-2">
{/*  Glass Card  */}
<div className="relative rounded-2xl bg-surface/85 backdrop-blur-xl border border-border p-space-md sm:p-space-lg shadow-xl relative overflow-hidden">
{/*  Orange & Blue subtle top accent line  */}
<div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-orange via-lens-blue to-brand-yellow"></div>
<div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-tint-camera font-label-code text-label-code text-lens-blue uppercase mb-space-sm font-semibold">
<span className="material-symbols-outlined text-[16px]">security</span>
<span>ABOUT TN29 SECURITY DIV.</span>
</div>
<h2 className="font-heading-h2 text-heading-h2-mobile sm:text-heading-h2 font-bold text-ink tracking-tight mb-space-sm">
              Engineered Protection for What Matters Most
            </h2>
<p className="font-body-default text-body-default-mobile sm:text-body-default text-ink mb-space-md leading-relaxed">
              At TN29 Computers, we provide CCTV camera solutions designed to make security simple and reliable. From selecting the right cameras to installation and ongoing support, our team is committed to delivering quality service.
            </p>
{/*  4 Structured Feature Points (Technical Grid)  */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
<div className="p-4 rounded-xl bg-tint-camera/60 border border-lens-blue/15 hover:bg-tint-camera transition-all">
<div className="flex items-center gap-2 text-lens-blue mb-1 font-heading-h3 text-base font-bold">
<span className="material-symbols-outlined text-[20px]">videocam</span>
<span>HD / IP Surveillance</span>
</div>
<p className="font-body-default text-xs text-ink-soft">Crystal-clear 1080p to 4K resolution with robust digital compression and zero latency.</p>
</div>
<div className="p-4 rounded-xl bg-tint-camera/60 border border-lens-blue/15 hover:bg-tint-camera transition-all">
<div className="flex items-center gap-2 text-lens-blue mb-1 font-heading-h3 text-base font-bold">
<span className="material-symbols-outlined text-[20px]">night_sight_max</span>
<span>Night Vision &amp; PTZ</span>
</div>
<p className="font-body-default text-xs text-ink-soft">Full-color night vision and 360-degree motorized pan-tilt-zoom for wide perimeters.</p>
</div>
<div className="p-4 rounded-xl bg-tint-camera/60 border border-lens-blue/15 hover:bg-tint-camera transition-all">
<div className="flex items-center gap-2 text-lens-blue mb-1 font-heading-h3 text-base font-bold">
<span className="material-symbols-outlined text-[20px]">phone_iphone</span>
<span>Mobile Remote Viewing</span>
</div>
<p className="font-body-default text-xs text-ink-soft">Live remote camera feed on your Android or iPhone from anywhere across the globe.</p>
</div>
<div className="p-4 rounded-xl bg-tint-camera/60 border border-lens-blue/15 hover:bg-tint-camera transition-all">
<div className="flex items-center gap-2 text-lens-blue mb-1 font-heading-h3 text-base font-bold">
<span className="material-symbols-outlined text-[20px]">verified</span>
<span>Warranty &amp; AMC Support</span>
</div>
<p className="font-body-default text-xs text-ink-soft">Comprehensive warranty, scheduled maintenance, and priority technician dispatched.</p>
</div>
</div>
{/*  Bottom Assurance Strip  */}
<div className="mt-space-md pt-4 border-t border-border flex items-center justify-between text-xs font-label-code text-ink-soft">
<span className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px] text-brand-orange">location_on</span>
                Marandahalli Vellchandai 4-Road Base
              </span>
<span className="text-lens-blue font-semibold">ISO-Standard Deployments</span>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  SECTION 3: OUR SERVICES - TERMINAL PANELS STYLE  */}
<section className="relative w-full py-space-section-mobile sm:py-space-section-desktop bg-bg-soft" id="services-terminal">
<div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
{/*  Section Header  */}
<div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-sm mb-space-xl">
<div>
<div className="font-label-code text-label-code text-lens-blue uppercase tracking-widest font-semibold mb-2">
            // OPERATIONAL PROTOCOLS &amp; SERVICES
          </div>
<h2 className="font-heading-h2 text-heading-h2-mobile sm:text-heading-h2 font-bold text-ink tracking-tight">
            Specialized Security Capabilities
          </h2>
</div>
<p className="font-body-default text-sm text-ink-soft max-w-md">
          Execute end-to-end optical protection with precision engineering. From hardware supply to turnkey perimeter cabling.
        </p>
</div>
{/*  4 Monospace Terminal Console Panels  */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-desktop">
{/*  Terminal 01: CCTV Camera Sales  */}
<div className="rounded-xl bg-surface border border-border hover:border-lens-blue shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group">
{/*  macOS / Linux Window Header Bar  */}
<div className="px-4 py-3 bg-surface-container-low border-b border-border flex items-center justify-between">
<div className="flex items-center gap-2">
<div className="w-3 h-3 rounded-full bg-status-rec/80"></div>
<div className="w-3 h-3 rounded-full bg-brand-yellow"></div>
<div className="w-3 h-3 rounded-full bg-whatsapp-green"></div>
<span className="ml-2 font-label-code text-xs text-ink-soft">terminal_01:~$ sales.init</span>
</div>
<span className="font-label-code text-label-code font-bold text-lens-blue px-2 py-0.5 rounded bg-lens-blue/10">01 / SALES</span>
</div>
{/*  Terminal Body  */}
<div className="p-space-md flex-1 flex flex-col justify-between">
<div>
<div className="font-label-code text-xs text-ink-soft mb-2">cmd_arg: --category [Dome, Bullet, PTZ, WiFi]</div>
<h3 className="font-heading-h3 text-xl font-bold text-ink mb-space-xs flex items-center gap-2">
<span className="text-lens-blue material-symbols-outlined text-[24px]">storefront</span>
                CCTV Camera Sales
              </h3>
<p className="font-body-default text-body-default-mobile text-ink-soft mb-space-md leading-relaxed">
                Different types of security cameras for homes, shops, offices and commercial spaces. Featuring high-grade Sony sensors, weatherproof metallic chassis, and wide-angle optical zoom.
              </p>
{/*  Tag Pills  */}
<div className="flex flex-wrap gap-1.5 mb-space-md font-label-code text-xs">
<span className="px-2.5 py-1 rounded bg-surface-container-low text-ink font-medium">Indoor Dome</span>
<span className="px-2.5 py-1 rounded bg-surface-container-low text-ink font-medium">Outdoor Bullet IP67</span>
<span className="px-2.5 py-1 rounded bg-surface-container-low text-ink font-medium">360° Smart WiFi</span>
<span className="px-2.5 py-1 rounded bg-tint-camera text-lens-blue font-medium">4K NVR Bundles</span>
</div>
</div>
{/*  Terminal Output Line  */}
<div className="pt-3 border-t border-border flex items-center justify-between font-label-code text-xs text-lens-blue">
<span>&gt; stock: AVAILABLE ON DEMAND</span>
<a className="hover:underline flex items-center gap-1 font-semibold text-brand-orange" href="tel:+916374904387">
                Inquire Rates <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
</a>
</div>
</div>
</div>
{/*  Terminal 02: New Camera Installation  */}
<div className="rounded-xl bg-surface border border-border hover:border-lens-blue shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group">
{/*  macOS / Linux Window Header Bar  */}
<div className="px-4 py-3 bg-surface-container-low border-b border-border flex items-center justify-between">
<div className="flex items-center gap-2">
<div className="w-3 h-3 rounded-full bg-status-rec/80"></div>
<div className="w-3 h-3 rounded-full bg-brand-yellow"></div>
<div className="w-3 h-3 rounded-full bg-whatsapp-green"></div>
<span className="ml-2 font-label-code text-xs text-ink-soft">terminal_02:~$ install.exec</span>
</div>
<span className="font-label-code text-label-code font-bold text-lens-blue px-2 py-0.5 rounded bg-lens-blue/10">02 / DEPLOY</span>
</div>
{/*  Terminal Body  */}
<div className="p-space-md flex-1 flex flex-col justify-between">
<div>
<div className="font-label-code text-xs text-ink-soft mb-2">cmd_arg: --survey [Property-Layout, Angles]</div>
<h3 className="font-heading-h3 text-xl font-bold text-ink mb-space-xs flex items-center gap-2">
<span className="text-lens-blue material-symbols-outlined text-[24px]">construction</span>
                New Camera Installation
              </h3>
<p className="font-body-default text-body-default-mobile text-ink-soft mb-space-md leading-relaxed">
                Professional camera installation and setup based on your property requirements and layout planning. We eliminate blind spots, configure motion triggers, and conceal clean cabling.
              </p>
{/*  Tag Pills  */}
<div className="flex flex-wrap gap-1.5 mb-space-md font-label-code text-xs">
<span className="px-2.5 py-1 rounded bg-surface-container-low text-ink font-medium">Site Architecture Survey</span>
<span className="px-2.5 py-1 rounded bg-surface-container-low text-ink font-medium">Concealed Conduit Cabling</span>
<span className="px-2.5 py-1 rounded bg-surface-container-low text-ink font-medium">App Remote Setup</span>
</div>
</div>
{/*  Terminal Output Line  */}
<div className="pt-3 border-t border-border flex items-center justify-between font-label-code text-xs text-lens-blue">
<span>&gt; timeline: 24HR DEPLOYMENT</span>
<a className="hover:underline flex items-center gap-1 font-semibold text-brand-orange" href="tel:+916374904387">
                Book Site Survey <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
</a>
</div>
</div>
</div>
{/*  Terminal 03: Camera Accessories  */}
<div className="rounded-xl bg-surface border border-border hover:border-lens-blue shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group">
{/*  macOS / Linux Window Header Bar  */}
<div className="px-4 py-3 bg-surface-container-low border-b border-border flex items-center justify-between">
<div className="flex items-center gap-2">
<div className="w-3 h-3 rounded-full bg-status-rec/80"></div>
<div className="w-3 h-3 rounded-full bg-brand-yellow"></div>
<div className="w-3 h-3 rounded-full bg-whatsapp-green"></div>
<span className="ml-2 font-label-code text-xs text-ink-soft">terminal_03:~$ hardware.link</span>
</div>
<span className="font-label-code text-label-code font-bold text-lens-blue px-2 py-0.5 rounded bg-lens-blue/10">03 / HARDWARE</span>
</div>
{/*  Terminal Body  */}
<div className="p-space-md flex-1 flex flex-col justify-between">
<div>
<div className="font-label-code text-xs text-ink-soft mb-2">cmd_arg: --components [DVR, NVR, PoE, Storage]</div>
<h3 className="font-heading-h3 text-xl font-bold text-ink mb-space-xs flex items-center gap-2">
<span className="text-lens-blue material-symbols-outlined text-[24px]">memory</span>
                Camera Accessories
              </h3>
<p className="font-body-default text-body-default-mobile text-ink-soft mb-space-md leading-relaxed">
                CCTV cables, DVR, NVR, storage devices, power supplies and related security accessories. High endurance WD Purple hard drives, copper Cat6 cabling, and smart PoE switches.
              </p>
{/*  Tag Pills  */}
<div className="flex flex-wrap gap-1.5 mb-space-md font-label-code text-xs">
<span className="px-2.5 py-1 rounded bg-surface-container-low text-ink font-medium">Surveillance HDDs (1TB - 8TB)</span>
<span className="px-2.5 py-1 rounded bg-surface-container-low text-ink font-medium">4/8/16-Ch DVR &amp; NVR</span>
<span className="px-2.5 py-1 rounded bg-surface-container-low text-ink font-medium">SMPS Power Hubs</span>
</div>
</div>
{/*  Terminal Output Line  */}
<div className="pt-3 border-t border-border flex items-center justify-between font-label-code text-xs text-lens-blue">
<span>&gt; tier: GENUINE BRAND GUARANTEED</span>
<a className="hover:underline flex items-center gap-1 font-semibold text-brand-orange" href="tel:+916374904387">
                View Parts List <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
</a>
</div>
</div>
</div>
{/*  Terminal 04: Camera Repair & Maintenance  */}
<div className="rounded-xl bg-surface border border-border hover:border-lens-blue shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group">
{/*  macOS / Linux Window Header Bar  */}
<div className="px-4 py-3 bg-surface-container-low border-b border-border flex items-center justify-between">
<div className="flex items-center gap-2">
<div className="w-3 h-3 rounded-full bg-status-rec/80"></div>
<div className="w-3 h-3 rounded-full bg-brand-yellow"></div>
<div className="w-3 h-3 rounded-full bg-whatsapp-green"></div>
<span className="ml-2 font-label-code text-xs text-ink-soft">terminal_04:~$ amc.diagnostics</span>
</div>
<span className="font-label-code text-label-code font-bold text-lens-blue px-2 py-0.5 rounded bg-lens-blue/10">04 / SUPPORT</span>
</div>
{/*  Terminal Body  */}
<div className="p-space-md flex-1 flex flex-col justify-between">
<div>
<div className="font-label-code text-xs text-ink-soft mb-2">cmd_arg: --mode [Troubleshoot, Replace, AMC]</div>
<h3 className="font-heading-h3 text-xl font-bold text-ink mb-space-xs flex items-center gap-2">
<span className="text-lens-blue material-symbols-outlined text-[24px]">build</span>
                Camera Repair &amp; Maintenance
              </h3>
<p className="font-body-default text-body-default-mobile text-ink-soft mb-space-md leading-relaxed">
                Troubleshooting, maintenance and technical assistance for existing camera systems. We fix flickering feeds, video loss errors, recording corruptions, and network offline status.
              </p>
{/*  Tag Pills  */}
<div className="flex flex-wrap gap-1.5 mb-space-md font-label-code text-xs">
<span className="px-2.5 py-1 rounded bg-surface-container-low text-ink font-medium">BNC/Connector Replacement</span>
<span className="px-2.5 py-1 rounded bg-surface-container-low text-ink font-medium">Network Offline Resolving</span>
<span className="px-2.5 py-1 rounded bg-surface-container-low text-ink font-medium">Annual Maintenance Contract</span>
</div>
</div>
{/*  Terminal Output Line  */}
<div className="pt-3 border-t border-border flex items-center justify-between font-label-code text-xs text-lens-blue">
<span>&gt; support: ONSITE MARANDAHALLI</span>
<a className="hover:underline flex items-center gap-1 font-semibold text-brand-orange" href="tel:+916374904387">
                Call Technician <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
</a>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  SECTION 4: MEET OUR TEAM - INTERACTIVE ORG CHART / HIERARCHY  */}
<section className="relative w-full py-space-section-mobile sm:py-space-section-desktop bg-surface overflow-hidden">
<div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
{/*  Section Header  */}
<div className="text-center max-w-2xl mx-auto mb-space-xl">
<div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-tint-camera font-label-code text-label-code text-lens-blue font-semibold uppercase mb-space-xs">
<span className="material-symbols-outlined text-[15px]">badge</span>
          SECURITY OPERATIONS CREW
        </div>
<h2 className="font-heading-h2 text-heading-h2-mobile sm:text-heading-h2 font-bold text-ink tracking-tight mb-space-xs">
          Meet Our Team
        </h2>
<p className="font-body-default text-body-default-mobile text-ink-soft">
          Our dedicated team works together to provide quality CCTV installation and customer service.
        </p>
</div>
{/*  Org Chart Layout  */}
<div className="flex flex-col items-center">
{/*  Business Owner Node (Apex Node)  */}
<div className="relative z-10 w-full max-w-lg">
<div className="p-6 rounded-2xl bg-surface border-2 border-lens-blue shadow-xl shadow-lens-blue/15 flex items-center gap-5 sm:gap-6 relative group hover:-translate-y-1 transition-all">
{/*  Owner Badge Pill  */}
<div className="absolute -top-3.5 left-6 px-3.5 py-1 rounded-full bg-gradient-to-r from-brand-orange to-amber-500 text-white font-label-code text-xs font-bold uppercase tracking-wider shadow-md flex items-center gap-1.5">
  <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
  Business Owner &amp; Lead
</div>
{/*  Circular Photo with Blue Ring  */}
<div className="relative shrink-0">
  <div className="w-24 h-24 rounded-full border-4 border-lens-blue/40 p-1 group-hover:border-lens-blue transition-colors shadow-md overflow-hidden bg-lens-blue/5">
    <img
      className="w-full h-full rounded-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
      data-alt="Barath M, Founder & Security Specialist of TN29 Computers"
      alt="Barath M, Founder of TN29 Computers"
      src="/images/barath.jpg"
    />
  </div>
  <span className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-status-rec border-2 border-surface flex items-center justify-center text-white shadow-sm" title="Active Supervisor">
    <span className="material-symbols-outlined text-[12px]">verified</span>
  </span>
</div>
{/*  Meta  */}
<div>
  <div className="flex items-center gap-2">
    <div className="font-heading-h3 text-xl sm:text-2xl font-bold text-ink">Barath M</div>
    <span className="px-2 py-0.5 rounded text-[10px] font-label-code bg-lens-blue/10 text-lens-blue font-bold uppercase tracking-wider">
      Lead
    </span>
  </div>
  <div className="font-label-code text-xs text-lens-blue font-semibold tracking-wide uppercase mt-0.5">
    Founder &amp; Security Specialist
  </div>
  <p className="font-body-default text-xs text-ink-soft mt-1.5 leading-relaxed">
    Directing surveillance architecture, optical camera hardware selection, and institutional deployment across Marandahalli &amp; Dharmapuri Dt.
  </p>
</div>
</div>
</div>
{/*  Connecting Tree Vector (Desk & Mobile Compatible)  */}
<div className="w-full max-w-[800px] h-12 flex flex-col items-center justify-start pointer-events-none">
{/*  Central drop stem  */}
<div className="w-0.5 h-6 bg-lens-blue/40"></div>
{/*  Horizontal distributor bar  */}
<div className="w-3/4 h-0.5 bg-lens-blue/40 hidden md:block"></div>
</div>
{/*  4 Team Members Node Grid  */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter w-full">
{/*  Member 1: Praveen Kumar  */}
<div className="rounded-xl bg-bg-soft border border-border p-5 text-center flex flex-col items-center hover:border-lens-blue/40 hover:bg-surface shadow-sm hover:shadow-md transition-all group">
<div className="w-16 h-16 rounded-full border-2 border-lens-blue/40 p-1 mb-3 group-hover:border-lens-blue transition-colors relative">
<img className="w-full h-full rounded-full object-cover" data-alt="Portrait photo of Praveen Kumar, senior technician at TN29 Computers, friendly professional expression, clean lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEvQoW9t2_HsL6spyE2UH-44uGoKY1Qbwq8vOLbBIApKvrkObrTjyzCxbX6yx7wUGGlq7Gr06edW1IbVkHwaDjZpHK1H6T60Fl3VVOQ3XMhrI0V5ijcO_-fn0-ALX1PUmLIKrs0q-mv-5lgV_ZKfZSElZ-DUUg1MgW6chbCJ93TgBQYt3NXgmNclPmFIfpB_Fnip371fcS7O-FpiXrEXyxUjUFgXHJbRkUz6N86mA" />
</div>
<div className="font-heading-h3 text-base font-bold text-ink">Praveen Kumar</div>
<div className="font-label-code text-xs text-lens-blue font-medium uppercase mt-0.5">Senior Technician</div>
<p className="font-body-default text-xs text-ink-soft mt-2">
              Advanced sensor calibrations, PTZ setups, and multi-channel system debugging.
            </p>
</div>
{/*  Member 2: Sivanasan  */}
<div className="rounded-xl bg-bg-soft border border-border p-5 text-center flex flex-col items-center hover:border-lens-blue/40 hover:bg-surface shadow-sm hover:shadow-md transition-all group">
<div className="w-16 h-16 rounded-full border-2 border-lens-blue/40 p-1 mb-3 group-hover:border-lens-blue transition-colors relative">
<img className="w-full h-full rounded-full object-cover" data-alt="Portrait photo of Sivanasan, system engineer at TN29 Computers, technical focus, modern smart casual attire" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDP2taW-itPRcMUfgkFAU-XFlXE0PYMmCP7jj3czzgtW4jP1h73M2xeTPc2wsFKjPd9Rq0jHBrYlZQkWjtz8Z-al70q8poclFPvhH_N8tZSmnA4E4ZPusWKxpABcqo-8BL2uE-4llOqgC--eGAU25R0ZllgKVdiyvWWtazzxOAmv96gczdjqsTz3zgcfbImgBtSiRLhDtHCIskrX5zxmLm49DogozSJeiyE_NG6Epo" />
</div>
<div className="font-heading-h3 text-base font-bold text-ink">Sivanasan</div>
<div className="font-label-code text-xs text-lens-blue font-medium uppercase mt-0.5">System Engineer</div>
<p className="font-body-default text-xs text-ink-soft mt-2">
              Network switches, cloud DNS configurations, and IP surveillance routing.
            </p>
</div>
{/*  Member 3: Thilak  */}
<div className="rounded-xl bg-bg-soft border border-border p-5 text-center flex flex-col items-center hover:border-lens-blue/40 hover:bg-surface shadow-sm hover:shadow-md transition-all group">
<div className="w-16 h-16 rounded-full border-2 border-lens-blue/40 p-1 mb-3 group-hover:border-lens-blue transition-colors relative">
<img className="w-full h-full rounded-full object-cover" data-alt="Portrait photo of Thilak, installation lead at TN29 Computers, practical engineer demeanor, clean lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMP4irbWj9v7mxvZrDZ-JgIARS_BmepfvOl9GeucqmLhz7J8LlRpNoUJiziHCOncKMMnnU6liKqGusIYFiKs23h4W0ssgrXdE-z0NorFTXTc4_BZvnOzS0CjC-sJ4MN2bnZX_DBHKuX1ZWv9tsLpOPrOZ0O43H7t4re8NzzO1Uq1IB9vjv1M4QaN0idgdFdjtx72Az496aQh2v4ZCAT5otIiSqtjrPMWZeUK-PrdY" />
</div>
<div className="font-heading-h3 text-base font-bold text-ink">Thilak</div>
<div className="font-label-code text-xs text-lens-blue font-medium uppercase mt-0.5">Installation Lead</div>
<p className="font-body-default text-xs text-ink-soft mt-2">
              Onsite structural mapping, concealed conduit wiring, and weatherproof mounting.
            </p>
</div>
{/*  Member 4: Rishi  */}
<div className="rounded-xl bg-bg-soft border border-border p-5 text-center flex flex-col items-center hover:border-lens-blue/40 hover:bg-surface shadow-sm hover:shadow-md transition-all group">
<div className="w-16 h-16 rounded-full border-2 border-lens-blue/40 p-1 mb-3 group-hover:border-lens-blue transition-colors relative">
<img className="w-full h-full rounded-full object-cover" data-alt="Portrait photo of Rishi, technical support specialist at TN29 Computers, energetic friendly posture, well lit" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHgdpWGlPxcoAv9-wpAZ1_uf8Ppnoz07f8FO23fZcjrG_kEP19OjF0DPWuqpRiha6RGrlFuR5SVsLucHzHJj1zKtjj0ODxFFpyR5tOSpJw7lT1yyN2-XmsevEWq700VzsHqVX9Y9lsjeLfDVN54wf0Ehi5Z1XLjNKvZ_M-aenkwcTE0ARoPGtVVrgqHutUxUc0TaWv4wZwpxm3JH08ZJbUHsGz6m1-aKLxSzRz60o" />
</div>
<div className="font-heading-h3 text-base font-bold text-ink">Rishi</div>
<div className="font-label-code text-xs text-lens-blue font-medium uppercase mt-0.5">Support Specialist</div>
<p className="font-body-default text-xs text-ink-soft mt-2">
              Customer client onboarding, mobile app configuration, and fast-response hotline.
            </p>
</div>
</div>
</div>
</div>
</section>
{/*  SECTION 5: CONNECT WITH US - BIG TECH LINK STRIP  */}
<section className="relative w-full py-space-xl bg-bg-soft border-t border-border">
<div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
{/*  Big High-Contrast Link Strip Card  */}
<div className="relative rounded-2xl bg-[#3A0F34] text-white p-space-md sm:p-space-lg lg:p-space-xl overflow-hidden shadow-2xl border border-[#EAAA00]/30 flex flex-col lg:flex-row items-center justify-between gap-space-lg group">
{/*  Background Tech Grid in Dark Card  */}
<div className="absolute inset-0 pointer-events-none opacity-20 [background-image:linear-gradient(to_right,#2563EB40_1px,transparent_1px),linear-gradient(to_bottom,#2563EB40_1px,transparent_1px)] [background-size:24px_24px]"></div>
{/*  Glowing Lens Flare Background  */}
<div className="absolute -right-20 -bottom-20 w-80 h-80 bg-lens-blue/30 rounded-full blur-[80px] pointer-events-none"></div>
{/*  Left Context  */}
<div className="relative z-10 flex flex-col items-start max-w-xl">
<div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/10 font-label-code text-label-code text-brand-yellow font-semibold tracking-wider uppercase mb-space-xs">
<span className="material-symbols-outlined text-[16px]">contact_support</span>
            DIRECT SECURITY PROTOCOL
          </div>
<h2 className="font-heading-h2 text-heading-h2-mobile sm:text-heading-h3 lg:text-heading-h2 font-bold text-white tracking-tight mb-2">
            Secure Your Property Today.
          </h2>
<p className="font-body-default text-sm text-ink-soft text-gray-300">
            Contact us for CCTV camera sales, accessories and installation. Quick survey scheduling and same-day dispatch available in Marandahalli.
          </p>
{/*  Telemetry Specs Badges  */}
<div className="flex flex-wrap items-center gap-4 mt-space-sm font-label-code text-xs text-white/70">
<span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-whatsapp-green"></span> Dispatch Ready</span>
<span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[14px] text-lens-blue">call</span> +91 6374904387</span>
<span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[14px] text-brand-orange">location_on</span> Vellchandai Road</span>
</div>
</div>
{/*  Right: Action Triggers (Instagram Badge & Call Link)  */}
<div className="relative z-10 flex flex-col sm:flex-row items-center gap-space-sm w-full lg:w-auto shrink-0">
{/*  Instagram Portal Badge  */}
<a className="w-full sm:w-auto h-14 px-6 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-heading-h3 text-sm font-semibold flex items-center justify-center gap-3 backdrop-blur-md transition-all hover:scale-105 active:scale-95 group/ig" href="https://instagram.com/mr_black__soul_" rel="noopener noreferrer" target="_blank">
<span className="material-symbols-outlined text-[24px] text-brand-yellow group-hover/ig:rotate-12 transition-transform">photo_camera</span>
<div className="text-left">
<div className="font-label-code text-[10px] text-gray-400 uppercase tracking-wider leading-none">Security Portal</div>
<div className="font-heading-h3 text-sm text-white">@mr_black__soul_</div>
</div>
<span className="material-symbols-outlined text-[18px] text-brand-yellow ml-1">open_in_new</span>
</a>
{/*  Primary Direct Phone Link with Big Arrow  */}
<a className="w-full sm:w-auto h-14 px-7 rounded-xl bg-gradient-to-r from-lens-blue to-secondary-container hover:from-lens-blue hover:to-lens-blue text-white font-heading-h3 text-sm font-semibold flex items-center justify-center gap-3 shadow-lg shadow-lens-blue/30 transition-all hover:scale-105 active:scale-95 group/call" href="tel:+916374904387">
<span className="material-symbols-outlined text-[22px] group-hover/call:animate-bounce">phone_in_talk</span>
<span>Connect With Us</span>
<span className="material-symbols-outlined text-[20px] transition-transform group-hover/call:translate-x-1">arrow_forward</span>
</a>
</div>
</div>
</div>
</section>

        <CctvCatalogSection />

        <FaqSection
          title="CCTV & Security Camera FAQs"
          subtitle="Answers about 4K AI cameras, Solar 4G cameras, NVR/DVR setup, and AMC support in Marandahalli."
          faqs={[
            {
              question: "Which CCTV camera types do you install?",
              answer: "We supply and install Solar Cameras, 4G SIM Cameras, Wi-Fi Smart Cameras, Bullet Cameras, Dome Cameras, PTZ 360° Cameras, and ColorVu Night Vision Cameras from Hikvision, CP Plus, and Dahua.",
            },
            {
              question: "Do Solar 4G cameras work in farmlands without electricity or Wi-Fi?",
              answer: "Yes! Our Solar 4G SIM cameras run on a built-in rechargeable battery charged by the solar panel and connect via a 4G SIM card, making them ideal for farmlands, estates, and remote construction sites.",
            },
            {
              question: "Can I view my CCTV cameras live on my mobile phone?",
              answer: "Yes, every installation includes mobile app configuration so you can watch live HD feeds, receive AI motion alerts, and play back recordings from anywhere.",
            },
            {
              question: "Do you offer warranty and same-day maintenance (AMC)?",
              answer: "Yes, we provide a 1-Year AMC warranty and same-day technician visits across Marandahalli and Dharmapuri district.",
            },
            {
              question: "How many days of recording can a DVR/NVR store?",
              answer: "Depending on your hard drive capacity (1TB to 8TB) and camera count, systems typically store 15 to 90 days of continuous or motion-triggered 4K footage.",
            },
            {
              question: "What is ColorVu Night Vision?",
              answer: "ColorVu cameras capture full-color video even in near-total darkness, unlike traditional black-and-white infrared cameras.",
            },
            {
              question: "Do you install biometric attendance and access control?",
              answer: "Yes, we install fingerprint, face-recognition, and RFID biometric attendance and door access systems for offices, schools, and factories.",
            },
            {
              question: "How fast can you complete a home or shop installation?",
              answer: "Most 4-to-8 camera residential or retail installations are completed cleanly within a single day.",
            },
          ]}
        />

        </div>
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}
