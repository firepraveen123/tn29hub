"use client";

import { useState } from "react";
import { Calculator, Send, Check, ShieldCheck, Sparkles } from "lucide-react";

export default function InstantQuoteCalculator() {
  const [service, setService] = useState<"cctv" | "tattoo" | "frame">("cctv");

  // CCTV State
  const [cctvCameras, setCctvCameras] = useState<number>(4);
  const [cctvStorage, setCctvStorage] = useState<string>("1TB (15 Days Record)");
  const [includeInstallation, setIncludeInstallation] = useState<boolean>(true);

  // Tattoo State
  const [tattooSize, setTattooSize] = useState<string>("Medium (3 - 5 inches)");
  const [tattooStyle, setTattooStyle] = useState<string>("Black & Grey Realism");
  const [placement, setPlacement] = useState<string>("Forearm / Wrist");

  // Frame State
  const [frameSize, setFrameSize] = useState<string>("12x18 inches (Living Room Medium)");
  const [frameMoulding, setFrameMoulding] = useState<string>("Royal Gold Leaf Archival");
  const [uvGlass, setUvGlass] = useState<boolean>(true);

  // Generate WhatsApp Message
  const getWhatsAppLink = () => {
    let text = "Hello TN29 Hub Marandahalli,\n\n";

    if (service === "cctv") {
      text += `*CCTV Camera Inquiry:*\n- Number of Cameras: ${cctvCameras}\n- Storage: ${cctvStorage}\n- Full Installation: ${includeInstallation ? "Yes" : "No"}\n\nPlease share the detailed quotation and site visit availability.`;
    } else if (service === "tattoo") {
      text += `*Impressive Tattoo Inquiry:*\n- Size: ${tattooSize}\n- Style: ${tattooStyle}\n- Placement: ${placement}\n\nPlease share pricing estimation and appointment slots with Vijay.`;
    } else {
      text += `*Happy Frame Photography Inquiry:*\n- Frame Size: ${frameSize}\n- Moulding Finish: ${frameMoulding}\n- UV Non-Reflective Glass: ${uvGlass ? "Yes" : "No"}\n\nPlease share price estimate and mockup guidance.`;
    }

    return `https://wa.me/916374904387?text=${encodeURIComponent(text)}`;
  };

  return (
    <section className="w-full py-16 sm:py-24 bg-surface relative overflow-hidden" id="calculator">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-lens-blue/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-label-code uppercase tracking-wider font-semibold mb-3">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Estimator</span>
          </div>
          <h2 className="font-heading-h2 text-3xl sm:text-5xl font-bold text-ink tracking-tight mb-4">
            Custom Quote Calculator
          </h2>
          <p className="font-body-default text-ink-soft text-sm sm:text-base leading-relaxed">
            Select your requirements below. Our estimator builds an instant pre-filled order specification ready to send directly to our Marandahalli desk via WhatsApp.
          </p>
        </div>

        {/* Calculator Main Box — Full Width Modern Split-Dashboard */}
        <div className="w-full rounded-3xl bg-gradient-to-br from-[#DDE3E8]/50 via-white to-slate-50 border border-slate-200 shadow-2xl p-6 sm:p-10 lg:p-12">
          
          {/* Service Selector Tabs */}
          <div className="grid grid-cols-3 gap-2.5 p-1.5 rounded-2xl bg-slate-100 border border-slate-200 mb-8 max-w-2xl mx-auto">
            <button
              onClick={() => setService("cctv")}
              className={`py-3 px-3 rounded-xl text-xs sm:text-sm font-heading-h3 font-bold transition-all cursor-pointer ${
                service === "cctv"
                  ? "bg-[#3A0F34] text-[#EAAA00] shadow-md shadow-[#3A0F34]/25"
                  : "text-ink-soft hover:text-ink hover:bg-white"
              }`}
            >
              CCTV System
            </button>
            <button
              onClick={() => setService("tattoo")}
              className={`py-3 px-3 rounded-xl text-xs sm:text-sm font-heading-h3 font-bold transition-all ${
                service === "tattoo"
                  ? "bg-accent-tattoo text-white shadow-md shadow-purple-600/30"
                  : "text-ink-soft hover:text-ink hover:bg-slate-100"
              }`}
            >
              Tattoo Session
            </button>
            <button
              onClick={() => setService("frame")}
              className={`py-3 px-3 rounded-xl text-xs sm:text-sm font-heading-h3 font-bold transition-all ${
                service === "frame"
                  ? "bg-accent-frames text-white shadow-md shadow-amber-600/20"
                  : "text-ink-soft hover:text-ink hover:bg-slate-100"
              }`}
            >
              Photo Frame
            </button>
          </div>

          {/* CCTV Form */}
          {service === "cctv" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <label className="block text-xs font-label-code text-ink uppercase font-bold mb-2">
                  Number of HD Cameras: <span className="text-lens-blue">{cctvCameras} Cameras</span>
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {[2, 4, 8, 16].map((count) => (
                    <button
                      key={count}
                      onClick={() => setCctvCameras(count)}
                      className={`py-3 rounded-xl border text-sm font-heading-h3 font-semibold transition-all ${
                        cctvCameras === count
                          ? "bg-lens-blue text-white border-lens-blue shadow-sm"
                          : "bg-surface border-border text-ink hover:bg-surface-container"
                      }`}
                    >
                      {count} Cameras
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-label-code text-ink uppercase font-bold mb-2">
                  Hard Disk Recording Storage
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {["1TB (15 Days Record)", "2TB (30 Days Record)", "4TB (60 Days Record)"].map((storage) => (
                    <button
                      key={storage}
                      onClick={() => setCctvStorage(storage)}
                      className={`p-3 rounded-xl border text-xs sm:text-sm font-medium text-left transition-all ${
                        cctvStorage === storage
                          ? "bg-lens-blue/10 border-lens-blue text-lens-blue font-bold shadow-xs"
                          : "bg-surface border-border text-ink-soft hover:bg-surface-container"
                      }`}
                    >
                      {storage}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-surface border border-border cursor-pointer" onClick={() => setIncludeInstallation(!includeInstallation)}>
                <input
                  type="checkbox"
                  checked={includeInstallation}
                  onChange={(e) => setIncludeInstallation(e.target.checked)}
                  className="w-5 h-5 rounded text-lens-blue focus:ring-lens-blue"
                />
                <div className="text-sm">
                  <span className="font-semibold text-ink">Include Professional Cabling &amp; Mobile Setup</span>
                  <p className="text-xs text-ink-soft">Technicians run conduit wiring, configure router ports &amp; setup phone app.</p>
                </div>
              </div>
            </div>
          )}

          {/* Tattoo Form */}
          {service === "tattoo" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <label className="block text-xs font-label-code text-ink uppercase font-bold mb-2">
                  Approximate Tattoo Size
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  {["Small (1 - 2 inches)", "Medium (3 - 5 inches)", "Large (6 - 8 inches)", "Full Sleeve / Chest"].map((size) => (
                    <button
                      key={size}
                      onClick={() => setTattooSize(size)}
                      className={`p-3 rounded-xl border text-xs font-heading-h3 font-semibold text-center transition-all ${
                        tattooSize === size
                          ? "bg-accent-tattoo text-white border-accent-tattoo shadow-sm"
                          : "bg-surface border-border text-ink hover:bg-surface-container"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-label-code text-ink uppercase font-bold mb-2">
                  Desired Art Style
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {["Black & Grey Realism", "Fine-Line Script", "Sacred Geometry / Tribal", "Color Portrait"].map((style) => (
                    <button
                      key={style}
                      onClick={() => setTattooStyle(style)}
                      className={`p-3 rounded-xl border text-xs font-medium text-center transition-all ${
                        tattooStyle === style
                          ? "bg-accent-tattoo text-white border-accent-tattoo font-bold shadow-xs"
                          : "bg-surface border-border text-ink-soft hover:bg-surface-container"
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-label-code text-ink uppercase font-bold mb-2">
                  Body Placement Location
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {["Forearm / Wrist", "Shoulder / Arm", "Chest / Collarbone", "Back / Calves"].map((p) => (
                    <button
                      key={p}
                      onClick={() => setPlacement(p)}
                      className={`p-3 rounded-xl border text-xs font-medium text-center transition-all ${
                        placement === p
                          ? "bg-accent-tattoo text-white border-accent-tattoo font-bold shadow-sm"
                          : "bg-surface border-border text-ink-soft hover:bg-surface-container"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Photo Frame Form */}
          {service === "frame" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <label className="block text-xs font-label-code text-ink uppercase font-bold mb-2">
                  Photo Dimensions
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  {[
                    "8x12 inches (Desktop Frame)",
                    "12x18 inches (Living Room)",
                    "20x30 inches (Statement Wall)",
                    "24x36 inches (Grand Wedding)",
                  ].map((size) => (
                    <button
                      key={size}
                      onClick={() => setFrameSize(size)}
                      className={`p-3 rounded-xl border text-xs font-heading-h3 font-semibold text-center transition-all ${
                        frameSize === size
                          ? "bg-accent-frames text-white border-accent-frames shadow-sm"
                          : "bg-surface border-border text-ink hover:bg-surface-container"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-label-code text-ink uppercase font-bold mb-2">
                  Frame Moulding Finish
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    "Royal Gold Leaf Archival",
                    "Vintage Teak Wood",
                    "Deep Shadowbox Black",
                    "Brushed Champagne Silver",
                  ].map((moulding) => (
                    <button
                      key={moulding}
                      onClick={() => setFrameMoulding(moulding)}
                      className={`p-3 rounded-xl border text-xs font-medium text-center transition-all ${
                        frameMoulding === moulding
                          ? "bg-amber-100 text-amber-900 border-accent-frames font-bold shadow-xs"
                          : "bg-surface border-border text-ink-soft hover:bg-surface-container"
                      }`}
                    >
                      {moulding}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-surface border border-border cursor-pointer" onClick={() => setUvGlass(!uvGlass)}>
                <input
                  type="checkbox"
                  checked={uvGlass}
                  onChange={(e) => setUvGlass(e.target.checked)}
                  className="w-5 h-5 rounded text-accent-frames focus:ring-accent-frames"
                />
                <div className="text-sm">
                  <span className="font-semibold text-ink">Include Anti-Glare UV Filtration Glass</span>
                  <p className="text-xs text-ink-soft">Guarantees zero glare reflections under home lights and protects memories from fading.</p>
                </div>
              </div>
            </div>
          )}

          {/* Action Trigger Banner */}
          <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <div className="text-xs font-label-code text-ink-soft uppercase">Verified Dispatch Location</div>
              <div className="font-heading-h3 text-base font-bold text-ink">Vellchandai 4-Road, Marandahalli</div>
            </div>

            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-13 px-8 rounded-2xl bg-whatsapp-green text-white font-heading-h3 text-sm sm:text-base font-bold flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-500/20 hover:brightness-105 active:scale-95 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Get Instant Quote on WhatsApp</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}

