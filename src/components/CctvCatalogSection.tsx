"use client";

import {
  Camera,
  Wrench,
  ShieldCheck,
  Package,
  Award,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";

const cameraCategories = [
  {
    name: "Dome Camera",
    desc: "Compact indoor & shop ceiling surveillance",
    img: "https://images.openai.com/static-rsc-4/tm1U0GlnbsKS1WYmrqSxxQtmtF2gWvcehpCA17o6QGQ6cXqTJ67SGX80c3LxhECwnJEeHsTiMTd_rMd3cqdO9qpKPvvS73QB4F48PO6sXGnW1P3M72Og7u2Cda1WKae4XgLR4Ov8NbjX0Whs-3cldTCpr4DTJtOtMk0_ZfpAq8c?purpose=inline",
  },
  {
    name: "Bullet Camera",
    desc: "Long-range weatherproof outdoor security",
    img: "https://images.openai.com/static-rsc-4/SMbhe8UEu7DCzm24UhAODMcazLSMy1_VZiSGJUq91b3Zd0qcl8LxOpKIEkcRVxpXwJQtuZ5g_TwVouC1K32C8H375BpFpJPFXGGqI2JcJmfqYFaA4yAdl7KHcGGooO-HrdyTUpW22m-wqtmjCkbM4cRItG8Ypvf2MmOSLxgTIvw?purpose=inline",
  },
  {
    name: "Solar Camera",
    desc: "Eco-friendly solar + battery for farmlands",
    img: "https://images.openai.com/static-rsc-4/k0DXFReRKprFYamcfNqs0yxMXNJDL7dvclRQuV16M_xrz97IuTMHd1niid9UGbEJk_cpXyoKmylFzlC-J8R6SqL2aOO6AbbyExhgaY-uGsMBMxm7aq8jzphybAspP1IN-3DamIbKDXuq7gTbG-c_XGe_I3xD0IJGmuC-4XHpyv0?purpose=inline",
  },
  {
    name: "4G SIM Camera",
    desc: "Works anywhere via mobile 4G SIM network",
    img: "https://images.openai.com/static-rsc-4/2vuW5igiU1ZEURD6YP8Orn-blCB7w7l2JAl6ZyMukXC_JbNS40-kDN65qOi1_C_xB2GmZbfeYXko2Cq360QvVb23L3u_wpPy_vUBWiOxs61xMXVJbR0DjKWaV8ZDEyfqk_DdihsvpxrM4Gg0GzlAk2Weqna66KiYvXT1I7--fko?purpose=inline",
  },
  {
    name: "Wi-Fi Camera",
    desc: "Wireless smart home & office monitoring",
    img: "https://images.openai.com/static-rsc-4/f7oHbedF4qa3x5O_zylDMC7OgYwEkhaRHurukh-wiHxGvYygGVE8FrnQFWz6OljFieYTK2byRAR8GDqTnFk5p1dvNcW__ytx7kHuHJ_yQkwjWPDfEODPBhyKpwOXYzMGkfULtWzz4xTutlZCx3UJFRPc-bVX_oQ4QXiUR72T3Xc?purpose=inline",
  },
  {
    name: "PTZ Camera",
    desc: "Pan, tilt & 20x–25x optical zoom tracking",
    img: "https://images.openai.com/static-rsc-4/KxSHFDMx7T4PxvtLWipiSF207hxHUNADW7uUiBJbNxmcttuyEgX_qMpurW6dCiduefouGxxdxdj9yLVRWCYSn1VDcWdnzSCmw3LXWPMfsF-k0jl_cIyM2zTM-W32cjnYA7DwwbkTNEmRdO7UtYvdGmqQpHsIfW7TOE1aHR39zAE?purpose=inline",
  },
  {
    name: "360° Camera",
    desc: "Wide panoramic fisheye room coverage",
    img: "https://images.openai.com/static-rsc-4/_c9ZGq3SbDkZEqLCcqfvu3GtunDmVk3HJJMd-2ThwkCa5jd9rxyolr9-a5T9Zke57aD3d_qwq2l-A7e6gwNpwzIfXlUpcYLdFvX5iq1LeXSJ3mZoS2KnWwT5mNVxdrs_tuKmYYkjXI3FpKWPqd51qJhJHdF96vyNSKDYcJro7zI?purpose=inline",
  },
  {
    name: "Thermal Camera",
    desc: "Heat-signature perimeter & industrial alert",
    img: "https://images.openai.com/static-rsc-4/W5Mp7PrPCD2xyITTvPn_WexGZdExpQlUDpm9U_OUnR7Oq-XnXf71nhi9zrhJfblRcGojJS89o-o5KdBZOgoyxxd-RSMkewQH7IMfecNNTcRdejiSJE6OqaPbuqshI_ceKlhEVVlFN4txRHj8dDMjA0oJw8VTFLe_uGU-yffYdkM?purpose=inline",
  },
  {
    name: "IP Camera",
    desc: "High-definition PoE NVR network camera",
    img: "https://images.openai.com/static-rsc-4/ZYHr2W_vvF1Q4ednioH0SlrQ66sKxo797QxeTOeaZ_i3rHTYvT1xTLAinChfQSESdXiF3fgYuiKbVDkkiE2uKxblarKepXS40RA3985A4f7-Ir9l_ZwN5gGzCIxj4u3PixMzSjABE6OlemChDmYTHdTVOMVIy2uXyXvvcgUgwfY?purpose=inline",
  },
  {
    name: "ANPR Camera",
    desc: "Automatic number plate recognition gate cam",
    img: "https://images.openai.com/static-rsc-4/1orVtC4glw6I1J1POUXYa7_APglPDH58sTWS_GEeQ7xBeaEdl9veadNVpOK62JufhwUhB0HJd3zCl41BA6XfK043fAoKuQdMfP0BORtKxPX7xafdkj1sjDfqh0TnT9e6jyRF-uxxK8_wDBOSzQ8WdI-zEWDheIyLG0oPO_iJNX0?purpose=inline",
  },
  {
    name: "Turret Camera",
    desc: "Anti-glare night vision dome-ball design",
    img: "https://images.openai.com/static-rsc-4/WA4dU7N5fyiPq39JgrVHhi42cZdhicJ4ibMSshsHeI-9HQQPSpLcI28RhXAFXa4WH0HT4YapmValKr8sQH2YrfoFERrYMQJWdd03NLeWKLUcvmLGEt_VicPgnThu_N5_8derK6bcM0ldPuys582rS7NMP_rGFSMXY2nINY9k6UI?purpose=inline",
  },
  {
    name: "Mini Camera",
    desc: "Compact discreet pinhole & indoor monitoring",
    img: "https://images.openai.com/static-rsc-4/61JXAXdbZbUv43LOWNd5CE9aq4F6rMatAQ_HmlNrvaJCqRq0avqPEOfR-clztlYW8qzG3TPggHFnMjVoAxHoVybYaTtJ8i8OpkzkjzZgvMuzEhFVrpEogET2eYaUBzxA6as8j8mBlA4qSWm9ob_EX2F15I5hrKwly0XTEQuZpLE?purpose=inline",
  },
];

const installationServices = [
  "New CCTV camera installation",
  "Home camera installation",
  "Office and commercial camera installation",
  "Shop and showroom CCTV installation",
  "Farmhouse and agricultural camera installation",
  "Solar camera installation",
  "Wireless camera installation",
  "DVR and NVR setup",
  "Mobile app configuration & remote viewing",
  "CCTV repair and troubleshooting",
  "Camera replacement",
  "CCTV shifting and relocation",
  "Cable replacement",
  "CCTV cleaning and maintenance",
  "Annual Maintenance Contract (AMC)",
];

const additionalSecurity = [
  "Video door phone installation",
  "Video doorbell installation",
  "Biometric attendance systems",
  "Access control systems",
  "Smart door locks",
  "Intercom installation",
  "Security alarm systems",
  "Motion detection systems",
];

const brands = [
  "CP Plus",
  "Hikvision",
  "Dahua",
  "EZVIZ",
  "TP-Link Tapo",
  "Godrej",
  "Honeywell",
  "Prama",
];

const accessories = [
  "DVR and NVR",
  "Hard disks",
  "CCTV cables",
  "Power adapters",
  "PoE switches",
  "Memory cards",
  "Solar panels",
  "Camera mounting brackets",
  "Network connectors",
  "UPS and backup systems",
];

export default function CctvCatalogSection() {
  return (
    <section
      className="w-full py-16 sm:py-24 bg-white relative overflow-hidden border-t border-slate-200/80"
      id="camera-catalog"
    >
      <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10 space-y-16">
        {/* 1. Camera Categories */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-label-code font-bold uppercase tracking-wider text-neutral-700 mb-3">
                <Camera className="w-3.5 h-3.5 text-brand-orange" />
                <span>12 Camera Categories</span>
              </div>
              <h2 className="font-heading-h2 text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
                Complete CCTV Camera Range
              </h2>
            </div>
            <p className="text-sm text-neutral-600 max-w-md">
              Sales, installation, repair, and AMC for homes, shops, offices, and farmlands across Marandahalli &amp; Dharmapuri.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {cameraCategories.map((cam) => (
              <div
                key={cam.name}
                className="group rounded-2xl bg-slate-50 border border-slate-200/90 overflow-hidden hover:shadow-lg hover:border-brand-orange/40 transition-all flex flex-col"
              >
                <div className="h-36 sm:h-44 w-full bg-white p-3 flex items-center justify-center overflow-hidden">
                  <img
                    src={cam.img}
                    alt={cam.name}
                    loading="lazy"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between bg-white border-t border-slate-100">
                  <div>
                    <h3 className="font-heading-h3 text-sm sm:text-base font-bold text-neutral-900">
                      {cam.name}
                    </h3>
                    <p className="text-xs text-neutral-600 mt-1">{cam.desc}</p>
                  </div>
                  <a
                    href={`https://wa.me/916374904387?text=${encodeURIComponent(
                      `Hi TN29, I want a quote for ${cam.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-label-code font-bold text-brand-orange hover:underline"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Get Quote</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Installation, Repair & Additional Security */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-label-code font-bold uppercase tracking-wider text-neutral-700 mb-4">
              <Wrench className="w-3.5 h-3.5 text-brand-orange" />
              <span>Installation, Repair &amp; AMC</span>
            </div>
            <h3 className="font-heading-h3 text-xl sm:text-2xl font-extrabold text-neutral-900 mb-4">
              End-to-End CCTV Services
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {installationServices.map((srv) => (
                <div key={srv} className="flex items-start gap-2 text-sm text-neutral-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{srv}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-label-code font-bold uppercase tracking-wider text-neutral-700 mb-4">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-orange" />
                <span>Additional Security Systems</span>
              </div>
              <h3 className="font-heading-h3 text-xl sm:text-2xl font-extrabold text-neutral-900 mb-4">
                Access Control &amp; Smart Locks
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {additionalSecurity.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm text-neutral-700">
                    <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2 text-xs font-label-code font-bold uppercase tracking-wider text-neutral-600 mb-3">
                <Award className="w-4 h-4 text-brand-orange" />
                <span>Authorized Brands We Supply</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {brands.map((brand) => (
                  <span
                    key={brand}
                    className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-neutral-800 shadow-2xs"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Other Products & Accessories */}
        <div className="rounded-3xl bg-[#3A0F34] text-white p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-2.5">
              <Package className="w-5 h-5 text-[#EAAA00]" />
              <h3 className="font-heading-h3 text-lg sm:text-xl font-extrabold">
                CCTV Accessories &amp; Backup Hardware
              </h3>
            </div>
            <span className="text-xs font-label-code text-[#DDE3E8]">
              Genuine Spares &amp; Power Backup
            </span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {accessories.map((acc) => (
              <span
                key={acc}
                className="px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-xs sm:text-sm font-medium text-white"
              >
                {acc}
              </span>
            ))}
          </div>
        </div>

        {/* 4. Local SEO Coverage: Dharmapuri, Palacode & Marandahalli */}
        <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-heading-h2 text-xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
              CCTV Camera Sales &amp; Installation in Dharmapuri, Palacode &amp; Marandahalli
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-3xl">
              Looking for the best CCTV camera solutions in Dharmapuri district? TN29 Computers provides CCTV camera sales, professional installation, repair and maintenance services for homes, shops, offices, commercial buildings and agricultural properties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white border border-slate-200 p-5">
              <h3 className="font-heading-h3 text-base font-bold text-neutral-900 mb-1.5">
                CCTV Camera Services in Marandahalli
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Get CCTV camera sales, installation, mobile viewing setup and same-day maintenance support in Marandahalli.
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-5">
              <h3 className="font-heading-h3 text-base font-bold text-neutral-900 mb-1.5">
                CCTV Camera Services in Palacode
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Explore security camera solutions for homes, shops, offices and agricultural properties in Palacode.
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-5">
              <h3 className="font-heading-h3 text-base font-bold text-neutral-900 mb-1.5">
                CCTV Camera Services in Dharmapuri
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Choose suitable CCTV camera systems with installation and technical support for residential and commercial properties in Dharmapuri.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <h3 className="font-heading-h3 text-base font-bold text-neutral-900 mb-3">
              Why Choose TN29 Computers?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {[
                "Multiple CCTV camera options",
                "Indoor and outdoor camera solutions",
                "Mobile phone live viewing setup",
                "DVR and NVR installation",
                "CCTV repair and maintenance",
                "Customer support and installation assistance",
              ].map((point) => (
                <div key={point} className="flex items-center gap-2 text-xs sm:text-sm text-neutral-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

