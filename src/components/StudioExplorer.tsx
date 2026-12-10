"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Video, ShieldCheck, Flame, Image as ImageIcon, CheckCircle, ArrowRight, Clock, Eye, Sliders, ExternalLink } from "lucide-react";

export default function StudioExplorer() {
  const [activeTab, setActiveTab] = useState<"cctv" | "tattoo" | "photo">("cctv");

  // CCTV Interactive state
  const [activeCam, setActiveCam] = useState<number>(1);
  const [nightVision, setNightVision] = useState<boolean>(false);
  const [motionBox, setMotionBox] = useState<boolean>(true);
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-IN", { hour12: false }) + "." + String(now.getMilliseconds()).padStart(3, "0").slice(0, 2));
    };
    updateTime();
    const interval = setInterval(updateTime, 100);
    return () => clearInterval(interval);
  }, []);

  // Frame customizer state
  const [selectedFrameStyle, setSelectedFrameStyle] = useState<"gold" | "teak" | "black" | "silver">("gold");

  const frameBorders = {
    gold: "border-[10px] border-[#D4AF37] shadow-[0_0_25px_rgba(212,175,55,0.3)]",
    teak: "border-[12px] border-[#854d0e] shadow-2xl",
    black: "border-[10px] border-[#18181b] shadow-2xl",
    silver: "border-[10px] border-[#94a3b8] shadow-[0_0_20px_rgba(148,163,184,0.3)]",
  };

  const camFeeds = [
    {
      id: 1,
      name: "CAM 01: 4-ROAD JUNCTION",
      img: "https://images.openai.com/static-rsc-4/SMbhe8UEu7DCzm24UhAODMcazLSMy1_VZiSGJUq91b3Zd0qcl8LxOpKIEkcRVxpXwJQtuZ5g_TwVouC1K32C8H375BpFpJPFXGGqI2JcJmfqYFaA4yAdl7KHcGGooO-HrdyTUpW22m-wqtmjCkbM4cRItG8Ypvf2MmOSLxgTIvw?purpose=inline",
      fps: "30 FPS",
      bitrate: "4.2 Mbps",
    },
    {
      id: 2,
      name: "CAM 02: CUSTOMER DESK",
      img: "https://images.openai.com/static-rsc-4/tm1U0GlnbsKS1WYmrqSxxQtmtF2gWvcehpCA17o6QGQ6cXqTJ67SGX80c3LxhECwnJEeHsTiMTd_rMd3cqdO9qpKPvvS73QB4F48PO6sXGnW1P3M72Og7u2Cda1WKae4XgLR4Ov8NbjX0Whs-3cldTCpr4DTJtOtMk0_ZfpAq8c?purpose=inline",
      fps: "30 FPS",
      bitrate: "3.8 Mbps",
    },
    {
      id: 3,
      name: "CAM 03: HOME EXTERIOR",
      img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
      fps: "25 FPS",
      bitrate: "3.5 Mbps",
    },
  ];

  return (
    <section className="w-full py-16 sm:py-24 bg-surface-container-low/50 relative overflow-hidden" id="studios-hub">
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-gradient-to-tr from-brand-orange/5 via-brand-yellow/5 to-transparent blur-3xl pointer-events-none rounded-full" />

      <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-label-code uppercase tracking-wider font-semibold mb-3">
              Three Studios • Distinct Creative Worlds
            </div>
            <h2 className="font-heading-h2 text-3xl sm:text-5xl font-bold text-ink tracking-tight">
              Interactive Studio Experience
            </h2>
          </div>
          <p className="font-body-default text-ink-soft max-w-lg text-sm sm:text-base leading-relaxed">
            Switch between our three specialized verticals below to test live surveillance views, inspect tattoo flash designs, and preview custom museum framing.
          </p>
        </div>

        {/* Tab Controls Bar */}
        <div className="flex items-center gap-3 p-2 rounded-2xl bg-white border border-slate-200 shadow-sm max-w-3xl mb-10 overflow-x-auto">
          <button
            onClick={() => setActiveTab("cctv")}
            className={`flex-1 min-w-[160px] py-3 px-4 rounded-xl font-heading-h3 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === "cctv"
                ? "bg-[#3A0F34] text-[#EAAA00] shadow-md shadow-[#3A0F34]/25"
                : "text-ink-soft hover:text-ink hover:bg-slate-100"
            }`}
          >
            <Video className="w-4 h-4" />
            <span>TN29 CCTV Tech</span>
          </button>

          <button
            onClick={() => setActiveTab("tattoo")}
            className={`flex-1 min-w-[160px] py-3 px-4 rounded-xl font-heading-h3 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === "tattoo"
                ? "bg-[#000000] text-[#FC1D95] shadow-md shadow-[#FC1D95]/30 border border-[#00A3FE]"
                : "text-ink-soft hover:text-ink hover:bg-slate-100"
            }`}
          >
            <Flame className="w-4 h-4 text-[#00A3FE]" />
            <span>Impressive Tattoo</span>
          </button>

          <button
            onClick={() => setActiveTab("photo")}
            className={`flex-1 min-w-[160px] py-3 px-4 rounded-xl font-heading-h3 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === "photo"
                ? "bg-accent-frames text-white shadow-md shadow-amber-600/20"
                : "text-ink-soft hover:text-ink hover:bg-slate-100"
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Happy Frame Photography</span>
          </button>
        </div>

        {/* TAB 1: CCTV Command Terminal */}
        {activeTab === "cctv" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch animate-in fade-in duration-300">
            {/* Terminal Feed View */}
            <div className="lg:col-span-8 rounded-3xl bg-gradient-to-br from-[#DDE3E8] via-[#DDE3E8]/50 to-white border-2 border-[#3A0F34]/15 p-5 sm:p-6 shadow-xl flex flex-col justify-between">
              <div>
                {/* Header bar */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 text-xs font-label-code">
                  <div className="flex items-center gap-2 text-slate-900">
                    <span className="w-2.5 h-2.5 rounded-full bg-status-rec animate-ping"></span>
                    <span className="font-bold text-red-600">FEED ONLINE</span>
                    <span className="text-blue-700">| 4K ULTRA-HD IP STREAM</span>
                  </div>
                  <div className="text-emerald-700 font-mono font-bold">
                    TIME: {time || "17:20:00"}
                  </div>
                </div>

                {/* Main Video Screen with Filters */}
                <div className={`relative h-80 sm:h-[420px] lg:h-[460px] bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-inner ${nightVision ? "brightness-125 contrast-150 grayscale sepia hue-rotate-[90deg]" : ""}`}>
                  <img
                    src={camFeeds[activeCam - 1].img}
                    alt="Active Camera Feed"
                    className="w-full h-full object-contain p-3"
                  />

                  {/* Scanline Overlay */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.15)_50%)] bg-[size:100%_4px] pointer-events-none opacity-20"></div>

                  {/* Cam telemetry overlay */}
                  <div className="absolute top-3 left-3 bg-white/95 px-3 py-1 rounded-xl text-[11px] font-label-code text-slate-900 border border-slate-200 shadow-sm font-semibold">
                    {camFeeds[activeCam - 1].name}
                  </div>

                  <div className="absolute top-3 right-3 bg-white/95 px-3 py-1 rounded-xl text-[11px] font-label-code text-lens-blue font-bold border border-slate-200 shadow-sm">
                    FPS: {camFeeds[activeCam - 1].fps} • {camFeeds[activeCam - 1].bitrate}
                  </div>

                  {/* Motion Detection Box Indicator */}
                  {motionBox && (
                    <div className="absolute top-1/3 left-1/4 w-36 h-28 border-2 border-emerald-500 bg-emerald-500/20 rounded flex items-start justify-end p-1 animate-pulse">
                      <span className="text-[9px] font-label-code bg-emerald-600 text-white px-1.5 py-0.5 rounded font-bold">
                        MOTION 98%
                      </span>
                    </div>
                  )}

                  {nightVision && (
                    <div className="absolute bottom-3 left-3 bg-white/95 text-emerald-700 text-[10px] font-label-code px-2.5 py-1 rounded-lg border border-emerald-300 font-bold shadow-sm">
                      INFRARED NIGHT SENSOR: ENGAGED
                    </div>
                  )}
                </div>

                {/* Camera Selector Switcher */}
                <div className="grid grid-cols-3 gap-3 mt-4">
                  {camFeeds.map((feed) => (
                    <button
                      key={feed.id}
                      onClick={() => setActiveCam(feed.id)}
                      className={`p-2.5 rounded-xl text-left font-label-code text-xs transition-all border ${
                        activeCam === feed.id
                          ? "bg-lens-blue text-white shadow-md border-lens-blue"
                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <div className="font-semibold">{feed.name}</div>
                      <div className="text-[10px] opacity-75 mt-0.5">{feed.fps}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Terminal Interactive Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 mt-5 border-t border-slate-200 text-xs">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setNightVision(!nightVision)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-label-code transition-all ${
                      nightVision
                        ? "bg-emerald-600 text-white border-emerald-500 font-bold"
                        : "bg-white border-slate-200 text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    IR Night Vision: {nightVision ? "ON" : "OFF"}
                  </button>

                  <button
                    onClick={() => setMotionBox(!motionBox)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-label-code transition-all ${
                      motionBox
                        ? "bg-lens-blue text-white border-lens-blue font-bold"
                        : "bg-white border-slate-200 text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    Motion Tracking: {motionBox ? "ACTIVE" : "OFF"}
                  </button>
                </div>

                <span className="font-label-code text-slate-500 text-[11px]">
                  Simulated live telemetry feed from Marandahalli hub
                </span>
              </div>
            </div>

            {/* Terminal Details & Action */}
            <div className="lg:col-span-4 rounded-3xl bg-surface border border-border p-6 sm:p-8 flex flex-col justify-between shadow-lg">
              <div>
                <span className="text-xs font-label-code font-bold uppercase tracking-wider text-lens-blue bg-lens-blue/10 px-3 py-1 rounded-md">
                  Security Engineering
                </span>
                <h3 className="font-heading-h3 text-2xl font-bold text-ink mt-3 mb-3">
                  TN29 Computers Surveillance Hub
                </h3>
                <p className="font-body-default text-sm text-ink-soft mb-6 leading-relaxed">
                  We design, install, and service complete CCTV networks with crystal-clear 4K imaging, night vision, mobile phone live-streaming, and local DVR storage.
                </p>

                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-surface-container-low border border-border/60">
                    <CheckCircle className="w-5 h-5 text-lens-blue shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-heading-h3 text-sm font-semibold text-ink">Free On-Site Survey</h4>
                      <p className="text-xs text-ink-soft">We inspect your home, shop, or farm in Dharmapuri & provide custom camera layout.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-surface-container-low border border-border/60">
                    <CheckCircle className="w-5 h-5 text-lens-blue shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-heading-h3 text-sm font-semibold text-ink">Mobile Live Streaming</h4>
                      <p className="text-xs text-ink-soft">Watch your property anywhere in real time on Android or iPhone with alert notifications.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-surface-container-low border border-border/60">
                    <CheckCircle className="w-5 h-5 text-lens-blue shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-heading-h3 text-sm font-semibold text-ink">Annual AMC & Repair</h4>
                      <p className="text-xs text-ink-soft">Same-day technician visits for camera replacement, power supply fix, and cable repairs.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Link
                  href="/camera"
                  className="w-full h-12 rounded-xl bg-lens-blue text-white font-heading-h3 text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-lens-blue/20 hover:bg-blue-700 active:scale-95 transition-all"
                >
                  <span>View Full Camera Packages</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="tel:+916374904387"
                  className="w-full h-12 rounded-xl bg-surface border border-border text-ink font-heading-h3 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-slate-100 active:scale-95 transition-all"
                >
                  <span>Call Technician: +91 6374904387</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Impressive Tattoo Studioz */}
        {activeTab === "tattoo" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch animate-in fade-in duration-300">
            {/* Tattoo Visual Canvas (Clean & Elegant Purple) */}
            <div className="lg:col-span-8 rounded-3xl bg-gradient-to-br from-purple-50 via-white to-pink-50 border-2 border-purple-200 p-6 sm:p-8 shadow-xl flex flex-col justify-between text-neutral-900">
              <div>
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-purple-200">
                  <div className="flex items-center gap-2">
                    <Flame className="w-5 h-5 text-accent-tattoo" />
                    <span className="font-heading-h3 text-lg font-bold tracking-wider text-purple-950">IMPRESSIVE TATTOO STUDIOZ</span>
                  </div>
                  <span className="font-label-code text-xs px-2.5 py-1 rounded bg-purple-100 text-purple-800 border border-purple-300 font-bold">
                    FOUNDED BY VIJAY
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {/* Tattoo Flash Card 1 */}
                  <div className="group relative rounded-2xl overflow-hidden bg-white border border-purple-200 p-3 hover:border-accent-tattoo transition-colors shadow-sm">
                    <div className="h-48 rounded-xl overflow-hidden mb-3 bg-purple-50 border border-purple-100">
                      <img
                        src="https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=800&q=80"
                        alt="Tattoo Design"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <h4 className="font-heading-h3 text-sm font-bold text-neutral-900">Detailed Portrait &amp; Realism</h4>
                      <span className="text-xs font-label-code text-purple-700 font-bold">BLACK &amp; GREY</span>
                    </div>
                  </div>

                  {/* Tattoo Flash Card 2 */}
                  <div className="group relative rounded-2xl overflow-hidden bg-white border border-purple-200 p-3 hover:border-accent-tattoo transition-colors shadow-sm">
                    <div className="h-48 rounded-xl overflow-hidden mb-3 bg-purple-50 border border-purple-100">
                      <img
                        src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=800&q=80"
                        alt="Tattoo Custom Art"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <h4 className="font-heading-h3 text-sm font-bold text-neutral-900">Custom Sleeve &amp; Script</h4>
                      <span className="text-xs font-label-code text-purple-700 font-bold">FINE-LINE</span>
                    </div>
                  </div>
                </div>

                {/* Hygiene Guarantee Bar */}
                <div className="grid grid-cols-3 gap-3 p-3 rounded-xl bg-purple-100/70 border border-purple-200 text-xs font-label-code text-purple-950 font-semibold">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Sealed Needles</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Autoclave Sterile</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Custom Stenciling</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-purple-200 flex items-center justify-between">
                <span className="text-xs text-neutral-600 font-body-default">
                  Over 120+ unique tattoo flash references available in our Marandahalli studio.
                </span>
                <a
                  href="https://instagram.com/impressive_tattoo_studioz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-purple-700 hover:underline font-semibold"
                >
                  <span>@impressive_tattoo_studioz</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Tattoo Consultation Details */}
            <div className="lg:col-span-4 rounded-3xl bg-white border-2 border-purple-200 p-6 sm:p-8 flex flex-col justify-between shadow-xl">
              <div>
                <span className="text-xs font-label-code font-bold uppercase tracking-wider text-accent-tattoo bg-purple-100 px-3 py-1 rounded-md">
                  Custom Body Art Studio
                </span>
                <h3 className="font-heading-h3 text-2xl font-bold text-ink mt-3 mb-3">
                  Consultation &amp; Tattoo Booking
                </h3>
                <p className="font-body-default text-sm text-ink-soft mb-6 leading-relaxed">
                  Whether it is your very first minimal tattoo or a large custom chest/sleeve piece, Vijay provides a private, 100% sterile consultation and custom stencil design.
                </p>

                <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200 mb-6">
                  <div className="text-xs font-label-code text-purple-800 uppercase font-bold mb-1">Artist In Residence</div>
                  <div className="font-heading-h3 text-lg font-bold text-ink">Vijay</div>
                  <p className="text-xs text-ink-soft mt-1 leading-relaxed">
                    Celebrated local tattoo artist in Marandahalli known for smooth shading, crisp script lettering, and cover-up designs.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <Link
                  href="/tattoo"
                  className="w-full h-12 rounded-xl bg-accent-tattoo text-white font-heading-h3 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-purple-700 active:scale-95 transition-all shadow-md shadow-purple-600/30"
                >
                  <span>Explore Full Tattoo Portfolio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="https://wa.me/918760661182?text=Hi%20Vijay,%20I%20would%20like%20to%20discuss%20a%20tattoo%20design."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-12 rounded-xl bg-emerald-600 text-white font-heading-h3 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-emerald-500 active:scale-95 transition-all shadow-sm"
                >
                  <span>Book Consultation with Vijay (+91 8760661182)</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Happy Frame Photography */}
        {activeTab === "photo" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch animate-in fade-in duration-300">
            {/* Frame Customizer Canvas */}
            <div className="lg:col-span-8 rounded-3xl bg-bg-cream border-2 border-amber-300/60 p-6 sm:p-8 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-amber-200">
                  <div className="flex items-center gap-2 text-accent-frames">
                    <ImageIcon className="w-5 h-5" />
                    <span className="font-heading-h3 text-lg font-bold tracking-wider">LIVE FRAME FINISH SELECTOR</span>
                  </div>
                  <span className="font-label-code text-xs px-2.5 py-1 rounded bg-amber-100 text-accent-frames border border-amber-300">
                    CLICK STYLES BELOW
                  </span>
                </div>

                {/* Simulated Framed Artwork */}
                <div className="relative h-72 sm:h-96 rounded-2xl bg-white p-6 sm:p-8 flex items-center justify-center shadow-inner overflow-hidden">
                  <div className={`relative max-w-sm w-full aspect-[4/3] rounded overflow-hidden transition-all duration-300 ${frameBorders[selectedFrameStyle]}`}>
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFPYbxf8lMqeKjCZhEn5wwe4NxKyQEOjWP0Z30Cymlqn5CFO8F995G9pcJJwJ3lYrYXU54PUskGGDu1dhDcAuIToptA8jax_DQTGnieEtcREsQ3aPvfDJNqx-Xwaz-rIbLs97B7ojCF9koFr31SU-Bo5Oqdxswkzo_qPvUbWB7w3r_Sp0502duVOjHxKRnoBkUCRjvCFO8q3Y3Kxcuxp6GRJO8_nj4iPSGxONbJNk"
                      alt="Framed Wedding Memory"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 right-2 bg-white/95 text-amber-950 text-[10px] font-label-code px-2 py-0.5 rounded backdrop-blur-sm border border-amber-200 shadow-xs font-semibold">
                      STYLE: {selectedFrameStyle.toUpperCase()}
                    </div>
                  </div>
                </div>

                {/* Frame Style Buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
                  <button
                    onClick={() => setSelectedFrameStyle("gold")}
                    className={`p-3 rounded-xl border text-xs font-label-code text-left transition-all ${
                      selectedFrameStyle === "gold"
                        ? "bg-amber-100 border-[#D4AF37] font-bold text-amber-900 shadow-sm"
                        : "bg-white border-amber-200 text-ink-soft hover:bg-amber-50"
                    }`}
                  >
                    <div className="w-4 h-4 rounded-full bg-[#D4AF37] mb-1.5 shadow-xs"></div>
                    <div>Royal Gold Leaf</div>
                    <div className="text-[10px] text-amber-800/70">Archival wedding style</div>
                  </button>

                  <button
                    onClick={() => setSelectedFrameStyle("teak")}
                    className={`p-3 rounded-xl border text-xs font-label-code text-left transition-all ${
                      selectedFrameStyle === "teak"
                        ? "bg-amber-100 border-[#854d0e] font-bold text-amber-900 shadow-sm"
                        : "bg-white border-amber-200 text-ink-soft hover:bg-amber-50"
                    }`}
                  >
                    <div className="w-4 h-4 rounded-full bg-[#854d0e] mb-1.5 shadow-xs"></div>
                    <div>Vintage Teak Wood</div>
                    <div className="text-[10px] text-amber-800/70">Warm natural grain</div>
                  </button>

                  <button
                    onClick={() => setSelectedFrameStyle("black")}
                    className={`p-3 rounded-xl border text-xs font-label-code text-left transition-all ${
                      selectedFrameStyle === "black"
                        ? "bg-amber-100 border-[#18181b] font-bold text-amber-900 shadow-sm"
                        : "bg-white border-amber-200 text-ink-soft hover:bg-amber-50"
                    }`}
                  >
                    <div className="w-4 h-4 rounded-full bg-[#18181b] mb-1.5 shadow-xs"></div>
                    <div>Shadowbox Matte</div>
                    <div className="text-[10px] text-amber-800/70">Modern depth float</div>
                  </button>

                  <button
                    onClick={() => setSelectedFrameStyle("silver")}
                    className={`p-3 rounded-xl border text-xs font-label-code text-left transition-all ${
                      selectedFrameStyle === "silver"
                        ? "bg-amber-100 border-[#94a3b8] font-bold text-amber-900 shadow-sm"
                        : "bg-white border-amber-200 text-ink-soft hover:bg-amber-50"
                    }`}
                  >
                    <div className="w-4 h-4 rounded-full bg-[#94a3b8] mb-1.5 shadow-xs"></div>
                    <div>Champagne Silver</div>
                    <div className="text-[10px] text-amber-800/70">Subtle clean shine</div>
                  </button>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-amber-200 text-xs text-ink-soft">
                All frames built in Marandahalli using UV-filtering glass and acid-free archival matboards.
              </div>
            </div>

            {/* Frame Studio Details */}
            <div className="lg:col-span-4 rounded-3xl bg-surface border border-border p-6 sm:p-8 flex flex-col justify-between shadow-lg">
              <div>
                <span className="text-xs font-label-code font-bold uppercase tracking-wider text-accent-frames bg-amber-100 px-3 py-1 rounded-md">
                  Preservation Artistry
                </span>
                <h3 className="font-heading-h3 text-2xl font-bold text-ink mt-3 mb-3">
                  Happy Frame Photography
                </h3>
                <p className="font-body-default text-sm text-ink-soft mb-6 leading-relaxed">
                  Turn your treasured family moments, wedding portraits, and vintage photos into timeless physical wall art engineered to resist fading for decades.
                </p>

                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-low border border-border/60">
                    <CheckCircle className="w-5 h-5 text-accent-frames shrink-0" />
                    <div>
                      <h4 className="font-heading-h3 text-sm font-semibold text-ink">Custom Dimensions</h4>
                      <p className="text-xs text-ink-soft">From 6×8 wallet keepsakes to 36×48 statement wedding frames.</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-low border border-border/60">
                    <CheckCircle className="w-5 h-5 text-accent-frames shrink-0" />
                    <div>
                      <h4 className="font-heading-h3 text-sm font-semibold text-ink">Scratch &amp; Moisture Sealed</h4>
                      <p className="text-xs text-ink-soft">Hermetically sealed backing protects photos from humidity &amp; dust.</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-low border border-border/60">
                    <CheckCircle className="w-5 h-5 text-accent-frames shrink-0" />
                    <div>
                      <h4 className="font-heading-h3 text-sm font-semibold text-ink">Old Photo Restoration</h4>
                      <p className="text-xs text-ink-soft">Digital repair of torn, creased or faded vintage photos before framing.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Link
                  href="/photography"
                  className="w-full h-12 rounded-xl bg-accent-frames text-white font-heading-h3 text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-amber-600/20 hover:bg-amber-700 active:scale-95 transition-all"
                >
                  <span>Explore Interactive Framing Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="https://wa.me/918760661182?text=Hi,%20I%20would%20like%20to%20order%20a%20custom%20photo%20frame."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-12 rounded-xl bg-surface border border-border text-ink font-heading-h3 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-slate-100 active:scale-95 transition-all"
                >
                  <span>WhatsApp Frame Order: +91 8760661182</span>
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

