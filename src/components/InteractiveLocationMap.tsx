"use client";

import { MapPin, Phone, Mail, Clock, Navigation, Camera, MessageCircle } from "lucide-react";

export default function InteractiveLocationMap() {
  return (
    <section className="w-full py-16 sm:py-24 bg-bg-soft relative overflow-hidden" id="contact">
      <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-label-code uppercase tracking-wider font-semibold mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Physical Coordinates</span>
          </div>
          <h2 className="font-heading-h2 text-3xl sm:text-5xl font-bold text-ink tracking-tight mb-4">
            Visit Our Marandahalli Studios
          </h2>
          <p className="font-body-default text-ink-soft text-sm sm:text-base leading-relaxed">
            Conveniently situated at the central Vellchandai 4-Road junction. Visit us in person or reach out through our dedicated vertical channels.
          </p>
        </div>

        {/* Dual Panel Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-3xl bg-surface border border-border shadow-xl overflow-hidden p-6 sm:p-10">
          
          {/* Left Panel: Stylized Map Experience */}
          <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[440px] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-inner flex flex-col justify-between p-6">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuALhUWb0oe0XQmBM7U_WI1btL-1go6LZXa76PEoGFpzE0fZBID9iALnglyEWD0K6jUHbJeqxJj8oGnZ2D9aEd--TM_dZPFGgI4CnM4gN2EzXXP_39WhCnC05c5GhDNwUJ2ruoCvXGo0AjqQOG24F_Mxhku_Q80ztkhH_Xi8wbaNI0eUFbSsmknhanPcM8JSX2G_NiFbpxzMlUQVLg6951YirFpRl4165a3SzoDdAmY"
              alt="Map of Marandahalli Hub"
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            
            {/* Top Telemetry */}
            <div className="relative z-10 flex items-center justify-between text-xs font-label-code">
              <div className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-200 text-slate-900 shadow-sm flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                <span className="font-bold text-emerald-600">STUDIOS ONLINE</span>
              </div>

              <div className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-200 text-slate-800 shadow-sm font-semibold">
                12.24° N, 78.00° E
              </div>
            </div>

            {/* Pulsing Pin Centerpiece */}
            <div className="relative z-10 self-center flex flex-col items-center">
              <div className="relative flex items-center justify-center">
                <span className="animate-ping absolute inline-flex h-16 w-16 rounded-full bg-brand-orange opacity-40"></span>
                <div className="w-12 h-12 rounded-full bg-brand-orange text-white flex items-center justify-center shadow-2xl border-2 border-white">
                  <MapPin className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-3 bg-white/95 backdrop-blur-md text-slate-900 font-heading-h3 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-xl border border-slate-200 shadow-xl">
                TN29 Computers &amp; Studios
              </div>
              <div className="text-[11px] font-label-code text-brand-orange font-bold mt-1 bg-white/90 px-2.5 py-0.5 rounded shadow-xs">
                Near Impressive Tattoo, 4-Road
              </div>
            </div>

            {/* Bottom Map Controls */}
            <div className="relative z-10 flex items-center justify-between">
              <a
                href="https://maps.google.com/?q=Marandahalli+Tamil+Nadu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-ink text-xs font-heading-h3 font-bold hover:bg-slate-100 transition-colors shadow-md"
              >
                <Navigation className="w-3.5 h-3.5 text-brand-orange" />
                <span>Open in Google Maps</span>
              </a>

              <div className="text-[11px] font-label-code text-slate-800 font-semibold bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
                Marandahalli, Dharmapuri Dt.
              </div>
            </div>
          </div>

          {/* Right Panel: Studio Coordinates & Direct Links */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <h3 className="font-heading-h3 text-2xl font-bold text-ink mb-2">
                Studio Headquarters
              </h3>
              <p className="text-sm font-body-default text-ink-soft mb-6 leading-relaxed">
                Near Impressive Tattoo Studio, Vellchandai Road, 4-Road Junction, Marandahalli, Dharmapuri District, Tamil Nadu 636806.
              </p>

              {/* Hours Card */}
              <div className="p-4 rounded-2xl bg-surface-container-low border border-border mb-6 flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div className="font-heading-h3 font-bold text-ink">Operating Schedule</div>
                  <div className="text-xs text-ink-soft mt-0.5">Monday – Sunday: 9:30 AM – 9:00 PM</div>
                  <div className="text-[11px] text-emerald-600 font-semibold mt-1">Open 7 Days a Week</div>
                </div>
              </div>

              {/* Contact Channels */}
              <div className="space-y-3">
                {/* CCTV Desk */}
                <a
                  href="tel:+916374904387"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-surface border border-border hover:border-lens-blue hover:bg-blue-50/30 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-lens-blue flex items-center justify-center">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-label-code text-ink-soft uppercase">CCTV Surveillance (Barath M)</div>
                      <div className="font-heading-h3 font-bold text-ink group-hover:text-lens-blue transition-colors">+91 6374904387</div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-lens-blue group-hover:translate-x-1 transition-transform">Call →</span>
                </a>

                {/* Tattoo & Photo Studio Desk */}
                <a
                  href="tel:+918760661182"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-surface border border-border hover:border-accent-tattoo hover:bg-purple-50/30 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 text-accent-tattoo flex items-center justify-center">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-label-code text-ink-soft uppercase">Tattoo &amp; Photo Studio (Vijay)</div>
                      <div className="font-heading-h3 font-bold text-ink group-hover:text-accent-tattoo transition-colors">+91 8760661182</div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-accent-tattoo group-hover:translate-x-1 transition-transform">Call →</span>
                </a>

                <a
                  href="https://wa.me/916374904387"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-surface border border-border hover:border-emerald-500 hover:bg-emerald-50/30 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-label-code text-ink-soft uppercase">WhatsApp Official</div>
                      <div className="font-heading-h3 font-bold text-ink group-hover:text-emerald-600 transition-colors">Instant Chat &amp; Booking</div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-emerald-600 group-hover:translate-x-1 transition-transform">Chat →</span>
                </a>

                <a
                  href="mailto:tn29computers@gmail.com"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-surface border border-border hover:border-blue-500 hover:bg-blue-50/30 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-lens-blue flex items-center justify-center">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-label-code text-ink-soft uppercase">Official Email</div>
                      <div className="font-heading-h3 font-bold text-ink group-hover:text-lens-blue transition-colors">tn29computers@gmail.com</div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-lens-blue group-hover:translate-x-1 transition-transform">Email →</span>
                </a>
              </div>
            </div>

            {/* Instagram Portals Strip */}
            <div className="pt-4 border-t border-border">
              <div className="text-xs font-label-code text-ink-soft uppercase font-bold mb-2">Connect on Instagram</div>
              <div className="flex flex-wrap gap-2 text-xs">
                <a
                  href="https://instagram.com/mr_black__soul_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 text-lens-blue font-semibold hover:bg-blue-100 transition-colors"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>@mr_black__soul_</span>
                </a>

                <a
                  href="https://instagram.com/impressive_tattoo_studioz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 text-accent-tattoo font-semibold hover:bg-purple-100 transition-colors"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>@impressive_tattoo_studioz</span>
                </a>

                <a
                  href="https://instagram.com/happy_frame_photography"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 text-accent-frames font-semibold hover:bg-amber-100 transition-colors"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>@happy_frame_photography</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
