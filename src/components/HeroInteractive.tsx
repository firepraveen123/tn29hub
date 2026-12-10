"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  Sparkles, 
  Video, 
  Flame, 
  Camera, 
  ArrowRight, 
  Phone, 
  CheckCircle2, 
  Star, 
  Eye, 
  Clock,
  Play,
  Pause,
  ExternalLink,
  ChevronRight,
  Layers,
  Award
} from "lucide-react";
import { WarpCarousel, type WarpCard } from "@/components/ui/warp-carousel";

// Studio-specific customized 3D Warp Carousel Cards
const TN29_WARP_CAROUSEL_CARDS: WarpCard[] = [
  {
    title: "CCTV Cameras\nDeployed",
    value: "500",
    unit: "+",
    footer: "4K ColorVu & Smart AI Surveillance",
    detail: "slider",
    labels: ["Standard", "4K Ultra-HD"],
    numeral: ["#38bdf8", "#60a5fa"],
    accent: "#38bdf8",
    glow: "#2563eb",
    mesh: [
      "#0f172a", "#1e3a8a", "#1d4ed8", "#2563eb", "#3b82f6", "#60a5fa",
      "#1e293b", "#0284c7", "#0369a1", "#075985", "#0c4a6e", "#38bdf8",
      "#0f172a", "#1d4ed8", "#2563eb", "#60a5fa", "#93c5fd", "#bfdbfe",
      "#172554", "#1e40af", "#1d4ed8", "#2563eb", "#38bdf8", "#7dd3fc",
      "#0f172a", "#1e3a8a", "#2563eb", "#3b82f6", "#60a5fa", "#93c5fd",
      "#0284c7", "#0369a1", "#075985", "#0c4a6e", "#38bdf8", "#bae6fd",
      "#1e1b4b", "#1e3a8a", "#1d4ed8", "#2563eb", "#38bdf8", "#e0f2fe"
    ],
  },
  {
    title: "Custom Tattoos\nInked",
    value: "1200",
    unit: "+",
    footer: "100% Sterile Needle Art by Vijay",
    detail: "wave",
    numeral: ["#c084fc", "#e879f9"],
    accent: "#c084fc",
    glow: "#7c3aed",
    mesh: [
      "#3b0764", "#581c87", "#6b21a8", "#7e22ce", "#9333ea", "#a855f7",
      "#2e1065", "#4c1d95", "#5b21b6", "#6d28d9", "#7c3aed", "#8b5cf6",
      "#4a044e", "#701a75", "#86198f", "#a21caf", "#c026d3", "#d946ef",
      "#3b0764", "#581c87", "#7c3aed", "#a855f7", "#c084fc", "#e9d5ff",
      "#2e1065", "#4c1d95", "#6d28d9", "#8b5cf6", "#a78bfa", "#c4b5fd",
      "#581c87", "#7e22ce", "#9333ea", "#c026d3", "#e879f9", "#f5d0fe",
      "#3b0764", "#4c1d95", "#7c3aed", "#a855f7", "#c084fc", "#faf5ff"
    ],
  },
  {
    title: "Wedding Frames\nPreserved",
    value: "3500",
    unit: "+",
    footer: "Museum Teak & Royal Gold Leaf",
    detail: "cross",
    labels: ["Archival", "UV-Glass", "50+ Mouldings"],
    numeral: ["#fbbf24", "#f59e0b"],
    accent: "#fbbf24",
    glow: "#d97706",
    mesh: [
      "#451a03", "#78350f", "#92400e", "#b45309", "#d97706", "#f59e0b",
      "#713f12", "#854d0e", "#a16207", "#ca8a04", "#eab308", "#facc15",
      "#451a03", "#78350f", "#b45309", "#f59e0b", "#fbbf24", "#fde68a",
      "#713f12", "#a16207", "#ca8a04", "#eab308", "#facc15", "#fef08a",
      "#451a03", "#92400e", "#d97706", "#f59e0b", "#fbbf24", "#fef9c3",
      "#78350f", "#b45309", "#d97706", "#ca8a04", "#fbbf24", "#fef08a",
      "#451a03", "#78350f", "#a16207", "#f59e0b", "#fbbf24", "#fffbeb"
    ],
  },
  {
    title: "Satisfaction\nRating",
    value: "99",
    unit: "%",
    footer: "Verified by Dharmapuri Residents",
    detail: "ring",
    numeral: ["#34d399", "#10b981"],
    accent: "#34d399",
    glow: "#059669",
    mesh: [
      "#064e3b", "#065f46", "#047857", "#059669", "#10b981", "#34d399",
      "#022c22", "#064e3b", "#047857", "#059669", "#10b981", "#6ee7b7",
      "#064e3b", "#065f46", "#059669", "#10b981", "#34d399", "#a7f3d0",
      "#022c22", "#047857", "#059669", "#10b981", "#6ee7b7", "#d1fae5",
      "#064e3b", "#065f46", "#047857", "#10b981", "#34d399", "#ecfdf5",
      "#022c22", "#064e3b", "#059669", "#34d399", "#6ee7b7", "#d1fae5",
      "#064e3b", "#047857", "#059669", "#10b981", "#34d399", "#ecfdf5"
    ],
  },
];

