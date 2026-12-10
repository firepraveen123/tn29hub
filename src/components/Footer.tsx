"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ArrowUpRight, 
  ShieldCheck, 
  Sparkles, 
  Camera, 
  CheckCircle2, 
  ArrowUp,
  ExternalLink,
  Flame,
  Send,
  Eye
} from "lucide-react";
import ImageStreamHero from "@/components/ui/image-stream-hero";

const CAMERA_STREAM_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80",
    alt: "4K Outdoor Bullet CCTV Camera",
  },
  {
    src: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80",
    alt: "360° Ceiling Dome Surveillance Camera",
  },
  {
    src: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80",
    alt: "Smart AI PTZ Speed Dome Camera",
  },
  {
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=80",
    alt: "Construction & Industrial Perimeter Camera",
  },
  {
    src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80",
    alt: "Solar 4G Wirefree Agricultural Field Camera",
  },
  {
    src: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80",
    alt: "Home Safety ColorVu Night Vision Camera",
  },
  {
    src: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80",
    alt: "NVR Control Room & Multi-Channel Monitoring",
  },
  {
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    alt: "Enterprise Fiber & Network Security",
  },
];

const TATTOO_STREAM_IMAGES = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-x6CmTibPG1p5L_Gfrv4MrrsK_vZte5Hclc1AIPKUv-JzLn0LukviUHvS0mAQuWllflC5eemr7US1sV8UGbj8TYEZGJqffgfjjMqwfXuUomABsS9kzXmGL-1Yzqsubv5WaUm_n-jGe-28SLU_RP8oUhC8Hy3RlaJwpIzU_ea2ncjfJ6uNx3xVdFPu6wVOa-kj9zC9o4uEIQ2ULtE44P2HDsdBQuKMPggHrgDR0P4",
    alt: "Artist Vijay in Studio Impressive Tattoo",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYsyNVg5nxKjPoxqLJtJBp5JDbX4H_wd75ipCg0anJVaLLt1Ux-xtjm93qnI5GlhYVAzw2ycgbM3PctFwQSQV-vvA9iIgjVd0Qcp4IrXeK9vnyg-R10RT8YAJf4Xr4ev8zFq3kwmBvGpwo1Aoc6AlAhKXzLlK8kHMkbABAn96YlXj4znxL1J39lPSmqJD6uR1XxFxLESUIQO2sVYdLsWpBH8LTo7RTIfwCbrkp_6k",
    alt: "Detailed Floral Peony Custom Tattoo Inking",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCH-Ukk99cjtxkM0fSw0mW8yrW-6JBUpadqsyrld5BQLLhJhI77M_C9PNj8lCaF_DUxCrryrCSHSyba7qeuxlIXoJFd30VLRczV_0yBtUY8gc7DLMf8_c7YPZZUovlOWJDMX1Mi3nQn6YnqoW-JkEBNWeEylBPwgzm-_6ZXVginLgpnydGRUvTusS7QUfAq3MzG6VYm-6-wv78XRrOZQ7DptZCemukYCY4z7Mtneo",
    alt: "Sacred Mandala Geometry Tattoo Art",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHwHaFXqmlWDksoRHEi-N1b6b8i6w11Fl32A9sepP2HV1QfLqkMZih_GRf2hUVUwfFW5yQzTk9wW4B49MnM7V0xXZaTbIqLPx06crg75XW8EyOZF8viNTgw147l3Gp5EmlN--vTg9eqJMzwevgl2-aoU6mcTl5IMog1n3k7a_YQxxDl4CV3UiBcYtGHq9Irxn7wYgYClQqIRdIDRnvwZtS47BzAdFPNPJsLQ5eSz8",
    alt: "Master Shaded Animal Realism Tattoo",
  },
];

const PHOTO_STREAM_IMAGES = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFPYbxf8lMqeKjCZhEn5wwe4NxKyQEOjWP0Z30Cymlqn5CFO8F995G9pcJJwJ3lYrYXU54PUskGGDu1dhDcAuIToptA8jax_DQTGnieEtcREsQ3aPvfDJNqx-Xwaz-rIbLs97B7ojCF9koFr31SU-Bo5Oqdxswkzo_qPvUbWB7w3r_Sp0502duVOjHxKRnoBkUCRjvCFO8q3Y3Kxcuxp6GRJO8_nj4iPSGxONbJNk",
    alt: "Happy Frame Archival Teak Wedding Memory Frame",
  },
  {
    src: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80",
    alt: "Museum Fine-Art Framing Gallery Exhibition",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBX_Kkc1GxyUCNNqR3RhNhxnvmByRcy-vX9-wJXbhrOrRAMyoYCj5PawXYFAF2drIwQyv5omuAgasUNhv3oAnC4Y4Tvns7FdLTaR9sjQq_BiyLFmwAfBy2FkeM-ybfa4aiDgAtJXZsP8blhJFPxtM4c9R5rMU-tdPW50w_1V983SA9MAQ5c-Ui5Y-u2ov0TqFtyL5NABB_LcNZmwVicjrzd31xwYsMLkX-tR3pLV-c",
    alt: "Archival Family Portrait Teak Frame",
  },
];

