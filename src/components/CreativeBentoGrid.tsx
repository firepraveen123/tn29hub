"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck, Flame, Image as ImageIcon, Sparkles, Check, Phone, Star } from "lucide-react";

export default function CreativeBentoGrid() {
  return (
    <section className="w-full py-16 sm:py-24 bg-surface relative overflow-hidden" id="businesses-hub">
      <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-label-code uppercase tracking-wider font-semibold mb-3">
              Specialized Operations
            </div>
            <h2 className="font-heading-h2 text-3xl sm:text-5xl font-bold text-ink tracking-tight">
              Three Distinct Ventures. One Hub.
            </h2>
          </div>
          <p className="font-body-default text-ink-soft max-w-lg text-sm sm:text-base leading-relaxed">
            Each vertical commands its own specialized craftsmen, dedicated studio environment, and industry-standard equipment.
          </p>
        </div>

        {/* 3 Large Asymmetric Creative Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* CARD 1: CAMERA BUSINESS */}
          <div className="group relative rounded-3xl bg-gradient-to-b from-[#F0F6FF] to-[#E5EDFC] p-6 sm:p-8 border border-blue-200/80 shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-white text-lens-blue flex items-center justify-center shadow-md shadow-blue-500/10 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[30px]">videocam</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/90 text-lens-blue font-label-code text-xs uppercase font-bold shadow-xs">
                  CCTV Solutions
                </span>
              </div>

              <div className="h-52 rounded-2xl overflow-hidden mb-6 bg-surface shadow-inner border border-blue-100">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt="CCTV surveillance setup in Marandahalli"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkPAcYIKs6EtN1ZrR7b_UizQWaz6DqH4ko0tF_2EGXqLFwla8iFaZ8GnYSxAJzhCfHj0j7ZrO6_26EnLQpdiUAKiGw1RzB_giAteHlwm_p5JXmAxVyi1FRa1WfogHHTEiD9F19EWegZZ0y0iDc2-_2rRDbmpTDQF4LY3c0YXl82rnq209vYXvab_PXbEZ9J1zawWHRBj_iPMRdsivfuo5msWMIUdXJkoSS8xW1lSo"
                />
              </div>

              <h3 className="font-heading-h3 text-2xl font-bold text-ink mb-2">TN29 Computers</h3>
              <p className="font-body-default text-sm text-ink-soft mb-4 leading-relaxed">
                Complete security engineering: 4K IP &amp; analog surveillance systems, remote smartphone monitoring, DVR replacements, and annual maintenance.
              </p>

              {/* Founder Spotlight Pill */}
              <div className="flex items-center gap-3 p-2.5 mb-5 rounded-2xl bg-white/90 border border-blue-200/60 shadow-xs">
                <img
                  src="/images/barath.jpg"
                  alt="Barath M - Founder"
                  className="w-10 h-10 rounded-full object-cover object-top border-2 border-lens-blue shadow-xs"
                />
                <div>
                  <div className="text-xs font-bold text-ink flex items-center gap-1.5">
                    <span>Barath M</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  </div>
                  <div className="text-[10px] text-lens-blue font-label-code font-semibold uppercase tracking-wider">
                    Founder &amp; Security Lead
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-8 text-xs font-body-medium text-ink-soft">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-lens-blue" />
                  <span>High-Definition Wireless &amp; Bullet Cameras</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-lens-blue" />
                  <span>Same-Day Site Inspection in Dharmapuri Dt.</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-lens-blue" />
                  <span>1-Year Complete System Replacement Warranty</span>
                </div>
              </div>
            </div>

            <Link
              href="/camera"
              className="w-full h-12 rounded-xl bg-lens-blue text-white font-heading-h3 text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-lens-blue/20 hover:bg-blue-700 active:scale-95 transition-all"
            >
              <span>Explore Security Tech</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* CARD 2: IMPRESSIVE TATTOO STUDIOZ */}
          <div className="group relative rounded-3xl bg-gradient-to-b from-[#FAF5FF] to-[#F3E8FF] p-6 sm:p-8 border border-purple-200/80 shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-white text-accent-tattoo flex items-center justify-center shadow-md shadow-purple-500/10 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[30px]">draw</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/90 text-accent-tattoo font-label-code text-xs uppercase font-bold shadow-xs">
                  Body Art Studio
                </span>
              </div>

              <div className="h-52 rounded-2xl overflow-hidden mb-6 bg-surface shadow-inner border border-purple-200">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt="Real tattoo session at Impressive Tattoo Studioz"
                  src="https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=1000&q=80"
                />
              </div>

              <h3 className="font-heading-h3 text-2xl font-bold text-ink mb-2">Impressive Tattoo Studioz</h3>
              <p className="font-body-default text-sm text-ink-soft mb-4 leading-relaxed">
                Led by artist Vijay: Custom sleeve tattoos, realistic portraits, minimal fine-line ink, cover-up artistry, and single-use sterile hygiene.
              </p>

              {/* Founder Tag */}
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/80 border border-purple-200 mb-5 shadow-xs">
                <img
                  src="/images/tattoo-logo.jpg"
                  alt="Vijay - Founder"
                  className="w-9 h-9 rounded-full object-cover border border-[#FC1D95] shrink-0"
                />
                <div>
                  <div className="text-xs font-bold text-ink">Vijay</div>
                  <div className="text-[10px] text-accent-tattoo font-label-code font-bold uppercase">
                    Founder &amp; Tattoo Artist
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-8 text-xs font-body-medium text-ink-soft">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-accent-tattoo" />
                  <span>Custom Digital Stencil Preview Before Inking</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-accent-tattoo" />
                  <span>Medical-Grade Hospital Sterilization Protocol</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-accent-tattoo" />
                  <span>Over 120+ Curated Flash Design References</span>
                </div>
              </div>
            </div>

            <Link
              href="/tattoo"
              className="w-full h-12 rounded-xl bg-accent-tattoo text-white font-heading-h3 text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-purple-600/20 hover:bg-purple-700 active:scale-95 transition-all"
            >
              <span>Explore Tattoo Art</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* CARD 3: HAPPY FRAME PHOTOGRAPHY */}
          <div className="group relative rounded-3xl bg-gradient-to-b from-[#FEFCE8] to-[#FEF3C7] p-6 sm:p-8 border border-amber-200/80 shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-white text-accent-frames flex items-center justify-center shadow-md shadow-amber-500/10 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[30px]">filter_frames</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/90 text-accent-frames font-label-code text-xs uppercase font-bold shadow-xs">
                  Archival Framing
                </span>
              </div>

              <div className="h-52 rounded-2xl overflow-hidden mb-6 bg-surface shadow-inner border border-amber-100">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt="Wedding memory frames"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFPYbxf8lMqeKjCZhEn5wwe4NxKyQEOjWP0Z30Cymlqn5CFO8F995G9pcJJwJ3lYrYXU54PUskGGDu1dhDcAuIToptA8jax_DQTGnieEtcREsQ3aPvfDJNqx-Xwaz-rIbLs97B7ojCF9koFr31SU-Bo5Oqdxswkzo_qPvUbWB7w3r_Sp0502duVOjHxKRnoBkUCRjvCFO8q3Y3Kxcuxp6GRJO8_nj4iPSGxONbJNk"
                />
              </div>

              <h3 className="font-heading-h3 text-2xl font-bold text-ink mb-2">Happy Frame Photography</h3>
              <p className="font-body-default text-sm text-ink-soft mb-4 leading-relaxed">
                Museum-grade picture framing, traditional South Indian wedding portraits, deep shadowboxes, UV reflection-free glass, and photo restoration.
              </p>

              {/* Founder Tag */}
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/80 border border-amber-200 mb-5 shadow-xs">
                <img
                  src="/images/tattoo-logo.jpg"
                  alt="Vijay - Founder"
                  className="w-9 h-9 rounded-full object-cover border border-amber-500 shrink-0"
                />
                <div>
                  <div className="text-xs font-bold text-ink">Vijay</div>
                  <div className="text-[10px] text-amber-700 font-label-code font-bold uppercase">
                    Founder &amp; Master Framer
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-8 text-xs font-body-medium text-ink-soft">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-accent-frames" />
                  <span>50+ Teak Wood, Gold &amp; Matte Profiles</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-accent-frames" />
                  <span>Acid-Free Mounts That Guarantee Zero Fading</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-accent-frames" />
                  <span>Digital Repair &amp; Colorizing of Old Vintage Photos</span>
                </div>
              </div>
            </div>

            <Link
              href="/photography"
              className="w-full h-12 rounded-xl bg-accent-frames text-white font-heading-h3 text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-amber-600/20 hover:bg-amber-700 active:scale-95 transition-all"
            >
              <span>Explore Custom Frames</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}

