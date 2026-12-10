"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  Sparkles, 
  Video, 
  Phone, 
  CheckCircle2, 
  ArrowRight,
  Sun,
  HardHat,
  Home,
  Store,
  Factory,
  GraduationCap
} from "lucide-react";

export default function CctvAllServicesSector() {
  const [activeSector, setActiveSector] = useState<number>(0);

  const sectors = [
    {
      id: "agri",
      icon: Sun,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-300",
      badge: "🌾 Agricultural & Farmland Security",
      title: "Wirefree Solar 4G Agricultural Field Security",
      tagline: "Designed specifically for farmlands, borewells, and mango/coconut groves with zero electricity or broadband cabling.",
      img: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1000&q=80",
      features: [
        "4G SIM Card & High-Efficiency Solar Panel Integration",
        "Borewell & Motor Room Anti-Theft Night Alerts",
        "PIR Human & Wild Animal Intrusion Alarm to Phone",
        "360° Remote Pan-Tilt-Zoom across Acres of Crops",
        "Battery backup lasting up to 3 rainy / cloudy days",
      ],
      packageIncludes: "Solar 4G PTZ Camera + 60W Solar Panel + Lithium Storage + Pole Mounting + Mobile Setup",
      whatsappMsg: "Hi Barath, I need a quote for Agricultural Field Solar 4G CCTV camera installation for my farm.",
    },
    {
      id: "const",
      icon: HardHat,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-300",
      badge: "🏗️ Construction & Infrastructure Sites",
      title: "Building Construction Site & Yard Protection",
      tagline: "Heavy-duty perimeter surveillance protecting valuable steel, cement bags, electrical cables, and machinery from theft.",
      img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80",
      features: [
        "Temporary Pole Mounts & Relocatable Camera Racks",
        "High-Power Strobe Sirens & Perimeter Virtual Line Tripwire",
        "24/7 Mobile Cloud Monitoring for Project Engineers & Owners",
        "Time-Lapse Site Construction Progress Recording",
        "Weatherproof IP67 Heavy Metal Casing resisting cement dust",
      ],
      packageIncludes: "4 to 8 Heavy Duty Bullet Cameras + NVR + High-Decibel Siren + Mobile App Multi-User Access",
      whatsappMsg: "Hi Barath, I need a quote for CCTV surveillance at an active construction site.",
    },
    {
      id: "home",
      icon: Home,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-300",
      badge: "🏡 Home Safety & Residential Villas",
      title: "Family Home Perimeter & Smart Doorbell Safety",
      tagline: "Keep your children, elders, and property safe with crystal-clear 24/7 color night vision and smartphone intercom.",
      img: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1000&q=80",
      features: [
        "ColorVu 24/7 Full Color Night Vision (No pitch black screens)",
        "Smart Video Doorbell with 2-Way Audio to speak to visitors",
        "Front Porch, Terrace & Car Parking Blindspot Coverage",
        "Instant Push Notifications when someone enters property gate",
        "Clean concealed conduit wiring maintaining house aesthetics",
      ],
      packageIncludes: "4x 4K Color Cameras + 1TB Surveillance HDD + 4-Channel NVR + Family Mobile App Setup",
      whatsappMsg: "Hi Barath, I need a quote for a complete home security camera setup for my villa.",
    },
    {
      id: "retail",
      icon: Store,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-300",
      badge: "🏪 Commercial Retail & Showrooms",
      title: "Supermarket, Showroom & Cash Counter Intelligence",
      tagline: "Combat shoplifting, safeguard cash registers, and resolve customer billing disputes with HD audio & optical clarity.",
      img: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1000&q=80",
      features: [
        "Bi-Directional High-Fidelity Audio Mic over Cash Counter",
        "Wide-Angle Ceiling Dome Cameras eliminating blind aisle corners",
        "Face Detection & Footfall Customer Counting Analytics",
        "Simultaneous live viewing on manager’s smartphone & office PC",
        "30-day continuous loop recording on surveillance hard drive",
      ],
      packageIncludes: "8x HD Dome Cameras + 2TB NVR + Mic System + Central Monitor Wall Setup",
      whatsappMsg: "Hi Barath, I need a commercial CCTV setup for my retail shop / showroom.",
    },
    {
      id: "industrial",
      icon: Factory,
      color: "text-rose-600",
      bgColor: "bg-rose-50",
      borderColor: "border-rose-300",
      badge: "🏭 Warehouses & Industrial Sheds",
      title: "Logistics Warehouse & Factory Floor Security",
      tagline: "Long-range optical surveillance designed for large manufacturing floors, inventory racks, and truck loading bays.",
      img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80",
      features: [
        "100-Meter Night Vision High-Gain Infrared Illumination",
        "Automatic Number Plate Recognition (ANPR) for Truck Gates",
        "Gigabit PoE Network Switches with Surge & Lightning Protection",
        "Centralized Server Rack & Multi-Monitor Security Cabin Setup",
        "Priority Annual Maintenance Contract (AMC) Response",
      ],
      packageIncludes: "16x 4K Bullet Cameras + 4TB NVR + Server Rack + Heavy Metal Conduit Trunking",
      whatsappMsg: "Hi Barath, I need a CCTV and network infrastructure quote for our warehouse / factory.",
    },
    {
      id: "edu",
      icon: GraduationCap,
      color: "text-cyan-600",
      bgColor: "bg-cyan-50",
      borderColor: "border-cyan-300",
      badge: "🏫 Schools, Colleges & Hostels",
      title: "Institutional & Campus Perimeter Safety",
      tagline: "Complete campus safety for schools, colleges, student hostels, and bus parking facilities.",
      img: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80",
      features: [
        "Corridor, Main Gate & Campus Playground Wide Coverage",
        "Role-Based Access for Principal, Security Staff & Management",
        "Student Safety & Anti-Bullying Zone Monitoring",
        "School Bus Depot & Gate Vehicle Log Recording",
        "Scheduled AMC maintenance during school vacations",
      ],
      packageIncludes: "16 to 32 Cameras + Multi-Channel Control Console + Scheduled Maintenance",
      whatsappMsg: "Hi Barath, I would like to inquire about institutional campus CCTV installation.",
    },
  ];

  const current = sectors[activeSector];

  return (
    <section className="w-full py-16 sm:py-24 bg-gradient-to-b from-[#DDE3E8] via-[#DDE3E8]/60 to-white text-[#3A0F34] relative overflow-hidden border-b border-[#3A0F34]/15" id="all-security-services">
      {/* Subtle Aubergine Dot Grid */}
      <div className="absolute inset-0 opacity-35 pointer-events-none bg-[radial-gradient(#3A0F3418_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3A0F34] text-[#EAAA00] text-xs font-label-code font-bold uppercase tracking-wider mb-3 shadow-sm">
            Comprehensive Industry Solutions
          </div>
          <h2 className="font-heading-h2 font-black text-3xl sm:text-5xl text-[#3A0F34] tracking-tight mb-4">
            All CCTV Security Services Available
          </h2>
          <p className="font-body-default text-[#3A0F34]/80 text-sm sm:text-base leading-relaxed">
            Whether securing remote rural agricultural fields, heavy-equipment construction yards, luxury family homes, or busy commercial showrooms, TN29 Computers delivers custom-engineered surveillance.
          </p>
        </motion.div>

        {/* Sector Navigation Selector Tabs (Ice Silver, Deep Aubergine & Marigold) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {sectors.map((s, idx) => {
            const Icon = s.icon;
            const isSelected = idx === activeSector;
            return (
              <motion.button
                key={s.id}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveSector(idx)}
                className={`p-3.5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between h-28 group cursor-pointer ${
                  isSelected
                    ? "bg-[#3A0F34] text-white border-2 border-[#EAAA00] shadow-lg shadow-[#3A0F34]/20 scale-[1.02]"
                    : "bg-white/90 border-[#3A0F34]/15 hover:border-[#EAAA00] hover:bg-white shadow-xs text-[#3A0F34]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    isSelected ? "bg-[#EAAA00] text-[#3A0F34]" : `${s.bgColor} ${s.color}`
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-[#EAAA00] animate-pulse"></span>
                  )}
                </div>
                <div>
                  <div className={`text-xs font-bold leading-tight ${isSelected ? "text-white" : "text-[#3A0F34]"}`}>
                    {s.badge.split(" ")[1]}
                  </div>
                  <div className={`text-[10px] font-label-code truncate ${isSelected ? "text-[#DDE3E8]" : "text-[#3A0F34]/65"}`}>
                    {s.badge.split(" ").slice(2).join(" ")}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Sector Deep Dive Showcase Card (Animated Transition) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.98, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -12 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="rounded-3xl bg-white border-2 border-[#3A0F34]/15 p-6 sm:p-10 shadow-xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Visual Left Showcase */}
            <div className="lg:col-span-6 relative h-72 sm:h-96 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-lg group">
              <img
                src={current.img}
                alt={current.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>

              {/* Overlay Badge */}
              <div className="absolute top-4 left-4">
                <span className="px-3.5 py-1.5 rounded-xl bg-white/95 backdrop-blur-md text-neutral-900 font-label-code text-xs font-bold border border-slate-200 shadow-sm">
                  {current.badge}
                </span>
              </div>

              {/* Bottom Package Strip */}
              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200 text-xs text-neutral-800 shadow-md">
                <span className="text-[10px] font-label-code text-brand-orange uppercase block font-bold mb-0.5">
                  Package Hardware Config:
                </span>
                <span className="font-semibold text-neutral-900">{current.packageIncludes}</span>
              </div>
            </div>

            {/* Right Information & Checklist */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <span className="px-3 py-1 rounded-full bg-[#3A0F34] text-[#EAAA00] font-label-code text-xs font-bold uppercase tracking-wider mb-3 inline-block">
                  Tailored Security Engineering
                </span>

                <h3 className="text-2xl sm:text-3xl font-heading-h2 font-black text-[#3A0F34] mb-2 leading-tight">
                  {current.title}
                </h3>

                <p className="text-sm text-[#3A0F34]/80 font-body-default mb-6 leading-relaxed">
                  {current.tagline}
                </p>

                {/* Key Features Checklist */}
                <div className="space-y-2.5 mb-8">
                  {current.features.map((feat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: i * 0.05 }}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3A0F34]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#EAAA00] shrink-0 mt-0.5" />
                      <span className="font-medium">{feat}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Direct Inquiry Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#DDE3E8]">
                <a
                  href={`https://wa.me/916374904387?text=${encodeURIComponent(current.whatsappMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-12 rounded-xl bg-[#3A0F34] hover:bg-[#4e1746] text-white font-heading-h3 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md shadow-[#3A0F34]/25 active:scale-95 transition-all"
                >
                  <span className="material-symbols-outlined text-[18px] text-[#EAAA00]">chat</span>
                  <span>Inquire on WhatsApp (+91 6374904387)</span>
                </a>

                <a
                  href="tel:+916374904387"
                  className="h-12 px-5 rounded-xl bg-[#EAAA00] hover:bg-amber-500 text-[#3A0F34] font-heading-h3 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-all shadow-xs"
                >
                  <Phone className="w-4 h-4 text-[#3A0F34]" />
                  <span>Call Barath</span>
                </a>
              </div>
            </div>
          </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
