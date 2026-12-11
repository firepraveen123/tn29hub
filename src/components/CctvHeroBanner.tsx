"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, ShieldCheck, Video, Phone, Send, Eye, Radio, Sparkles, CheckCircle2, Play, Pause } from "lucide-react";

export default function CctvHeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCamType, setSelectedCamType] = useState<string | null>("Solar Camera");
  const [nightVision, setNightVision] = useState(false);

  const camTypeImages: Record<string, string> = {
    "Solar Camera": "https://images.openai.com/static-rsc-4/k0DXFReRKprFYamcfNqs0yxMXNJDL7dvclRQuV16M_xrz97IuTMHd1niid9UGbEJk_cpXyoKmylFzlC-J8R6SqL2aOO6AbbyExhgaY-uGsMBMxm7aq8jzphybAspP1IN-3DamIbKDXuq7gTbG-c_XGe_I3xD0IJGmuC-4XHpyv0?purpose=inline",
    "Wi-Fi Camera": "https://images.openai.com/static-rsc-4/f7oHbedF4qa3x5O_zylDMC7OgYwEkhaRHurukh-wiHxGvYygGVE8FrnQFWz6OljFieYTK2byRAR8GDqTnFk5p1dvNcW__ytx7kHuHJ_yQkwjWPDfEODPBhyKpwOXYzMGkfULtWzz4xTutlZCx3UJFRPc-bVX_oQ4QXiUR72T3Xc?purpose=inline",
    "Bullet Camera": "https://images.openai.com/static-rsc-4/SMbhe8UEu7DCzm24UhAODMcazLSMy1_VZiSGJUq91b3Zd0qcl8LxOpKIEkcRVxpXwJQtuZ5g_TwVouC1K32C8H375BpFpJPFXGGqI2JcJmfqYFaA4yAdl7KHcGGooO-HrdyTUpW22m-wqtmjCkbM4cRItG8Ypvf2MmOSLxgTIvw?purpose=inline",
    "Dome Camera": "https://images.openai.com/static-rsc-4/tm1U0GlnbsKS1WYmrqSxxQtmtF2gWvcehpCA17o6QGQ6cXqTJ67SGX80c3LxhECwnJEeHsTiMTd_rMd3cqdO9qpKPvvS73QB4F48PO6sXGnW1P3M72Og7u2Cda1WKae4XgLR4Ov8NbjX0Whs-3cldTCpr4DTJtOtMk0_ZfpAq8c?purpose=inline",
    "PTZ Camera": "https://images.openai.com/static-rsc-4/KxSHFDMx7T4PxvtLWipiSF207hxHUNADW7uUiBJbNxmcttuyEgX_qMpurW6dCiduefouGxxdxdj9yLVRWCYSn1VDcWdnzSCmw3LXWPMfsF-k0jl_cIyM2zTM-W32cjnYA7DwwbkTNEmRdO7UtYvdGmqQpHsIfW7TOE1aHR39zAE?purpose=inline",
    "4G SIM Camera": "https://images.openai.com/static-rsc-4/2vuW5igiU1ZEURD6YP8Orn-blCB7w7l2JAl6ZyMukXC_JbNS40-kDN65qOi1_C_xB2GmZbfeYXko2Cq360QvVb23L3u_wpPy_vUBWiOxs61xMXVJbR0DjKWaV8ZDEyfqk_DdihsvpxrM4Gg0GzlAk2Weqna66KiYvXT1I7--fko?purpose=inline",
    "360° Camera": "https://images.openai.com/static-rsc-4/_c9ZGq3SbDkZEqLCcqfvu3GtunDmVk3HJJMd-2ThwkCa5jd9rxyolr9-a5T9Zke57aD3d_qwq2l-A7e6gwNpwzIfXlUpcYLdFvX5iq1LeXSJ3mZoS2KnWwT5mNVxdrs_tuKmYYkjXI3FpKWPqd51qJhJHdF96vyNSKDYcJro7zI?purpose=inline",
    "Night Vision Camera": "https://images.openai.com/static-rsc-4/WA4dU7N5fyiPq39JgrVHhi42cZdhicJ4ibMSshsHeI-9HQQPSpLcI28RhXAFXa4WH0HT4YapmValKr8sQH2YrfoFERrYMQJWdd03NLeWKLUcvmLGEt_VicPgnThu_N5_8derK6bcM0ldPuys582rS7NMP_rGFSMXY2nINY9k6UI?purpose=inline",
    "IP PoE Camera": "https://images.openai.com/static-rsc-4/ZYHr2W_vvF1Q4ednioH0SlrQ66sKxo797QxeTOeaZ_i3rHTYvT1xTLAinChfQSESdXiF3fgYuiKbVDkkiE2uKxblarKepXS40RA3985A4f7-Ir9l_ZwN5gGzCIxj4u3PixMzSjABE6OlemChDmYTHdTVOMVIy2uXyXvvcgUgwfY?purpose=inline",
  };
  const [isPlaying, setIsPlaying] = useState(true);
  const [time, setTime] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);

  const slides = [
    {
      id: 1,
      tag: "NEXT-GEN SECURITY ARCHITECTURE",
      title: "Innovative Solutions For Security Systems",
      highlight: "In Marandahalli",
      desc: "Protect your property with enterprise-grade 4K surveillance, AI human & vehicle detection, crystal-clear color night vision, and instant smartphone streaming anywhere in the world.",
      img: "https://images.openai.com/static-rsc-4/1rBI-uZ2j2-RpXQuDBIf9fBLb4aVdYx1CQjqq6mntlGA-dj_8l7iIsGErdyZaYiKXyAq4EZzg5mOiEumMkl530QutRW8Zao24QN10ErNL-WPzhIiQC4a0B-n3Nw6pMqcKUAMnWWJprg6PSTahbzk_bjnbKM9V1fmW6-lR4WvABM?purpose=inline",
      cta1Text: "Get Free Quote",
      cta1Link: "https://wa.me/916374904387?text=Hi%20TN29,%20I%20would%20like%20a%20free%20CCTV%20quote%20for%20my%20property.",
      cta2Text: "Explore Packages",
      cta2Link: "#all-security-services",
      features: ["4K Ultra-HD Clarity", "ColorVu Night Vision", "Remote Phone App"],
      camCode: "CAM-01 // CEILING DOME 4K",
    },
    {
      id: 2,
      tag: "SMART AI MOTION SURVEILLANCE",
      title: "Intelligent AI Detection & Mobile Alerts",
      highlight: "Zero False Alarms",
      desc: "Advanced smart analytics distinguish humans and vehicles from animals or rain. Get notified instantly on your phone with live snapshots the moment boundary crossing occurs.",
      img: "https://images.openai.com/static-rsc-4/Qv3Mhf1dwhTYxDb2-PM7eMZrIQQ_LPyaL9ATDWJPLhdZ2QYwaX_D6Maibc5u93uO4phlJX2UN23hTNsVC2NKNS0MboVZ3pvgjrale27FM13KnKFIX-PkGBPJhpXWFMCyg9VN5UYifnjwnac72c2uor-16L5XQOGb-hhEbYBZ4M4?purpose=inline",
      cta1Text: "Book Site Survey",
      cta1Link: "https://wa.me/916374904387?text=Hi%20TN29,%20I%20would%20like%20to%20book%20a%20free%20CCTV%20site%20survey.",
      cta2Text: "Call Technician",
      cta2Link: "tel:+916374904387",
      features: ["Human & Vehicle AI Filter", "Two-Way Audio Siren", "Cloud & Local NVR"],
      camCode: "CAM-02 // PERIMETER BULLET AI",
    },
    {
      id: 3,
      tag: "AGRICULTURAL & COMMERCIAL GRADE",
      title: "High-Range PTZ & Solar 4G Cameras",
      highlight: "Farmlands & Estates",
      desc: "Heavy-duty 360-degree rotating speed domes with 25x optical zoom, wirefree solar-powered options for farmlands, and rugged weather-resistant alloy bodies designed for extreme conditions.",
      img: "https://images.openai.com/static-rsc-4/RUpeNswNdo7BLfYzw3MqvBSuFHm_ZcmlBt9j5Di3EpUdSvimq7_R75glYNYOil4B4bfTNx1bteoKGKFIWhLOXV7466s5MiZHFp1XLtGVs179GZSIRqKBFaHStrnmTpgWzTMRFbXdt89igJT8GwaskYL1cEZ5bM-MNSWVYM4vDPw?purpose=inline",
      cta1Text: "Commercial Inquiry",
      cta1Link: "https://wa.me/916374904387?text=Hi%20TN29,%20I%20need%20commercial%20or%20farmhouse%20CCTV%20installation.",
      cta2Text: "View Completed Work",
      cta2Link: "#cctv-projects",
      features: ["360° Endless Pan-Tilt", "25x Optical Zoom", "Solar 4G Wirefree"],
      camCode: "CAM-03 // PTZ HIGH-MAST 360",
    },
  ];

  // Auto slide loop
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Auto-slide through all 9 camera types every 3 seconds
  useEffect(() => {
    const camKeys = Object.keys(camTypeImages);
    const camTimer = setInterval(() => {
      setSelectedCamType((prev) => {
        const idx = prev ? camKeys.indexOf(prev) : -1;
        return camKeys[(idx + 1) % camKeys.length];
      });
    }, 3000);
    return () => clearInterval(camTimer);
  }, []);

  // Digital clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-IN", { hour12: false }));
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

  const slide = slides[currentSlide];

  return (
    <section className="relative w-full min-h-[580px] lg:min-h-[640px] bg-[#DDE3E8] text-[#3A0F34] overflow-hidden flex flex-col justify-between border-b border-[#3A0F34]/15">
      
      {/* ─── LIVE BACKGROUND VIDEO + ICE SILVER & AUBERGINE AMBIENT OVERLAY ─── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        {/* Background Looping CCTV Video */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster={slide.img}
          className="w-full h-full object-cover object-right lg:object-center opacity-25 filter saturate-125"
        >
          <source src="/videos/cctv-loop.mp4" type="video/mp4" />
        </video>

        {/* Soft Ice Silver & Luminous White gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#DDE3E8] via-[#DDE3E8]/90 to-[#DDE3E8]/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-transparent to-[#DDE3E8]/95" />

        {/* Subtle Aubergine & Marigold Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#3A0F34]/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#EAAA00]/15 blur-3xl" />

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(58,15,52,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(58,15,52,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* ─── TOP TELEMETRY STATUS HEADER ─── */}
      <div className="relative z-10 w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#3A0F34]/15 text-xs font-label-code">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#3A0F34]/15 text-[#3A0F34] shadow-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EAAA00] animate-ping" />
              <span className="font-bold text-[#3A0F34]">REC [ACTIVE]</span>
            </div>
            <span className="hidden sm:inline-block text-[#3A0F34] font-bold">{slide.camCode}</span>
            <span className="hidden md:inline-block text-[#3A0F34]/70">FPS: 30.0 • BITRATE: 4.8 Mbps</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Video Play/Pause Controller */}
            <button
              onClick={toggleVideo}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#3A0F34]/15 bg-white/90 hover:bg-white text-xs text-[#3A0F34] font-label-code font-semibold shadow-xs transition-all cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 text-[#3A0F34]" /> : <Play className="w-3.5 h-3.5 text-[#EAAA00]" />}
              <span>{isPlaying ? "Live Video" : "Paused"}</span>
            </button>

            {/* Interactive Night Vision Toggle */}
            <button
              onClick={() => setNightVision(!nightVision)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-label-code font-semibold transition-all shadow-xs cursor-pointer ${
                nightVision
                  ? "bg-[#3A0F34] text-[#EAAA00] border-[#3A0F34] font-bold"
                  : "bg-white/90 text-[#3A0F34] border-[#3A0F34]/15 hover:bg-white"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>IR Night Vision: {nightVision ? "ON" : "OFF"}</span>
            </button>

            <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#3A0F34]/15 text-[#3A0F34] font-mono shadow-xs font-semibold">
              TIME: {time || "17:30:00"} IST
            </div>
          </div>
        </div>
      </div>

      {/* ─── MAIN BANNER CONTENT (KINETIC SLIDE ANIMATION) ─── */}
      <div className="relative z-10 w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            
            {/* Left Column: Headline, Description & Action Buttons */}
            <div className="lg:col-span-6 max-w-2xl">
              {/* Eyebrow Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3A0F34] text-[#EAAA00] text-xs font-label-code uppercase tracking-wider font-bold mb-5 shadow-md">
                <Radio className="w-3.5 h-3.5 text-[#EAAA00] animate-pulse" />
                <span>{slide.tag}</span>
              </div>

              {/* Hero Headline */}
              <h1 className="font-heading-h1 font-black text-3xl sm:text-5xl lg:text-6xl text-[#3A0F34] tracking-tight leading-[1.1] mb-5">
                {slide.title}{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EAAA00] via-amber-500 to-[#3A0F34]">
                  {slide.highlight}
                </span>
              </h1>

              {/* Subtitle Description */}
              <p className="font-body-default text-[#3A0F34]/80 text-sm sm:text-base lg:text-lg mb-8 leading-relaxed max-w-2xl font-normal">
                {slide.desc}
              </p>

              {/* Feature Highlights Pills */}
              <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-10">
                {slide.features.map((feat) => (
                  <div
                    key={feat}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/95 border border-[#3A0F34]/15 text-xs sm:text-sm font-semibold text-[#3A0F34] shadow-xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#EAAA00] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Dual Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <a
                  href={slide.cta1Link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto h-13 px-8 rounded-full bg-[#3A0F34] hover:bg-[#4e1746] text-white font-heading-h3 text-sm sm:text-base font-bold flex items-center justify-center gap-2.5 shadow-lg shadow-[#3A0F34]/25 hover:scale-105 active:scale-95 transition-all"
                >
                  <Send className="w-4 h-4 text-[#EAAA00]" />
                  <span>{slide.cta1Text}</span>
                </a>

                <a
                  href={slide.cta2Link}
                  className="w-full sm:w-auto h-13 px-8 rounded-full bg-[#EAAA00] hover:bg-amber-500 text-[#3A0F34] font-heading-h3 text-sm sm:text-base font-extrabold flex items-center justify-center gap-2.5 shadow-md shadow-[#EAAA00]/30 hover:scale-105 active:scale-95 transition-all"
                >
                  <span>{slide.cta2Text}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Live Video/Camera Viewfinder Feed Card */}
            <div className="lg:col-span-6 relative">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative rounded-3xl overflow-hidden bg-white border-4 border-white shadow-2xl group"
              >
                <div className="relative h-[360px] sm:h-[440px] lg:h-[500px] w-full bg-white">
                  <img
                    src={selectedCamType ? camTypeImages[selectedCamType] : slide.img}
                    alt={selectedCamType ?? slide.title}
                    className={`w-full h-full object-contain p-4 pb-24 transition-all duration-700 ${
                      nightVision ? "brightness-125 contrast-150 grayscale filter invert-[0.15]" : ""
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A0F34]/40 via-transparent to-[#3A0F34]/10" />

                  {/* Live Scanning Reticle */}
                  <div className="absolute top-3 left-3 flex items-center gap-2 bg-white/95 backdrop-blur-md px-3 py-1 rounded-xl text-[#3A0F34] font-label-code text-[11px] border border-[#3A0F34]/15 shadow-sm font-bold">
                    <span className="w-2 h-2 rounded-full bg-[#EAAA00] animate-ping"></span>
                    <span>OPTICAL LENS VIEW</span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {Object.keys(camTypeImages).map((camType) => {
                        const isSelected = selectedCamType === camType;
                        return (
                          <button
                            key={camType}
                            type="button"
                            onClick={() => setSelectedCamType(isSelected ? null : camType)}
                            className={`px-2 py-0.5 rounded-lg text-[10px] font-label-code font-bold backdrop-blur-md border transition-all cursor-pointer ${
                              isSelected
                                ? "bg-[#EAAA00] text-[#3A0F34] border-[#EAAA00] shadow-sm"
                                : "bg-[#3A0F34]/85 text-white border-white/15 hover:bg-[#3A0F34]"
                            }`}
                          >
                            {camType}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-label-code text-[#3A0F34] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#3A0F34]/15 shadow-md">
                      <span className="text-[#3A0F34] font-extrabold">HIKVISION ULTRA-HD</span>
                      <span className="text-emerald-700 font-bold">100% SIGNAL</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>

      {/* ─── BOTTOM SLIDER CONTROLS & PARTNER BADGES (LIGHT THEME) ─── */}
      <div className="relative z-10 w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 pb-8">
        <div className="flex items-center justify-between border-t border-slate-200/90 pt-4">
          
          {/* Brand authorized badge */}
          <div className="hidden sm:flex items-center gap-2 text-xs text-neutral-500 font-label-code">
            <ShieldCheck className="w-4 h-4 text-lens-blue" />
            <span>Authorized Deployments: HIKVISION • CP PLUS • DAHUA</span>
          </div>

          {/* Slider Pagination & Arrow Paddles */}
          <div className="flex items-center gap-4 mx-auto sm:mx-0">
            {/* Prev Button */}
            <button
              onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
              className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-100 flex items-center justify-center text-neutral-700 transition-all hover:scale-110 active:scale-90 shadow-xs"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Indicator Dots */}
            <div className="flex items-center gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`transition-all ${
                    currentSlide === idx
                      ? "w-8 h-2.5 rounded-full bg-emerald-500 shadow-xs"
                      : "w-2.5 h-2.5 rounded-full bg-slate-300 hover:bg-slate-400"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
              className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-100 flex items-center justify-center text-neutral-700 transition-all hover:scale-110 active:scale-90 shadow-xs"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="hidden lg:block text-xs font-label-code text-neutral-500 font-semibold">
            0{currentSlide + 1} / 0{slides.length}
          </div>

        </div>
      </div>

    </section>
  );
}