export default function HeroInteractive() {
  const [activeTab, setActiveTab] = useState<"cctv" | "tattoo" | "photo">("cctv");
  const [nightVision, setNightVision] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [timeString, setTimeString] = useState("");
  const [selectedFrameStyle, setSelectedFrameStyle] = useState<"gold" | "teak" | "black" | "silver">("gold");
  const videoRef = useRef<HTMLVideoElement>(null);

  const tabsOrder: Array<"cctv" | "tattoo" | "photo"> = ["cctv", "tattoo", "photo"];

  const prevSlide = () => {
    const prevIdx = (tabsOrder.indexOf(activeTab) - 1 + tabsOrder.length) % tabsOrder.length;
    setActiveTab(tabsOrder[prevIdx]);
  };

  const nextSlide = () => {
    const nextIdx = (tabsOrder.indexOf(activeTab) + 1) % tabsOrder.length;
    setActiveTab(tabsOrder[nextIdx]);
  };

  // Live timer for Marandahalli Hub
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const frameBorders = {
    gold: "border-[10px] border-[#D4AF37] shadow-[0_10px_25px_rgba(212,175,55,0.4)] ring-1 ring-amber-300",
    teak: "border-[12px] border-[#854d0e] shadow-[0_10px_25px_rgba(133,77,14,0.4)] ring-1 ring-amber-800",
    black: "border-[8px] border-[#18181b] shadow-[0_10px_25px_rgba(0,0,0,0.35)] ring-1 ring-neutral-400",
    silver: "border-[10px] border-[#94a3b8] shadow-[0_10px_25px_rgba(148,163,184,0.4)] ring-1 ring-slate-300",
  };

  return (
    <section className="relative w-full overflow-hidden bg-white text-neutral-900 pt-6 pb-16 sm:pb-24 lg:pb-28 border-b border-slate-200/80 transition-colors duration-500">
      
      {/* ─── DYNAMIC BACKGROUND IMAGE / VIDEO PER SELECTED STUDIO PART ─── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none transition-all duration-700">
        
        {/* CCTV PART: Live Looping CCTV Surveillance Video (Clearly Visible & Attractive) */}
        {activeTab === "cctv" && (
          <div className="absolute inset-0 transition-opacity duration-700">
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              poster="https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=1920&q=80"
              className="w-full h-full object-cover opacity-55 filter saturate-125 contrast-105"
            >
              <source src="/videos/cctv-loop.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-[#DDE3E8]/70 via-[#DDE3E8]/45 to-white/85" />
            <div className="absolute inset-0 bg-[radial-gradient(#3A0F340c_1px,transparent_1px)] [background-size:32px_32px]" />
            <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[#3A0F34]/15 blur-3xl" />
            <div className="absolute top-1/3 -right-20 h-96 w-96 rounded-full bg-[#EAAA00]/20 blur-3xl" />
          </div>
        )}

        {/* TATTOO PART: Looping Studio Video + High-Definition Studio Artistry */}
        {activeTab === "tattoo" && (
          <div className="absolute inset-0 transition-opacity duration-700">
            <video
              autoPlay
              loop
              muted
              playsInline
              poster="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=1920&q=80"
              className="w-full h-full object-cover opacity-35 filter contrast-125"
            >
              <source src="/videos/cctv-loop.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/75 to-white/95" />
            <div className="absolute inset-0 bg-[radial-gradient(#FC1D950c_1px,transparent_1px)] [background-size:32px_32px]" />
            <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[#00A3FE]/15 blur-3xl" />
            <div className="absolute top-1/3 -right-20 h-96 w-96 rounded-full bg-[#FC1D95]/15 blur-3xl" />
          </div>
        )}

        {/* PHOTO FRAMES PART: Animated Museum Archival Art Gallery */}
        {activeTab === "photo" && (
          <div className="absolute inset-0 transition-opacity duration-700">
            <img
              src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1920&q=80"
              alt="Happy Frame Photography Gallery"
              className="w-full h-full object-cover opacity-35 filter sepia-[0.15] animate-[pulse_12s_ease-in-out_infinite] scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/75 to-white/95" />
            <div className="absolute inset-0 bg-[radial-gradient(#D977060c_1px,transparent_1px)] [background-size:32px_32px]" />
            <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl" />
            <div className="absolute top-1/3 -right-20 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
          </div>
        )}
      </div>

      <div className="relative z-10 w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center text-left">
          
          {/* ─── LEFT COLUMN (7 COLS): HEADLINE, SUBTITLE, CTAS & STATS ─── */}
          <div className="lg:col-span-7 flex flex-col items-start">
          
          {/* ─── DYNAMIC CATEGORY BEACON & LIVE TIME ─── */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-5">
            <motion.div
              key={`beacon-${activeTab}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/95 border border-slate-200 shadow-sm backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  activeTab === "cctv" ? "bg-blue-500" : activeTab === "tattoo" ? "bg-purple-500" : "bg-amber-500"
                }`}></span>
                <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                  activeTab === "cctv" ? "bg-blue-600" : activeTab === "tattoo" ? "bg-purple-600" : "bg-amber-600"
                }`}></span>
              </span>
              
              <span className="font-label-code text-[11px] sm:text-xs uppercase tracking-wider text-neutral-900 font-bold flex items-center gap-1.5">
                {activeTab === "cctv" && (
                  <>
                    <span className="text-lens-blue">TN29 COMPUTERS</span>
                    <span className="text-slate-400">•</span>
                    <span>CCTV SURVEILLANCE LAB</span>
                    <span className="text-slate-400">•</span>
                    <span className="text-neutral-600">BARATH M (+91 6374904387)</span>
                  </>
                )}
                {activeTab === "tattoo" && (
                  <>
                    <span className="text-accent-tattoo">IMPRESSIVE TATTOO STUDIOZ</span>
                    <span className="text-slate-400">•</span>
                    <span>MASTER BODY ART</span>
                    <span className="text-slate-400">•</span>
                    <span className="text-neutral-600">VIJAY (+91 8760661182)</span>
                  </>
                )}
                {activeTab === "photo" && (
                  <>
                    <span className="text-amber-700">HAPPY FRAME PHOTOGRAPHY</span>
                    <span className="text-slate-400">•</span>
                    <span>ARCHIVAL CUSTOM FRAMES</span>
                    <span className="text-slate-400">•</span>
                    <span className="text-neutral-600">VIJAY (+91 8760661182)</span>
                  </>
                )}
              </span>

              <span className="w-1 h-1 rounded-full bg-slate-300"></span>

              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-emerald-700 font-label-code font-semibold">
                <Clock className="w-3 h-3" />
                <span>{timeString || "09:30 AM"} • Open Today</span>
              </span>
            </motion.div>

            {activeTab === "cctv" && (
              <button
                onClick={toggleVideo}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-neutral-700 text-xs font-label-code font-semibold transition-all shadow-xs cursor-pointer"
                title={isPlaying ? "Pause Background Video" : "Play Background Video"}
              >
                {isPlaying ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <Pause className="w-3 h-3 text-neutral-600" />
                    <span>Live CCTV Feed</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 text-lens-blue" />
                    <span>Resume Feed</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* ─── DYNAMIC MAIN HEADLINE (THAT PART DESIGN ONLY) ─── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`headline-${activeTab}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="max-w-5xl mb-4"
            >
              {activeTab === "cctv" && (
                <h1 className="font-heading-h1 text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] text-[#3A0F34]">
                  <span>Smart CCTV Surveillance</span>
                  <br className="hidden sm:inline" />
                  <span className="bg-gradient-to-r from-[#EAAA00] via-amber-500 to-[#3A0F34] bg-clip-text text-transparent ml-0 sm:ml-3">
                    &amp; 4K AI Security
                  </span>
                </h1>
              )}

              {activeTab === "tattoo" && (
                <h1 className="font-heading-h1 text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] text-neutral-900">
                  <span>Master Tattoo Artistry</span>
                  <br className="hidden sm:inline" />
                  <span className="bg-gradient-to-r from-purple-700 via-accent-tattoo to-pink-600 bg-clip-text text-transparent ml-0 sm:ml-3">
                    &amp; Custom Inking
                  </span>
                </h1>
              )}

              {activeTab === "photo" && (
                <h1 className="font-heading-h1 text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] text-neutral-900">
                  <span>Museum Archival Framing</span>
                  <br className="hidden sm:inline" />
                  <span className="bg-gradient-to-r from-amber-700 via-amber-600 to-orange-600 bg-clip-text text-transparent ml-0 sm:ml-3">
                    &amp; Timeless Memories
                  </span>
                </h1>
              )}
            </motion.div>
          </AnimatePresence>

          {/* ─── DYNAMIC SUBTITLE (THAT PART DESIGN ONLY) ─── */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`sub-${activeTab}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="font-body-default text-base sm:text-lg lg:text-xl text-neutral-600 max-w-3xl mb-8 leading-relaxed font-normal"
            >
              {activeTab === "cctv" && (
                <>
                  Marandahalli’s certified security surveillance engineering partner: 4K night-vision dome &amp; bullet cameras, smartphone live-streaming, and same-day on-site maintenance across Dharmapuri District.
                </>
              )}
              {activeTab === "tattoo" && (
                <>
                  Where human skin transforms into permanent authentic art: Custom fine-line script, cover-ups, realistic portraits, and 100% autoclave sterile needles by Artist Vijay in a private hygienic studio.
                </>
              )}
              {activeTab === "photo" && (
                <>
                  Handcrafted South Indian wedding portraits, deep float shadowboxes, ancestral photo restoration, and archival UV-protective glass moulding built to preserve family memories for generations.
                </>
              )}
            </motion.p>
          </AnimatePresence>

          {/* ─── DYNAMIC ACTION BUTTONS (THAT PART DESIGN ONLY) ─── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`actions-${activeTab}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="flex flex-wrap items-center gap-3 w-full mb-10"
            >
              {activeTab === "cctv" && (
                <>
                  <Link
                    href="/camera"
                    className="w-full sm:w-auto h-12 px-5 rounded-2xl whitespace-nowrap bg-[#3A0F34] hover:bg-[#4e1746] text-white font-heading-h3 text-sm sm:text-base font-bold flex items-center justify-center gap-2.5 shadow-lg shadow-[#3A0F34]/30 hover:scale-105 active:scale-95 transition-all"
                  >
                    <Video className="w-5 h-5 text-[#EAAA00]" />
                    <span>Explore Camera Packages</span>
                    <ArrowRight className="w-4 h-4 text-[#EAAA00]" />
                  </Link>

                  <a
                    href="https://wa.me/916374904387?text=Hi%20Barath,%20I%20would%20like%20to%20book%20a%20free%20CCTV%20site%20survey."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto h-12 px-5 rounded-2xl whitespace-nowrap bg-[#EAAA00] hover:bg-amber-500 text-[#3A0F34] font-heading-h3 text-sm sm:text-base font-extrabold flex items-center justify-center gap-2.5 shadow-md shadow-[#EAAA00]/25 hover:scale-105 active:scale-95 transition-all"
                  >
                    <span className="material-symbols-outlined text-[20px]">chat</span>
                    <span>Book Site Survey (WhatsApp)</span>
                  </a>

                  <a
                    href="tel:+916374904387"
                    className="w-full sm:w-auto h-12 px-5 rounded-2xl whitespace-nowrap bg-white border border-[#3A0F34]/20 hover:bg-[#DDE3E8]/50 text-[#3A0F34] font-heading-h3 text-sm font-semibold flex items-center justify-center gap-2 shadow-xs transition-all"
                  >
                    <Phone className="w-4 h-4 text-[#3A0F34]" />
                    <span>Call Barath (+91 6374904387)</span>
                  </a>
                </>
              )}

              {activeTab === "tattoo" && (
                <>
                  <Link
                    href="/tattoo"
                    className="w-full sm:w-auto h-12 px-5 rounded-2xl whitespace-nowrap bg-accent-tattoo hover:bg-purple-700 text-white font-heading-h3 text-sm sm:text-base font-bold flex items-center justify-center gap-2.5 shadow-lg shadow-purple-600/30 hover:scale-105 active:scale-95 transition-all"
                  >
                    <Flame className="w-5 h-5 text-white" />
                    <span>Explore Tattoo Portfolio</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href="https://wa.me/918760661182?text=Hi%20Vijay,%20I%20would%20like%20to%20discuss%20a%20tattoo%20design."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto h-12 px-5 rounded-2xl whitespace-nowrap bg-emerald-600 hover:bg-emerald-500 text-white font-heading-h3 text-sm sm:text-base font-semibold flex items-center justify-center gap-2.5 shadow-md shadow-emerald-600/20 hover:scale-105 active:scale-95 transition-all"
                  >
                    <span className="material-symbols-outlined text-[20px]">chat</span>
                    <span>Consult Vijay (WhatsApp)</span>
                  </a>

                  <a
                    href="tel:+918760661182"
                    className="w-full sm:w-auto h-12 px-5 rounded-2xl whitespace-nowrap bg-white border border-slate-300 hover:bg-slate-50 text-neutral-800 font-heading-h3 text-sm font-semibold flex items-center justify-center gap-2 shadow-xs transition-all"
                  >
                    <Phone className="w-4 h-4 text-purple-600" />
                    <span>Call Vijay (+91 8760661182)</span>
                  </a>
                </>
              )}

              {activeTab === "photo" && (
                <>
                  <Link
                    href="/photography"
                    className="w-full sm:w-auto h-12 px-5 rounded-2xl whitespace-nowrap bg-amber-600 hover:bg-amber-700 text-white font-heading-h3 text-sm sm:text-base font-bold flex items-center justify-center gap-2.5 shadow-lg shadow-amber-600/30 hover:scale-105 active:scale-95 transition-all"
                  >
                    <Camera className="w-5 h-5 text-white" />
                    <span>Explore Custom Frames</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href="https://wa.me/918760661182?text=Hi%20Vijay,%20I%20would%20like%20a%20custom%20photo%20framing%20quote."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto h-12 px-5 rounded-2xl whitespace-nowrap bg-emerald-600 hover:bg-emerald-500 text-white font-heading-h3 text-sm sm:text-base font-semibold flex items-center justify-center gap-2.5 shadow-md shadow-emerald-600/20 hover:scale-105 active:scale-95 transition-all"
                  >
                    <span className="material-symbols-outlined text-[20px]">chat</span>
                    <span>Get Frame Quote (WhatsApp)</span>
                  </a>

                  <a
                    href="tel:+918760661182"
                    className="w-full sm:w-auto h-12 px-5 rounded-2xl whitespace-nowrap bg-white border border-slate-300 hover:bg-slate-50 text-neutral-800 font-heading-h3 text-sm font-semibold flex items-center justify-center gap-2 shadow-xs transition-all"
                  >
                    <Phone className="w-4 h-4 text-amber-600" />
                    <span>Call Workshop (+91 8760661182)</span>
                  </a>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* ─── DYNAMIC 4 STAT BADGES (THAT PART DESIGN ONLY) ─── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`badges-${activeTab}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl w-full mb-10"
            >
              {activeTab === "cctv" && (
                <>
                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center gap-2.5 hover:border-blue-400 transition-colors">
                    <ShieldCheck className="w-5 h-5 text-lens-blue shrink-0" />
                    <div className="text-left">
                      <div className="text-xs font-bold text-neutral-900 leading-tight">500+ CCTV Units</div>
                      <div className="text-[10px] text-neutral-500 font-label-code">Deployed in Dt.</div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center gap-2.5 hover:border-blue-400 transition-colors">
                    <Eye className="w-5 h-5 text-cyan-600 shrink-0" />
                    <div className="text-left">
                      <div className="text-xs font-bold text-neutral-900 leading-tight">24/7 ColorVu</div>
                      <div className="text-[10px] text-neutral-500 font-label-code">Full Color Night</div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center gap-2.5 hover:border-blue-400 transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div className="text-left">
                      <div className="text-xs font-bold text-neutral-900 leading-tight">AI Human Detection</div>
                      <div className="text-[10px] text-neutral-500 font-label-code">Zero False Alarms</div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center gap-2.5 hover:border-blue-400 transition-colors">
                    <Award className="w-5 h-5 text-lens-blue shrink-0" />
                    <div className="text-left">
                      <div className="text-xs font-bold text-neutral-900 leading-tight">1-Yr AMC Warranty</div>
                      <div className="text-[10px] text-neutral-500 font-label-code">Same-Day Tech Visit</div>
                    </div>
                  </div>
                </>
              )}

              {activeTab === "tattoo" && (
                <>
                  <div className="p-3.5 rounded-2xl bg-white border border-purple-200 shadow-sm flex items-center justify-center gap-2.5 hover:border-purple-400 transition-colors">
                    <Flame className="w-5 h-5 text-accent-tattoo shrink-0" />
                    <div className="text-left">
                      <div className="text-xs font-bold text-neutral-900 leading-tight">1,200+ Tattoos</div>
                      <div className="text-[10px] text-neutral-500 font-label-code">Custom Inked</div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-purple-200 shadow-sm flex items-center justify-center gap-2.5 hover:border-purple-400 transition-colors">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div className="text-left">
                      <div className="text-xs font-bold text-neutral-900 leading-tight">100% Sterile</div>
                      <div className="text-[10px] text-neutral-500 font-label-code">Autoclave Needles</div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-purple-200 shadow-sm flex items-center justify-center gap-2.5 hover:border-purple-400 transition-colors">
                    <Sparkles className="w-5 h-5 text-purple-600 shrink-0" />
                    <div className="text-left">
                      <div className="text-xs font-bold text-neutral-900 leading-tight">Bespoke Sketches</div>
                      <div className="text-[10px] text-neutral-500 font-label-code">Zero Copied Art</div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-purple-200 shadow-sm flex items-center justify-center gap-2.5 hover:border-purple-400 transition-colors">
                    <Award className="w-5 h-5 text-pink-600 shrink-0" />
                    <div className="text-left">
                      <div className="text-xs font-bold text-neutral-900 leading-tight">Tested Safe Inks</div>
                      <div className="text-[10px] text-neutral-500 font-label-code">Organic Pigments</div>
                    </div>
                  </div>
                </>
              )}

              {activeTab === "photo" && (
                <>
                  <div className="p-3.5 rounded-2xl bg-white border border-amber-200 shadow-sm flex items-center justify-center gap-2.5 hover:border-amber-400 transition-colors">
                    <Camera className="w-5 h-5 text-amber-600 shrink-0" />
                    <div className="text-left">
                      <div className="text-xs font-bold text-neutral-900 leading-tight">3,500+ Frames</div>
                      <div className="text-[10px] text-neutral-500 font-label-code">Delivered in Hub</div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-amber-200 shadow-sm flex items-center justify-center gap-2.5 hover:border-amber-400 transition-colors">
                    <Layers className="w-5 h-5 text-amber-600 shrink-0" />
                    <div className="text-left">
                      <div className="text-xs font-bold text-neutral-900 leading-tight">50+ Moulding Styles</div>
                      <div className="text-[10px] text-neutral-500 font-label-code">Teak, Gold, Shadowbox</div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-amber-200 shadow-sm flex items-center justify-center gap-2.5 hover:border-amber-400 transition-colors">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div className="text-left">
                      <div className="text-xs font-bold text-neutral-900 leading-tight">UV-Protective Glass</div>
                      <div className="text-[10px] text-neutral-500 font-label-code">Zero Glare Fade</div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-amber-200 shadow-sm flex items-center justify-center gap-2.5 hover:border-amber-400 transition-colors">
                    <Sparkles className="w-5 h-5 text-amber-600 shrink-0" />
                    <div className="text-left">
                      <div className="text-xs font-bold text-neutral-900 leading-tight">Old Photo Restore</div>
                      <div className="text-[10px] text-neutral-500 font-label-code">Tear &amp; Color Repair</div>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          </div>

          {/* ─── RIGHT COLUMN (5 COLS): SLEEK FLOATING 3-STUDIO CARDS ─── */}
          <div className="lg:col-span-5 flex flex-col justify-center gap-3.5">
            {/* Card 1: CCTV Security */}
            <button
              onClick={() => setActiveTab("cctv")}
              className={`group p-3.5 rounded-2xl transition-all text-left flex items-center justify-between gap-4 cursor-pointer backdrop-blur-md ${
                activeTab === "cctv"
                  ? "bg-[#3A0F34] text-white shadow-xl shadow-[#3A0F34]/25 border-2 border-[#EAAA00] scale-[1.02]"
                  : "bg-white/90 hover:bg-white text-slate-800 border border-slate-200/90 shadow-sm hover:shadow-md"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  activeTab === "cctv" ? "bg-[#EAAA00] text-[#3A0F34]" : "bg-[#DDE3E8] text-[#3A0F34]"
                }`}>
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <div className={`text-[10px] font-label-code uppercase tracking-wider font-bold ${
                    activeTab === "cctv" ? "text-[#EAAA00]" : "text-[#3A0F34]"
                  }`}>
                    01 • Surveillance
                  </div>
                  <div className={`text-base font-heading-h3 font-black leading-tight ${
                    activeTab === "cctv" ? "text-white" : "text-neutral-900"
                  }`}>
                    CCTV Security
                  </div>
                  <div className={`text-xs mt-0.5 ${
                    activeTab === "cctv" ? "text-[#DDE3E8]" : "text-neutral-500"
                  }`}>
                    4K AI Cameras &amp; NVR
                  </div>
                </div>
              </div>
              <img
                src="https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=200&q=80"
                alt="CCTV"
                className="w-16 h-14 rounded-xl object-cover shrink-0 border border-white/20"
              />
            </button>

            {/* Card 2: Tattoo Studioz */}
            <button
              onClick={() => setActiveTab("tattoo")}
              className={`group p-3.5 rounded-2xl transition-all text-left flex items-center justify-between gap-4 cursor-pointer backdrop-blur-md ${
                activeTab === "tattoo"
                  ? "bg-[#000000] text-white shadow-xl shadow-[#FC1D95]/20 border-2 border-[#FC1D95] ring-2 ring-[#00A3FE]/30 scale-[1.02]"
                  : "bg-white/90 hover:bg-white text-slate-800 border border-slate-200/90 shadow-sm hover:shadow-md"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  activeTab === "tattoo" ? "bg-[#FC1D95] text-white" : "bg-[#000000] text-[#00A3FE]"
                }`}>
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <div className={`text-[10px] font-label-code uppercase tracking-wider font-bold ${
                    activeTab === "tattoo" ? "text-[#00A3FE]" : "text-[#FC1D95]"
                  }`}>
                    02 • Body Art
                  </div>
                  <div className={`text-base font-heading-h3 font-black leading-tight ${
                    activeTab === "tattoo" ? "text-white" : "text-neutral-900"
                  }`}>
                    Tattoo Studioz
                  </div>
                  <div className={`text-xs mt-0.5 ${
                    activeTab === "tattoo" ? "text-neutral-300" : "text-neutral-500"
                  }`}>
                    Artist Vijay • 100% Sterile
                  </div>
                </div>
              </div>
              <img
                src="https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=200&q=80"
                alt="Tattoo"
                className="w-16 h-14 rounded-xl object-cover shrink-0 border border-white/20"
              />
            </button>

            {/* Card 3: Photo Framing */}
            <button
              onClick={() => setActiveTab("photo")}
              className={`group p-3.5 rounded-2xl transition-all text-left flex items-center justify-between gap-4 cursor-pointer backdrop-blur-md ${
                activeTab === "photo"
                  ? "bg-amber-600 text-white shadow-xl shadow-amber-600/25 border-2 border-amber-300 scale-[1.02]"
                  : "bg-white/90 hover:bg-white text-slate-800 border border-slate-200/90 shadow-sm hover:shadow-md"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  activeTab === "photo" ? "bg-white text-amber-700" : "bg-amber-50 text-amber-700"
                }`}>
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <div className={`text-[10px] font-label-code uppercase tracking-wider font-bold ${
                    activeTab === "photo" ? "text-amber-100" : "text-amber-700"
                  }`}>
                    03 • Archival
                  </div>
                  <div className={`text-base font-heading-h3 font-black leading-tight ${
                    activeTab === "photo" ? "text-white" : "text-neutral-900"
                  }`}>
                    Photo Framing
                  </div>
                  <div className={`text-xs mt-0.5 ${
                    activeTab === "photo" ? "text-amber-50" : "text-neutral-500"
                  }`}>
                    Museum Teak &amp; Gold Leaf
                  </div>
                </div>
              </div>
              <img
                src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=200&q=80"
                alt="Photo Framing"
                className="w-16 h-14 rounded-xl object-cover shrink-0 border border-white/20"
              />
            </button>

            {/* Banner Slider Controls */}
            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                onClick={prevSlide}
                aria-label="Previous Studio Slide"
                className="w-8 h-8 rounded-full bg-white/90 hover:bg-white border border-slate-200 text-slate-700 flex items-center justify-center shadow-xs transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 rotate-180" />
              </button>
              <div className="flex items-center gap-1.5">
                {tabsOrder.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    aria-label={`Slide ${tab}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeTab === tab
                        ? tab === "cctv"
                          ? "w-7 bg-[#3A0F34]"
                          : tab === "tattoo"
                          ? "w-7 bg-[#FC1D95]"
                          : "w-7 bg-amber-600"
                        : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={nextSlide}
                aria-label="Next Studio Slide"
                className="w-8 h-8 rounded-full bg-white/90 hover:bg-white border border-slate-200 text-slate-700 flex items-center justify-center shadow-xs transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
