"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { 
  X, 
  Send, 
  Phone, 
  ShieldCheck, 
  Sparkles, 
  Camera, 
  CheckCircle2, 
  MessageSquare,
  HelpCircle,
  ExternalLink
} from "lucide-react";

interface StudioConfig {
  studioName: string;
  repName: string;
  role: string;
  phone: string;
  displayPhone: string;
  avatar: string;
  accentColor: string;
  tagColor: string;
  greeting: string;
  quickPrompts: { label: string; message: string }[];
}

export default function WhatsAppChatBot() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState<"cctv" | "tattoo" | "photo">("cctv");
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-detect studio from current route
  useEffect(() => {
    if (pathname.includes("/camera")) {
      setActiveTab("cctv");
    } else if (pathname.includes("/tattoo")) {
      setActiveTab("tattoo");
    } else if (pathname.includes("/photography")) {
      setActiveTab("photo");
    } else {
      setActiveTab("cctv");
    }
  }, [pathname]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  const studioConfigs: Record<"cctv" | "tattoo" | "photo", StudioConfig> = {
    cctv: {
      studioName: "TN29 Computers",
      repName: "Barath M",
      role: "Founder & Lead Security Engineer",
      phone: "916374904387",
      displayPhone: "+91 63749 04387",
      avatar: "/images/barath.jpg",
      accentColor: "bg-lens-blue",
      tagColor: "text-blue-600 bg-blue-50 border-blue-200",
      greeting: "Vanakkam! 🙏 I'm Barath M from TN29 Computers. Looking for CCTV installation, 4K camera setup, or security service in Marandahalli / Dharmapuri? How can I help you today?",
      quickPrompts: [
        { label: "📷 4-Camera Home Package Quote", message: "Hi Barath, I need a quote for a 4-Camera HD/IP security setup for my home." },
        { label: "🏢 Commercial Site Inspection", message: "Hi Barath, I would like to schedule a site inspection for my shop/commercial premises in Marandahalli." },
        { label: "🌾 Farmhouse Solar 4G Setup", message: "Hi Barath, I need information regarding wirefree Solar 4G cameras for my farm/estate." },
        { label: "🔧 Service & DVR Repair", message: "Hi Barath, I need technical service / repair for my existing CCTV setup." },
      ],
    },
    tattoo: {
      studioName: "Impressive Tattoo Studioz",
      repName: "Vijay",
      role: "Lead Tattoo Artist & Studio Owner",
      phone: "918760661182",
      displayPhone: "+91 87606 61182",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGZeGeuOrXDLiNfopIEwJ839ff-r6291vmdopSYgxgh_qCKBpXeFQsAkuqPx-fR_BtiWsT4Nxspeu0EuW-roWCBcsnXtd231ZmstYdmwC7BC9ilq0KZOZCshxhccE10yXOOZPAJBPc-JG8lrpNbwKhGLDIVGmro-44Yg76og93SO7P_Il1otm_DZ8Giacz1vH9du3blBEKz9bHbNGl1H1-lpfxOiwM1YQYLHb9cCI",
      accentColor: "bg-accent-tattoo",
      tagColor: "text-purple-600 bg-purple-50 border-purple-200",
      greeting: "Hello! 🎨 Welcome to Impressive Tattoo Studioz. I'm Vijay. Ready to ink your next custom tattoo, get a cover-up, or book a sterile piercing appointment? Tap below to chat:",
      quickPrompts: [
        { label: "💉 Custom Tattoo Design & Price", message: "Hi Vijay, I have a tattoo design idea and would like to know the estimated pricing and sizing." },
        { label: "📅 Book Studio Consultation", message: "Hi Vijay, I would like to book a design consultation slot at Impressive Tattoo Studioz." },
        { label: "✨ Name / Small Script Tattoo", message: "Hi Vijay, what is the cost and timing for a small name/script tattoo?" },
        { label: "💎 Sterile Body Piercing", message: "Hi Vijay, I would like to enquire about sterile ear/nose piercing appointments." },
      ],
    },
    photo: {
      studioName: "Happy Frame Photography",
      repName: "Vijay",
      role: "Master Framer & Studio Specialist",
      phone: "918760661182",
      displayPhone: "+91 87606 61182",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCe7P-Zx8o2yfGyFtRJmrBJh2olYsK7xioEmSOHuw4lbtqLhabeYJGVxm1id4QWqCshDcrS0OmIWbnv5K9Yq6FJrQWyhm7FIzLHA3HnXFiU-4AhSA4UCanN4XAb7-L7BZfJRDitulqwJgcUA5At3HxibPzAvV_OMLwIMeN-QmyBJQp3_WXqKm9WqjSKDF-Ft3xRQxYd9FEKhwLyZHbYqyt9x_tsnCaKsix2cgyYnOo",
      accentColor: "bg-accent-frames",
      tagColor: "text-amber-600 bg-amber-50 border-amber-200",
      greeting: "Vanakkam! 🖼️ Welcome to Happy Frame Photography. Looking for custom wall frames, wedding photo preservation, or high-definition canvas lamination? Let's connect:",
      quickPrompts: [
        { label: "🖼️ Frame Sizes & Pricing", message: "Hi Vijay, what frame sizes and moulding options do you have available?" },
        { label: "👰 Wedding Photo Archival Frame", message: "Hi Vijay, I would like to frame our wedding portraits with premium glass/matting." },
        { label: "🎨 Canvas Lamination & Print", message: "Hi Vijay, I want to print and laminate a family photo on textured canvas." },
        { label: "🛠️ Old Photo Restoration", message: "Hi Vijay, can you restore and re-frame an old damaged ancestral photograph?" },
      ],
    },
  };

  const currentConfig = studioConfigs[activeTab];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || message;
    if (!text.trim()) return;

    const url = `https://wa.me/${currentConfig.phone}?text=${encodeURIComponent(text.trim())}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setMessage("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* ─── CHATBOT DIALOG MODAL (CLEAN LIGHT DESIGN, NO BLACK) ─── */}
      {isOpen && (
        <div className="mb-4 w-[92vw] sm:w-[380px] max-h-[580px] rounded-3xl bg-white border-2 border-slate-200 text-neutral-900 shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          
          {/* Header (Vibrant WhatsApp Green) */}
          <div className="p-4 bg-gradient-to-r from-emerald-600 to-teal-700 text-white flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={currentConfig.avatar}
                  alt={currentConfig.repName}
                  className="w-11 h-11 rounded-full object-cover object-top border-2 border-white shadow-md"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white"></span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold text-white tracking-tight leading-tight">
                    {currentConfig.repName}
                  </h3>
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                </div>
                <p className="text-[11px] text-emerald-100 leading-tight">
                  {currentConfig.role}
                </p>
                <span className="text-[10px] text-emerald-200 font-label-code">
                  Online • Typically replies in 5m
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-white/20 text-white hover:bg-white/30 flex items-center justify-center transition-colors"
              aria-label="Close Chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Multi-Studio Switcher Tabs */}
          <div className="grid grid-cols-3 bg-slate-100 border-b border-slate-200 p-1 gap-1 text-[11px] font-label-code">
            <button
              onClick={() => setActiveTab("cctv")}
              className={`py-1.5 px-2 rounded-lg flex items-center justify-center gap-1 transition-all ${
                activeTab === "cctv"
                  ? "bg-lens-blue text-white font-bold shadow-xs"
                  : "text-neutral-600 hover:text-neutral-900 hover:bg-white"
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">videocam</span>
              <span>CCTV</span>
            </button>

            <button
              onClick={() => setActiveTab("tattoo")}
              className={`py-1.5 px-2 rounded-lg flex items-center justify-center gap-1 transition-all ${
                activeTab === "tattoo"
                  ? "bg-accent-tattoo text-white font-bold shadow-xs"
                  : "text-neutral-600 hover:text-neutral-900 hover:bg-white"
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">draw</span>
              <span>Tattoo</span>
            </button>

            <button
              onClick={() => setActiveTab("photo")}
              className={`py-1.5 px-2 rounded-lg flex items-center justify-center gap-1 transition-all ${
                activeTab === "photo"
                  ? "bg-amber-600 text-white font-bold shadow-xs"
                  : "text-neutral-600 hover:text-neutral-900 hover:bg-white"
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">filter_frames</span>
              <span>Frames</span>
            </button>
          </div>

          {/* Chat Body (Clean Light Tone) */}
          <div className="p-4 flex-1 overflow-y-auto space-y-3.5 max-h-[320px] bg-slate-50 text-xs">
            {/* Timestamp */}
            <div className="text-center">
              <span className="px-2.5 py-0.5 rounded-full bg-slate-200 text-[10px] text-neutral-600 font-label-code">
                Today • Live WhatsApp Assistant
              </span>
            </div>

            {/* Representative Welcome Bubble */}
            <div className="flex items-start gap-2.5">
              <img
                src={currentConfig.avatar}
                alt=""
                className="w-7 h-7 rounded-full object-cover object-top shrink-0 border border-slate-300 shadow-xs"
              />
              <div className="p-3 rounded-2xl rounded-tl-sm bg-white border border-slate-200 text-neutral-800 leading-relaxed max-w-[85%] shadow-xs">
                <div className="text-[10px] font-bold text-neutral-500 mb-1 flex items-center justify-between">
                  <span>{currentConfig.studioName}</span>
                  <span className="text-emerald-600 font-semibold">Direct Portal</span>
                </div>
                <p>{currentConfig.greeting}</p>
              </div>
            </div>

            {/* Quick Suggestion Chips */}
            <div className="pt-1">
              <div className="text-[10px] font-label-code uppercase tracking-wider text-neutral-500 mb-2 px-1 font-semibold">
                Frequently Asked Inquiries:
              </div>
              <div className="space-y-1.5">
                {currentConfig.quickPrompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(p.message)}
                    className="w-full text-left p-2 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-500 text-neutral-700 hover:text-emerald-900 transition-all flex items-center justify-between group shadow-xs"
                  >
                    <span className="truncate pr-2 font-medium">{p.label}</span>
                    <Send className="w-3 h-3 text-neutral-400 group-hover:text-emerald-600 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Dial Alternative Banner */}
          <div className="px-4 py-2 bg-slate-100 border-t border-slate-200 flex items-center justify-between text-[11px]">
            <span className="text-neutral-600 flex items-center gap-1.5 font-medium">
              <Phone className="w-3 h-3 text-brand-orange" />
              <span>Direct Phone:</span>
            </span>
            <a
              href={`tel:+${currentConfig.phone}`}
              className="font-bold text-neutral-900 hover:text-brand-orange transition-colors"
            >
              {currentConfig.displayPhone}
            </a>
          </div>

          {/* Footer Input Area */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Message ${currentConfig.repName} on WhatsApp...`}
              className="flex-1 bg-slate-100 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-neutral-900 placeholder-neutral-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <button
              type="submit"
              className="h-9 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/30 active:scale-95 transition-all shrink-0"
              title="Send to WhatsApp"
            >
              <span className="hidden sm:inline">Chat</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* ─── FLOATING LAUNCHER BUTTON (LIGHT THEME) ─── */}
      <div className="flex items-center gap-3">
        {!isOpen && (
          <div
            onClick={() => setIsOpen(true)}
            className="cursor-pointer hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 text-neutral-900 shadow-xl hover:border-emerald-500 transition-all hover:scale-105 group"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
            </span>
            <div className="text-left">
              <div className="text-xs font-bold leading-tight flex items-center gap-1 text-neutral-900">
                <span>Chat with {currentConfig.repName}</span>
                <span className="text-[10px] text-emerald-600">({currentConfig.studioName.split(" ")[0]})</span>
              </div>
              <div className="text-[10px] text-neutral-500 leading-tight">
                WhatsApp Assistant • Online
              </div>
            </div>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Open WhatsApp Chat Assistant"
          className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 relative ${
            isOpen 
              ? "bg-slate-800 text-white rotate-90" 
              : "bg-emerald-600 text-white hover:bg-emerald-500 shadow-emerald-600/40"
          }`}
        >
          {isOpen ? (
            <X className="w-6 h-6 sm:w-7 sm:h-7" />
          ) : (
            <>
              {/* WhatsApp icon */}
              <svg className="w-7 h-7 sm:w-8 sm:h-8 fill-current" viewBox="0 0 24 24">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.16 8.16 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.58c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.53.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29z"/>
              </svg>
              {/* Online Beacon */}
              <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-brand-orange border-2 border-white rounded-full"></span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
