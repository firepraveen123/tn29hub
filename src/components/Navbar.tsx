"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Phone, ChevronRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Camera Business", href: "/camera" },
    { label: "Tattoo Studio", href: "/tattoo" },
    { label: "Photo Frames", href: "/photography" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white/90 backdrop-blur-xl border-b border-slate-200/90 shadow-xs transition-all">
      <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-space-xs">
        
        {/* Brand Logo & Title with Clean Modern Typography */}
        <Link href="/" className="flex items-center gap-3.5 group shrink-0">
          <div className="bg-white rounded-2xl p-1.5 flex items-center justify-center shrink-0 shadow-sm border border-slate-200 group-hover:scale-105 transition-transform">
            <img
              alt="TN29 Computers Brand Logo"
              className="h-10 sm:h-11 w-auto object-contain rounded-xl"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1vL0RAuwnPcIRqJ3NoLAWA65VYl8IJkjuyKaKQs0wL-eCLVzK48s7HcfaK8RlUZOivL5YeMEc_xNa9_VZv1zphAQZWxiy5VPE7i1-GIkfWfMvbdG3hIBYq-WLPioslVMqT3-ieFbYsRCMerneMhgw782rkGASoo93I2olPgv4B5Hp330J2qCsgXJlcXFzvYZvrqQP6DJnAXATtBlspC6GJXs0eR9L5Yxmd0eWN_-nFT9uJUjaSUvG"
            />
          </div>
          <div className="flex flex-col justify-center">
            <div className="flex items-baseline leading-none">
              <span className="font-heading-h2 font-black text-2xl sm:text-[26px] tracking-tight text-neutral-900 group-hover:text-brand-orange transition-colors">
                TN<span className="text-brand-orange">29</span>
              </span>
              <span className="w-2 h-2 rounded-full bg-brand-orange ml-1 mb-0.5 inline-block animate-pulse"></span>
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-[10px] sm:text-[10.5px] font-label-code font-bold tracking-[0.2em] text-neutral-500 uppercase leading-none">
                CCTV • Tattoo • Frames
              </span>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1.5 p-1.5 rounded-full bg-slate-100/90 border border-slate-200/80 shadow-xs">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : link.href.startsWith("/#")
                ? false
                : pathname === link.href;

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-heading-h3 font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-brand-orange text-white font-bold shadow-md shadow-brand-orange/25 scale-[1.02]"
                    : "text-neutral-600 hover:text-neutral-950 hover:bg-white/90"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="tel:+916374904387"
            className="h-10 sm:h-12 px-4 sm:px-6 rounded-xl bg-gradient-to-r from-brand-orange to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-heading-h3 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md shadow-brand-orange/20 hover:scale-105 active:scale-95 transition-all whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-white" />
            <span>Call Desk</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-neutral-800 hover:bg-slate-200 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl px-4 py-4 flex flex-col gap-2 shadow-xl">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : link.href.startsWith("/#")
                ? false
                : pathname === link.href;

            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-heading-h3 font-medium flex items-center justify-between transition-all ${
                  isActive
                    ? "bg-brand-orange text-white font-bold shadow-xs"
                    : "text-neutral-700 hover:bg-slate-100 hover:text-neutral-900"
                }`}
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 opacity-50" />
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