const HOME_STREAM_IMAGES = [
  CAMERA_STREAM_IMAGES[0],
  TATTOO_STREAM_IMAGES[0],
  PHOTO_STREAM_IMAGES[0],
  CAMERA_STREAM_IMAGES[1],
  TATTOO_STREAM_IMAGES[1],
  PHOTO_STREAM_IMAGES[1],
  CAMERA_STREAM_IMAGES[2],
  TATTOO_STREAM_IMAGES[2],
];

export default function Footer() {
  const pathname = usePathname();
  const isCamera = pathname?.startsWith("/camera");
  const isTattoo = pathname?.startsWith("/tattoo");
  const isPhoto = pathname?.startsWith("/photography");

  const streamImages = isCamera
    ? CAMERA_STREAM_IMAGES
    : isTattoo
    ? TATTOO_STREAM_IMAGES
    : isPhoto
    ? PHOTO_STREAM_IMAGES
    : HOME_STREAM_IMAGES;

  const streamTitle = isCamera
    ? "All Types of CCTV Cameras Available"
    : isTattoo
    ? "Custom Tattoo Artistry by Vijay"
    : isPhoto
    ? "Museum-Grade Archival Photo Framing"
    : "Three Studios. Infinite Craftsmanship.";

  const streamSubtitle = isCamera
    ? "Dome, Bullet, 360° PTZ Speed Dome, Solar 4G Farm Cameras, Smart Video Doorbells & 4K NVR Systems."
    : isTattoo
    ? "100% autoclave sterile needles, custom fine-line script, realism & cover-up tattoos in Marandahalli."
    : isPhoto
    ? "Handcrafted South Indian wedding portraits, teak wood mouldings & UV-protective archival glass."
    : "Real 4K CCTV surveillance deployments, custom tattoo artwork by Vijay, and archival handcrafted wedding frames in Marandahalli.";
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative w-full bg-gradient-to-b from-slate-50 via-[#F1F5F9] to-[#E2E8F0] text-slate-900 overflow-hidden border-t border-slate-200">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none"></div>
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:20px_20px]"></div>

      {/* Modern Gradient Accent Border */}
      <div className="relative h-1.5 w-full bg-gradient-to-r from-lens-blue via-accent-tattoo to-brand-orange"></div>

      {/* ─── SMOOTH INFINITE MARQUEE SHOWCASE (CLEAN MODERN STYLE) ─── */}
      <div className="relative w-full py-12 border-b border-slate-200 bg-slate-50 overflow-hidden">
        <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-slate-900 border border-slate-200 shadow-xs mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="font-label-code text-xs font-bold uppercase tracking-wider text-slate-800">
              {isCamera ? "CCTV Hardware & Camera Gallery • Live Showcase" : "TN29 Continuous Visual Stream • Live Showcase"}
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-heading-h2 font-black text-slate-900 tracking-tight mb-2">
            {streamTitle}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 font-body-default max-w-2xl mx-auto mb-5">
            {streamSubtitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {isTattoo ? (
              <a
                href="https://wa.me/918760661182?text=Hi%20Vijay,%20I%20would%20like%20to%20book%20a%20tattoo%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#FC1D95] hover:bg-[#e01583] text-white text-xs font-heading-h3 font-bold transition-all shadow-md"
              >
                Book Tattoo Session with Vijay
              </a>
            ) : isCamera ? (
              <a
                href="https://wa.me/916374904387?text=Hi%20Barath,%20I%20would%20like%20a%20free%20CCTV%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#3A0F34] hover:bg-[#4e1746] text-[#EAAA00] text-xs font-heading-h3 font-bold transition-all shadow-md"
              >
                Get Free CCTV Quote (Barath M)
              </a>
            ) : isPhoto ? (
              <a
                href="https://wa.me/918760661182?text=Hi%20Vijay,%20I%20would%20like%20a%20custom%20photo%20framing%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-heading-h3 font-bold transition-all shadow-md"
              >
                Get Custom Frame Quote
              </a>
            ) : (
              <>
                <Link
                  href="/camera"
                  className="px-4 py-2 rounded-xl bg-lens-blue hover:bg-blue-600 text-white text-xs font-heading-h3 font-bold transition-all shadow-sm"
                >
                  CCTV Solutions
                </Link>
                <Link
                  href="/tattoo"
                  className="px-4 py-2 rounded-xl bg-accent-tattoo hover:bg-purple-700 text-white text-xs font-heading-h3 font-bold transition-all shadow-sm"
                >
                  Tattoo Studioz
                </Link>
                <Link
                  href="/photography"
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-heading-h3 font-bold transition-all shadow-sm"
                >
                  Photo Frames
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Dual-Row Smooth CSS Infinite Horizontal Marquee (Row 1: Left, Row 2: Right) */}
        <div className="space-y-5">
          {/* Row 1: Scrolls Left */}
          <div className="relative flex overflow-hidden">
            <motion.div
              className="flex w-max gap-5 px-4"
              initial={{ x: "0%" }}
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
            >
              {[...streamImages, ...streamImages, ...streamImages, ...streamImages].map((img, idx) => (
                <div
                  key={`row1-${idx}`}
                  className="relative w-64 sm:w-72 h-44 sm:h-48 rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-md shrink-0 group/card"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-xs font-heading-h3 font-bold text-white truncate">
                    {img.alt}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 2: Scrolls Right */}
          <div className="relative flex overflow-hidden">
            <motion.div
              className="flex w-max gap-5 px-4"
              initial={{ x: "-50%" }}
              animate={{ x: ["-50%", "0%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 34 }}
            >
              {[...streamImages.slice().reverse(), ...streamImages.slice().reverse(), ...streamImages.slice().reverse(), ...streamImages.slice().reverse()].map((img, idx) => (
                <div
                  key={`row2-${idx}`}
                  className="relative w-64 sm:w-72 h-44 sm:h-48 rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-md shrink-0 group/card"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-xs font-heading-h3 font-bold text-white truncate">
                    {img.alt}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* ─── PRE-FOOTER ACTION DECK (QUICK CONNECT RIBBON) ─── */}
      <div className="relative border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center lg:text-left">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-300 text-amber-700 flex items-center justify-center shrink-0 shadow-xs">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-heading-h3 font-bold text-amber-950 tracking-tight">
                  Have a CCTV inquiry, custom tattoo idea, or framing project?
                </h3>
                <p className="text-xs sm:text-sm text-amber-800 font-body-default mt-0.5">
                  Walk in directly at Vellchandai 4-Road, Marandahalli or connect instantly with Barath M &amp; our team.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href="tel:+916374904387"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-950 text-white text-xs sm:text-sm font-heading-h3 font-semibold shadow-md hover:bg-amber-900 active:scale-95 transition-all"
              >
                <Phone className="w-4 h-4 text-[#EAAA00]" />
                <span>Call +91 6374904387</span>
              </a>

              <a
                href="https://wa.me/916374904387?text=Hello%20TN29%20Team%2C%20I%20would%20like%20to%20inquire%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-heading-h3 font-semibold shadow-md hover:bg-emerald-500 active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                <span>WhatsApp Instant</span>
              </a>

              <a
                href="https://maps.google.com/?q=Marandahalli,Tamil+Nadu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-amber-300 text-amber-950 hover:bg-amber-50 text-xs sm:text-sm font-heading-h3 font-medium transition-all shadow-xs"
              >
                <MapPin className="w-4 h-4 text-amber-600" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ─── MAIN FOOTER GRID ─── */}
      <div className="relative w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-amber-300/80">
          
          {/* COLUMN 1: BRAND IDENTITY & FOUNDER PROFILE (LG: 4 Cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div>
              {/* Brand Logo & Name */}
              <Link href="/" className="inline-flex items-center gap-3.5 group mb-4">
                <div className="w-12 h-12 rounded-2xl bg-white border border-amber-300 p-2 flex items-center justify-center shadow-md group-hover:border-amber-500 transition-colors">
                  <img
                    alt="TN29 Computers Logo"
                    className="h-full w-full object-contain"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9VkmPtPXU3_AM6RAHOMnmspJYq5jBNZaSqt0XlQU8DIe0MC446qkBrQx_e5OFJcEFaOOnda_ZDgWM0viBC3h1QGEB7dvqQIwj9PGc2i3ImxdNthgg2wkdjkhjYMD6WgjwofnI-GlOSlJ1Z_Tfu1ZTcHsKUek01I3V0-xgk92if90hswpLInQflmM37eU_RHFknXmw3x1Q5IB_2CMTLpvso6OKbxNm0QHchiJ9ah9cHrvvx39-3D05"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-heading-h2 font-black text-2xl tracking-tight text-amber-950 group-hover:text-amber-700 transition-colors">
                    TN29<span className="text-amber-600">.</span>
                  </span>
                  <span className="text-[11px] font-label-code font-bold tracking-[0.2em] text-amber-800 uppercase">
                    Computers &amp; Studios
                  </span>
                </div>
              </Link>

              {/* Tagline / Mission */}
              <p className="text-sm text-amber-900 font-body-default leading-relaxed mb-6">
                Technology • Creativity • Memories. Marandahalli’s signature multi-service hub delivering certified security surveillance engineering, bespoke body artistry, and museum-grade archival framing.
              </p>
            </div>
          </div>

          {/* COLUMN 2: THREE SPECIALIZED STUDIOS (LG: 3 Cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-label-code font-bold uppercase tracking-widest text-amber-900 mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
              Specialized Studios
            </h4>

            <div className="space-y-3">
              {/* Vertical 1: CCTV Solutions */}
              <Link
                href="/camera"
                className="group block p-3 rounded-xl bg-white/90 border border-amber-300 hover:border-lens-blue hover:bg-white transition-all shadow-xs"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-amber-950 group-hover:text-lens-blue transition-colors flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[15px] text-lens-blue">videocam</span>
                    TN29 Computers
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-amber-700 group-hover:text-lens-blue group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <p className="text-[11px] text-amber-800">
                  CCTV Engineering, 4K IP Systems, Remote Mobile Viewing &amp; AMC Support.
                </p>
              </Link>

              {/* Vertical 2: Tattoo Studioz */}
              <Link
                href="/tattoo"
                className="group block p-3 rounded-xl bg-white/90 border border-amber-300 hover:border-purple-500 hover:bg-white transition-all shadow-xs"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-amber-950 group-hover:text-purple-700 transition-colors flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[15px] text-accent-tattoo">draw</span>
                    Impressive Tattoo Studioz
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-amber-700 group-hover:text-purple-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <p className="text-[11px] text-amber-800">
                  Custom Inking, Sterile Needlework, Geometric Art &amp; Body Piercings by Vijay.
                </p>
              </Link>

              {/* Vertical 3: Happy Frame */}
              <Link
                href="/photography"
                className="group block p-3 rounded-xl bg-white/90 border border-amber-300 hover:border-amber-600 hover:bg-white transition-all shadow-xs"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-amber-950 group-hover:text-amber-700 transition-colors flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[15px] text-accent-frames">filter_frames</span>
                    Happy Frame Photography
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-amber-700 group-hover:text-amber-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <p className="text-[11px] text-amber-800">
                  Wedding Frames, Canvas Mounting, Archival Lamination &amp; Portrait Restorations.
                </p>
              </Link>
            </div>
          </div>

          {/* COLUMN 3: STUDIO COORDINATES & DIRECT CONTACT (LG: 2.5 Cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-label-code font-bold uppercase tracking-widest text-amber-900 mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-lens-blue"></span>
              Studio Coordinates
            </h4>

            <div className="space-y-4 text-xs font-body-default">
              <div className="flex items-start gap-3 text-amber-900">
                <MapPin className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <span className="text-amber-950 font-bold block">Vellchandai 4-Road Base</span>
                  Near Impressive Tattoo Studio,
                  <br />
                  Vellchandai Road, 4-Road Junction,
                  <br />
                  Marandahalli, Dharmapuri Dt.
                  <br />
                  Tamil Nadu — 636806
                </div>
              </div>

              <div className="flex items-center gap-3 text-amber-900">
                <Phone className="w-4 h-4 text-lens-blue shrink-0" />
                <div>
                  <span className="text-amber-800 text-[10px] block uppercase font-label-code font-semibold">CCTV &amp; Surveillance (Barath M)</span>
                  <a href="tel:+916374904387" className="text-amber-950 hover:text-lens-blue font-bold transition-colors">
                    +91 63749 04387
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-amber-900">
                <Phone className="w-4 h-4 text-purple-700 shrink-0" />
                <div>
                  <span className="text-amber-800 text-[10px] block uppercase font-label-code font-semibold">Tattoo &amp; Photo Studio (Vijay)</span>
                  <a href="tel:+918760661182" className="text-amber-950 hover:text-purple-700 font-bold transition-colors">
                    +91 87606 61182
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-amber-900">
                <Mail className="w-4 h-4 text-amber-700 shrink-0" />
                <div>
                  <span className="text-amber-800 text-[10px] block uppercase font-label-code font-semibold">Electronic Mail</span>
                  <a href="mailto:tn29computers@gmail.com" className="text-amber-950 hover:text-amber-700 font-bold transition-colors break-all">
                    tn29computers@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-amber-900">
                <Clock className="w-4 h-4 text-emerald-700 shrink-0" />
                <div>
                  <span className="text-amber-800 text-[10px] block uppercase font-label-code font-semibold">Operational Hours</span>
                  <span className="text-amber-950 font-bold">Monday – Sunday : 9 AM – 9:30 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 4: OFFICIAL INSTAGRAM PORTALS (LG: 2.5 Cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-label-code font-bold uppercase tracking-widest text-amber-900 mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-tattoo"></span>
              Social Portals
            </h4>

            <div className="space-y-3">
              {/* Instagram Handle 1 */}
              <a
                href="https://instagram.com/mr_black__soul_"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-2.5 rounded-xl bg-white/90 border border-amber-300 hover:border-pink-500 hover:bg-white transition-all shadow-xs"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center text-white shrink-0 shadow-xs">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-amber-950 group-hover:text-pink-600 transition-colors block leading-tight">
                      @mr_black__soul_
                    </span>
                    <span className="text-[10px] text-amber-800">Photography</span>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-amber-700 group-hover:text-pink-600 transition-colors" />
              </a>

              {/* Instagram Handle 2 */}
              <a
                href="https://instagram.com/impressive_tattoo_studioz"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-2.5 rounded-xl bg-white/90 border border-amber-300 hover:border-purple-500 hover:bg-white transition-all shadow-xs"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-600 via-pink-600 to-rose-500 flex items-center justify-center text-white shrink-0 shadow-xs">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-amber-950 group-hover:text-purple-700 transition-colors block leading-tight">
                      @impressive_tattoo...
                    </span>
                    <span className="text-[10px] text-amber-800">Tattoo Studioz</span>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-amber-700 group-hover:text-purple-700 transition-colors" />
              </a>

              {/* Instagram Handle 3 */}
              <a
                href="https://instagram.com/happy_frame_photography"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-2.5 rounded-xl bg-white/90 border border-amber-300 hover:border-amber-600 hover:bg-white transition-all shadow-xs"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-xs">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-amber-950 group-hover:text-amber-700 transition-colors block leading-tight">
                      @happy_frame...
                    </span>
                    <span className="text-[10px] text-amber-800">Photo Frames</span>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-amber-700 group-hover:text-amber-700 transition-colors" />
              </a>
            </div>
          </div>
        </div>

        {/* ─── BOTTOM COPYRIGHT & ESSENTIALS BAR ─── */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-body-default text-amber-900">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>© {new Date().getFullYear()} TN29 Computers &amp; Studios. All rights reserved.</span>
            <span className="hidden sm:inline text-amber-400">•</span>
            <span className="text-amber-800">
              Vellchandai 4-Road, Marandahalli, Dharmapuri Dt.
            </span>
            <span className="hidden sm:inline text-amber-400">•</span>
            <span>
              Powered &amp; Developed by{" "}
              <a
                href="https://praveenkumarselvan.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-slate-900 hover:text-lens-blue underline underline-offset-2 transition-colors"
              >
                Praveen
              </a>
            </span>
          </div>

          <div className="flex items-center gap-5 font-semibold">
            <Link href="/camera" className="hover:text-amber-950 transition-colors">
              CCTV Systems
            </Link>
            <Link href="/tattoo" className="hover:text-amber-950 transition-colors">
              Tattoo Art
            </Link>
            <Link href="/photography" className="hover:text-amber-950 transition-colors">
              Photo Frames
            </Link>
            
            {/* Scroll to Top Button */}
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-white border border-amber-300 text-amber-900 hover:text-white hover:bg-amber-600 transition-all flex items-center justify-center ml-2 shadow-sm cursor-pointer"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
