"use client";

import { MapPin, Phone, Mail, Clock, MessageSquare, Navigation, ExternalLink } from "lucide-react";

export default function InteractiveLocationMap() {
  return (
    <section className="w-full py-16 sm:py-24 bg-bg-soft relative overflow-hidden" id="contact">
      <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-label-code font-bold uppercase tracking-wider text-neutral-700 mb-3 shadow-2xs">
            <MapPin className="w-3.5 h-3.5 text-brand-orange" />
            <span>Visit Our Studio</span>
          </div>
          <h2 className="font-heading-h2 text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
            Studio Headquarters &amp; Contact
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-2">
            Walk in at Vellichandai Road, 4-Road Junction, Marandahalli, or reach our team directly by phone or WhatsApp.
          </p>
        </div>

        {/* Main Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 bg-white rounded-3xl border border-slate-200/90 shadow-lg p-4 sm:p-6 lg:p-8">
          {/* Left: Real Google Maps Embed */}
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-slate-200 min-h-[320px] sm:min-h-[420px] bg-slate-100">
            <iframe
              title="TN29 Computers & Multi-Studio Hub Location"
              src="https://maps.google.com/maps?q=Marandahalli,Dharmapuri,Tamil+Nadu+636806&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full min-h-[320px] sm:min-h-[420px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href="https://maps.google.com/?q=Marandahalli,Dharmapuri,Tamil+Nadu+636806"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-brand-orange text-white text-xs font-label-code font-bold shadow-lg transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Open in Google Maps</span>
            </a>
          </div>

          {/* Right: Clean Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              {/* Address & Hours */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 sm:p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-label-code font-bold uppercase tracking-wider text-neutral-500">
                      Address
                    </div>
                    <p className="text-sm font-semibold text-neutral-900 mt-0.5">
                      Near Impressive Tattoo Studio, Vellichandai Road, 4-Road Junction, Marandahalli, Dharmapuri Dt., Tamil Nadu – 636806
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pt-2 border-t border-slate-200/70">
                  <Clock className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-label-code font-bold uppercase tracking-wider text-neutral-500">
                      Operating Hours
                    </div>
                    <p className="text-sm font-semibold text-neutral-900 mt-0.5">
                      Monday – Sunday: 9:00 AM – 8:30 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Contact Actions */}
              <div className="space-y-2.5">
                <a
                  href="tel:+916374904387"
                  className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:border-brand-orange/50 hover:bg-orange-50/40 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-label-code font-bold uppercase text-neutral-500">
                        CCTV Surveillance (Barath M)
                      </div>
                      <div className="text-sm font-bold text-neutral-900">+91 63749 04387</div>
                    </div>
                  </div>
                  <span className="text-xs font-label-code font-bold text-blue-600 group-hover:translate-x-0.5 transition-transform">
                    Call →
                  </span>
                </a>

                <a
                  href="tel:+918760661182"
                  className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:border-purple-400/50 hover:bg-purple-50/40 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-label-code font-bold uppercase text-neutral-500">
                        Tattoo &amp; Photo Studio (Vijay)
                      </div>
                      <div className="text-sm font-bold text-neutral-900">+91 87606 61182</div>
                    </div>
                  </div>
                  <span className="text-xs font-label-code font-bold text-purple-600 group-hover:translate-x-0.5 transition-transform">
                    Call →
                  </span>
                </a>

                <a
                  href="https://wa.me/916374904387"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:border-emerald-400/60 hover:bg-emerald-50/40 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-label-code font-bold uppercase text-neutral-500">
                        WhatsApp Official
                      </div>
                      <div className="text-sm font-bold text-neutral-900">Instant Chat &amp; Booking</div>
                    </div>
                  </div>
                  <span className="text-xs font-label-code font-bold text-emerald-600 group-hover:translate-x-0.5 transition-transform">
                    Chat →
                  </span>
                </a>

                <a
                  href="mailto:tn29computers@gmail.com"
                  className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:border-slate-400 hover:bg-slate-50 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-neutral-700 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-label-code font-bold uppercase text-neutral-500">
                        Official Email
                      </div>
                      <div className="text-sm font-bold text-neutral-900">tn29computers@gmail.com</div>
                    </div>
                  </div>
                  <span className="text-xs font-label-code font-bold text-neutral-700 group-hover:translate-x-0.5 transition-transform">
                    Email →
                  </span>
                </a>
              </div>
            </div>

            {/* Instagram Links */}
            <div className="pt-4 border-t border-slate-100">
              <div className="text-[11px] font-label-code font-bold uppercase tracking-wider text-neutral-500 mb-2.5 flex items-center gap-1.5">
                <ExternalLink className="w-3.5 h-3.5 text-pink-600" />
                <span>Connect on Instagram</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { handle: "@mr_black__soul_", url: "https://instagram.com/mr_black__soul_" },
                  { handle: "@impressive_tattoo_studioz", url: "https://instagram.com/impressive_tattoo_studioz" },
                  { handle: "@happy_frame_photography", url: "https://instagram.com/happy_frame_photography" },
                ].map((ig) => (
                  <a
                    key={ig.handle}
                    href={ig.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-pink-50 text-xs font-label-code font-semibold text-neutral-800 hover:text-pink-700 transition-colors"
                  >
                    {ig.handle}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
