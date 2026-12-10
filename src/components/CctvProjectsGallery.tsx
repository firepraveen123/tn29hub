"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Eye, ExternalLink, Send, ShieldCheck, CheckCircle2, Video, Phone } from "lucide-react";

export default function CctvProjectsGallery() {
  const [activeFilter, setActiveFilter] = useState<"all" | "agriculture" | "construction" | "residential" | "commercial">("all");

  const projects = [
    {
      id: 1,
      category: "agriculture",
      categoryName: "Agricultural Security",
      title: "Wirefree Solar 4G Agricultural Field & Borewell Security",
      location: "Marandahalli Rural Agricultural Zone",
      specs: "Solar 4G PTZ Camera + 360° Remote Pan-Tilt + Borewell Motor Room Guard + Animal Detection",
      img: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=800&q=80",
      status: "COMPLETED",
      highlight: "No Electricity / WiFi Needed",
    },
    {
      id: 2,
      category: "construction",
      categoryName: "Construction Field",
      title: "Active Construction Site & Material Yard Surveillance",
      location: "Vellchandai 4-Road Commercial Project",
      specs: "High-Mast Heavy Duty Bullet Cameras + Steel & Cement Theft Prevention + 24/7 Remote Viewing",
      img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
      status: "COMPLETED",
      highlight: "Theft & Intrusion Alert",
    },
    {
      id: 3,
      category: "residential",
      categoryName: "Home Safety",
      title: "Independent Villa & Family Home Complete Safety",
      location: "Marandahalli Town Center",
      specs: "4x 4K ColorVu 24/7 Full Color Night-Vision + Smart Doorbell + Mobile App For All Family Members",
      img: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80",
      status: "COMPLETED",
      highlight: "24/7 Color Night-Vision",
    },
    {
      id: 4,
      category: "agriculture",
      categoryName: "Agricultural Security",
      title: "Coconut & Mango Grove Farmland Perimeter Security",
      location: "Palacode - Marandahalli Farm Belt",
      specs: "Extreme Weatherproof IP67 Bullet Cameras + Long Distance Night IR 80m + Battery Backup",
      img: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
      status: "COMPLETED",
      highlight: "Zero Wire Perimeter",
    },
    {
      id: 5,
      category: "commercial",
      categoryName: "Commercial & Retail",
      title: "Supermarket, Retail Store & Billing Counter Surveillance",
      location: "Vellchandai Main Bazaar, Marandahalli",
      specs: "8x 4K Ultra-HD Ceiling Domes + Cash Register Two-Way Audio + 30-Day NVR Storage",
      img: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=800&q=80",
      status: "COMPLETED",
      highlight: "Cash Counter Audio Mic",
    },
    {
      id: 6,
      category: "construction",
      categoryName: "Construction Field",
      title: "Multi-Floor Building Construction & Worker Safety",
      location: "Dharmapuri Commercial Highway Project",
      specs: "360° Optical Zoom Speed Dome + Time-Lapse Site Progress Recording + Temporary Pole Cabling",
      img: "https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=800&q=80",
      status: "COMPLETED",
      highlight: "Time-Lapse Site Progress",
    },
    {
      id: 7,
      category: "residential",
      categoryName: "Home Safety",
      title: "Residential Gated Compound Wall & Gate Barrier Protection",
      location: "Near Vellchandai 4-Road",
      specs: "Strobe Siren Floodlight Cameras + Active Deterrence Two-Way Audio + Vehicle Detection",
      img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      status: "COMPLETED",
      highlight: "Active Siren Deterrence",
    },
    {
      id: 8,
      category: "commercial",
      categoryName: "Warehouse & Industrial",
      title: "Industrial Logistics Warehouse & Fleet Loading Bay",
      location: "Dharmapuri SIPCOT / Industrial Area",
      specs: "16x 4K IP Bullet Cameras + Gigabit PoE Switch + Vehicle Number Plate Recognition (ANPR)",
      img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
      status: "COMPLETED",
      highlight: "Vehicle ANPR System",
    },
  ];

  const filteredProjects = activeFilter === "all" ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <section className="w-full py-16 sm:py-24 bg-surface relative overflow-hidden" id="cctv-projects">
      <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <div className="w-12 h-1 bg-[#EAAA00] mx-auto rounded-full mb-3" />
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3A0F34] text-[#EAAA00] text-xs font-label-code font-bold uppercase tracking-wider mb-3 shadow-sm">
            Real Deployments &amp; Case Studies
          </div>
          <h2 className="font-heading-h2 font-black text-3xl sm:text-5xl text-[#3A0F34] tracking-tight mb-4">
            Our Security Projects &amp; Sectors
          </h2>
          <p className="font-body-default text-[#3A0F34]/80 text-sm sm:text-base leading-relaxed">
            From remote agricultural farmlands and high-risk construction sites to modern residential homes and bustling retail showrooms, discover verified CCTV installations engineered by Barath M &amp; TN29 Computers.
          </p>
        </motion.div>

        {/* Filter Navigation Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-12 flex-wrap">
          <button
            onClick={() => setActiveFilter("all")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-heading-h3 font-semibold transition-all cursor-pointer ${
              activeFilter === "all"
                ? "bg-[#3A0F34] text-[#EAAA00] shadow-md shadow-[#3A0F34]/30 scale-105"
                : "bg-[#DDE3E8]/70 text-[#3A0F34] hover:bg-[#DDE3E8]"
            }`}
          >
            All Projects ({projects.length})
          </button>

          <button
            onClick={() => setActiveFilter("agriculture")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-heading-h3 font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeFilter === "agriculture"
                ? "bg-[#3A0F34] text-[#EAAA00] shadow-md shadow-[#3A0F34]/30 scale-105"
                : "bg-[#DDE3E8]/70 text-[#3A0F34] hover:bg-[#DDE3E8]"
            }`}
          >
            <span>🌾 Agricultural &amp; Farm Fields</span>
          </button>

          <button
            onClick={() => setActiveFilter("construction")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-heading-h3 font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeFilter === "construction"
                ? "bg-[#3A0F34] text-[#EAAA00] shadow-md shadow-[#3A0F34]/30 scale-105"
                : "bg-[#DDE3E8]/70 text-[#3A0F34] hover:bg-[#DDE3E8]"
            }`}
          >
            <span>🏗️ Construction Sites &amp; Yards</span>
          </button>

          <button
            onClick={() => setActiveFilter("residential")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-heading-h3 font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeFilter === "residential"
                ? "bg-[#3A0F34] text-[#EAAA00] shadow-md shadow-[#3A0F34]/30 scale-105"
                : "bg-[#DDE3E8]/70 text-[#3A0F34] hover:bg-[#DDE3E8]"
            }`}
          >
            <span>🏡 Home Safety &amp; Villas</span>
          </button>

          <button
            onClick={() => setActiveFilter("commercial")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-heading-h3 font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeFilter === "commercial"
                ? "bg-[#3A0F34] text-[#EAAA00] shadow-md shadow-[#3A0F34]/30 scale-105"
                : "bg-[#DDE3E8]/70 text-[#3A0F34] hover:bg-[#DDE3E8]"
            }`}
          >
            <span>🏪 Commercial &amp; Retail</span>
          </button>
        </div>

        {/* 6-Card Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((p) => (
            <div
              key={p.id}
              className="group rounded-3xl bg-surface border border-border shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Image Container with Badges */}
                <div className="relative h-60 w-full overflow-hidden bg-slate-100">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent"></div>

                  {/* Top Status Tags */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-slate-900 font-label-code text-[10px] font-bold tracking-wider shadow-sm border border-slate-200">
                      {p.status}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-lens-blue text-white font-label-code text-[10px] font-bold uppercase tracking-wider shadow-sm">
                      TN29 Certified
                    </span>
                  </div>

                  {/* Highlight Feature Pill */}
                  <div className="absolute bottom-3 left-3">
                    <span className="px-3 py-1 rounded-xl bg-white/90 backdrop-blur-md text-ink text-[11px] font-label-code font-bold shadow-md flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      {p.highlight}
                    </span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6">
                  {/* Category & Location */}
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-label-code font-bold uppercase tracking-wider text-lens-blue">
                      {p.categoryName}
                    </span>
                    <span className="text-ink-soft text-[11px] flex items-center gap-1">
                      <span className="material-symbols-outlined text-[13px] text-brand-orange">location_on</span>
                      {p.location.split(",")[0]}
                    </span>
                  </div>

                  <h3 className="font-heading-h3 text-lg sm:text-xl font-bold text-ink mb-3 group-hover:text-lens-blue transition-colors leading-snug">
                    {p.title}
                  </h3>

                  <div className="p-3 rounded-2xl bg-surface-container-low/60 border border-border/80 mb-4 text-xs font-body-default text-ink leading-relaxed">
                    <span className="font-bold text-ink-soft block text-[10px] uppercase font-label-code mb-1">
                      Specifications &amp; Hardware:
                    </span>
                    {p.specs}
                  </div>
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="px-6 pb-6 pt-0">
                <a
                  href={`https://wa.me/916374904387?text=Hi%20Barath%20M,%20I%20am%20interested%20in%20a%20setup%20like%20your%20project:%20${encodeURIComponent(p.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 rounded-xl bg-surface border-2 border-emerald-500/80 hover:bg-emerald-600 text-emerald-700 hover:text-white font-heading-h3 text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all active:scale-95"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  <span>Inquire This Package on WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Direct CTA Box (Deep Aubergine & Marigold) */}
        <div className="mt-14 p-6 sm:p-10 rounded-3xl bg-[#3A0F34] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl shadow-[#3A0F34]/30 border border-[#EAAA00]/30">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-14 h-14 rounded-2xl bg-[#EAAA00] text-[#3A0F34] flex items-center justify-center shrink-0 shadow-sm">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold font-heading-h3 text-white">
                Have a farm, construction yard, or home to protect?
              </h3>
              <p className="text-xs sm:text-sm text-[#DDE3E8] font-body-default mt-1 leading-relaxed">
                Barath M will personally inspect your site across Marandahalli or Dharmapuri and design a customized camera plan.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:+916374904387"
              className="h-12 px-6 rounded-xl bg-white/10 hover:bg-white/20 text-white font-heading-h3 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all border border-white/20"
            >
              <Phone className="w-4 h-4 text-[#EAAA00]" />
              <span>Call +91 6374904387</span>
            </a>
            <a
              href="https://wa.me/916374904387?text=Hi%20Barath,%20I%20would%20like%20to%20book%20a%20free%20CCTV%20site%20inspection."
              target="_blank"
              rel="noopener noreferrer"
              className="h-12 px-6 rounded-xl bg-[#EAAA00] hover:bg-amber-500 text-[#3A0F34] font-heading-h3 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 shadow-lg shadow-[#EAAA00]/25 transition-all active:scale-95"
            >
              <span className="material-symbols-outlined text-[18px]">calendar_month</span>
              <span>Book Site Survey</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
