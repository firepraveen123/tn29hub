"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, ShieldCheck, Video, Phone, Send, Eye, Radio, Sparkles, CheckCircle2, Play, Pause } from "lucide-react";

export default function CctvHeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [nightVision, setNightVision] = useState(false);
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
      img: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1920&q=80",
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
      img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1920&q=80",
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
      img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=80",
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
                <div className="relative h-80 sm:h-96 lg:h-[420px] w-full">
                  <img
                    src={slide.img}
                    alt={slide.title}
                    className={`w-full h-full object-cover transition-all duration-700 ${
                      nightVision ? "brightness-125 contrast-150 grayscale filter invert-[0.15]" : ""
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A0F34]/40 via-transparent to-[#3A0F34]/10" />

                  {/* Live Scanning Reticle */}
                  <div className="absolute top-3 left-3 flex items-center gap-2 bg-white/95 backdrop-blur-md px-3 py-1 rounded-xl text-[#3A0F34] font-label-code text-[11px] border border-[#3A0F34]/15 shadow-sm font-bold">
                    <span className="w-2 h-2 rounded-full bg-[#EAAA00] animate-ping"></span>
                    <span>OPTICAL LENS VIEW</span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-label-code text-[#3A0F34] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#3A0F34]/15 shadow-md">
                    <span className="text-[#3A0F34] font-extrabold">HIKVISION ULTRA-HD</span>
                    <span className="text-emerald-700 font-bold">100% SIGNAL</span>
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
