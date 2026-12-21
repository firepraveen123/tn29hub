import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ImageCompareSlider from "@/components/ImageCompareSlider";
import PhotographyCatalogSection from "@/components/PhotographyCatalogSection";
import FaqSection from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "Best Photo Studio in Marandahalli | Wedding & Event Photography",
  description:
    "Looking for the best photo studio in Marandahalli? Book professional wedding photography, pre-wedding shoots, birthday photography, event videography and customized photo frames.",
  keywords: [
    "Best Photo Studio in Marandahalli",
    "Photography Studio in Marandahalli",
    "Photo Studio in Marandahalli",
    "Best Photographer in Marandahalli",
    "Wedding Photography Marandahalli",
    "Pre-Wedding Shoot Marandahalli",
    "Photo Frame Shop Marandahalli",
    "Birthday Photography Marandahalli",
    "Event Photography Marandahalli",
    "Video Shooting Marandahalli",
  ],
  openGraph: {
    type: "website",
    siteName: "TN29 Computers & Multi-Studio Hub",
    title: "Best Photo Studio in Marandahalli | Wedding & Event Photography",
    description:
      "Looking for the best photo studio in Marandahalli? Book professional wedding photography, pre-wedding shoots, birthday photography, event videography and customized photo frames.",
    url: "/photography",
    images: [
      {
        url: "https://images.openai.com/static-rsc-4/Mi-NFXEzFdkO-Eppae4tzJZ6ephBOFK7D5t7yrFKaJsiY0RVCyU1tpAkaV1lEepRJ53yWgzPamOxgm6WSHW5XVw1QmWV4yye3R9ATRNmLME0eDp0VkKiwR5jPPS0soOBOsRYg5IO6COuZW6BCtu3VMKpPzCnBl0sp7J7tUlfJ9A?purpose=inline",
        width: 1200,
        height: 630,
        alt: "Happy Frame Photography & Custom Framing",
      },
    ],
  },
};

export default function PhotographyPage() {
  return (
    <>
      <Navbar />
      <main className="w-full pt-20 bg-bg-soft min-h-screen">
        <div className="flex flex-col w-full">
{/*  Top Ambient Glow specifically for Museum Gallery Canvas  */}
<div className="relative w-full overflow-hidden bg-bg-cream pt-6 sm:pt-10 pb-space-section-mobile lg:pb-space-section-desktop">
{/*  Looping Background Video + Subtle Architectural Grids & Vignette  */}
<div className="absolute inset-0 pointer-events-none overflow-hidden">
  <video
    autoPlay
    loop
    muted
    playsInline
    poster="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1920&q=80"
    className="w-full h-full object-cover opacity-25 filter sepia-[0.15]"
  >
    <source src="/videos/cctv-loop.mp4" type="video/mp4" />
  </video>
  <div className="absolute inset-0 bg-gradient-to-b from-bg-cream/85 via-bg-cream/75 to-bg-cream/95"></div>
</div>
<div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(#CA8A04_1px,transparent_1px)] [background-size:24px_24px]"></div>
<div className="absolute -top-32 right-1/4 w-96 h-96 bg-brand-yellow/15 rounded-full blur-3xl pointer-events-none"></div>
<div className="absolute top-1/2 -left-20 w-80 h-80 bg-accent-frames/10 rounded-full blur-3xl pointer-events-none"></div>
<div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
{/*  SECTION 1: HERO - GALLERY WALL  */}
<section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
{/*  Text Column (5 Cols)  */}
<div className="lg:col-span-5 flex flex-col items-start">
<div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tint-frames border border-accent-frames/30 shadow-sm mb-4">
<span className="w-2 h-2 rounded-full bg-accent-frames animate-ping"></span>
<span className="font-label-caps text-label-caps uppercase tracking-widest text-accent-frames font-semibold">Photography &amp; Frames</span>
</div>
<h1 className="font-display-editorial text-4xl sm:text-5xl lg:text-hero-h1 font-bold text-ink tracking-tight leading-[1.12] mb-6">
            Turn Your Beautiful <span className="text-accent-frames italic font-normal">Memories</span> Into Timeless Frames.
          </h1>
<p className="font-body-default text-ink-soft text-base sm:text-lg mb-8 leading-relaxed">
            Some moments deserve more than a photograph. Preserve your favourite memories with beautiful photo frames and personalized framing solutions from Happy Frame Photography.
          </p>
<div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
<a className="h-12 px-7 rounded-xl bg-accent-frames text-white font-heading-h3 text-sm font-semibold flex items-center justify-center gap-2 shadow-[0_10px_20px_-5px_rgba(202,138,4,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all" href="#services-archive">
<span>Explore Photo Frames</span>
<span className="material-symbols-outlined text-[18px]">arrow_downward</span>
</a>
<a className="h-12 px-7 rounded-xl bg-surface border border-accent-frames/40 text-ink font-heading-h3 text-sm font-semibold flex items-center justify-center gap-2 shadow-sm hover:bg-tint-frames transition-all" href="#connect-studio">
<span>Contact Us</span>
<span className="material-symbols-outlined text-[18px]">north_east</span>
</a>
</div>
{/*  Mini Museum Label Spec Sheet  */}
<div className="mt-10 pt-6 border-t border-accent-frames/20 flex items-center gap-6">
<div className="flex flex-col">
<span className="font-display-editorial text-2xl font-bold text-accent-frames leading-none">100%</span>
<span className="font-label-code text-label-code text-ink-soft mt-1">Archival Grade</span>
</div>
<div className="h-8 w-px bg-accent-frames/20"></div>
<div className="flex flex-col">
<span className="font-display-editorial text-2xl font-bold text-accent-frames leading-none">Teak</span>
<span className="font-label-code text-label-code text-ink-soft mt-1">&amp; Synthetic Woods</span>
</div>
<div className="h-8 w-px bg-accent-frames/20"></div>
<div className="flex flex-col">
<span className="font-display-editorial text-2xl font-bold text-accent-frames leading-none">Custom</span>
<span className="font-label-code text-label-code text-ink-soft mt-1">Cut-to-Fit Matting</span>
</div>
</div>
</div>
{/*  Visual Column: The Warm Gallery Wall (7 Cols)  */}
<div className="lg:col-span-7 relative">
{/*  Main Frame Composition Cluster  */}
<div className="relative min-h-[460px] sm:min-h-[520px] w-full p-4 flex items-center justify-center">
{/*  Frame 1: Centerpiece Luxury Teak Frame (Floating Center)  */}
<div className="relative z-20 w-[62%] sm:w-[56%] bg-tint-frames p-3.5 sm:p-5 rounded-sm shadow-[0_25px_50px_-12px_rgba(11,11,15,0.25)] border-[6px] border-[#A16207] ring-1 ring-amber-300/60 transform hover:-translate-y-1 transition-all duration-300">
<div className="p-2 sm:p-3 bg-surface border border-accent-frames/30 shadow-inner">
<div className="overflow-hidden aspect-[4/5] relative">
<img className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" data-alt="Fine art family portrait printed with warm archival gallery finish on fine cotton rag paper, surrounded by a pristine ivory museum matboard, illuminated by soft warm gallery ceiling spotlights, showcasing golden skin tones and deep heirloom tones." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBX_Kkc1GxyUCNNqR3RhNhxnvmByRcy-vX9-wJXbhrOrRAMyoYCj5PawXYFAF2drIwQyv5omuAgasUNhv3oAnC4Y4Tvns7FdLTaR9sjQq_BiyLFmwAfBy2FkeM-ybfa4aiDgAtJXZsP8blhJFPxtM4c9R5rMU-tdPW50w_1V983SA9MAQ5c-Ui5Y-u2ov0TqFtyL5NABB_LcNZmwVicjrzd31xwYsMLkX-tR3pLV-c" />
<div className="absolute bottom-2 right-2 bg-white/95 px-2.5 py-0.5 rounded text-[10px] text-amber-900 font-label-code border border-amber-200 shadow-sm font-semibold">
                    EDITION: ARCHIVAL
                  </div>
</div>
</div>
<div className="mt-2 text-center">
<span className="font-display-editorial text-xs italic text-ink-soft">Vijay Family Portraiture • Limited Teak</span>
</div>
</div>
{/*  Frame 2: Vintage Classic Landscape (Offset Top-Right)  */}
<div className="absolute top-2 right-0 sm:right-4 z-10 w-[42%] sm:w-[38%] bg-[#422006] p-2.5 sm:p-3.5 rounded shadow-[0_20px_35px_-8px_rgba(0,0,0,0.2)] border-[4px] border-[#78350F] rotate-3 hover:rotate-0 transition-transform duration-500">
<div className="p-2 bg-surface">
<div className="aspect-square overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Atmospheric sunset over South Indian landscape hills near Marandahalli captured in warm golden hour glow, framed with deep museum quality matting, displaying rich amber and earthy forest greens in fine art print fidelity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDd_kxH0bsolZaS1DdHrScga9ceMoebM77pqXmwWOvU9J8dcFfgmo2lw6xtEfcAcGVKgO52URw3zDYBp8eFlYgN10Glv-J4u1azKFM07fr2KcOu0yeswwE6rlVE8taEB5DdVUXqhoT-BYgOQ3yAkz-WglihBLDPMkmNdBwlBs_JoSeQQOJMSWf9lD41UU9XKuuUo6rY07tJOoLIQ258_RN8Vbx2GvIv9bER2v38KyU" />
</div>
</div>
<p className="font-label-code text-[9px] text-amber-100 text-center mt-1">SERIES: 01 HERITAGE</p>
</div>
{/*  Frame 3: Modern Slim Metal Frame (Offset Bottom-Left)  */}
<div className="absolute bottom-4 left-0 sm:left-4 z-30 w-[46%] sm:w-[42%] bg-surface p-3 rounded shadow-[0_20px_35px_-5px_rgba(0,0,0,0.18)] border-2 border-accent-frames -rotate-2 hover:rotate-0 transition-transform duration-500">
<div className="overflow-hidden aspect-[16/10]">
<img className="w-full h-full object-cover" data-alt="Traditional wedding ceremony candid photograph featuring golden garlands, laughing couple, detailed silk textiles, highlighted with museum grade anti-glare museum acrylic glass reflections under amber ambient lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcrwVIaGoac5pJh0ub4XtSHNpqbzhmii1NOfPbk-Rov8zm8P2LdKZpNcZJSJo0KgnOg0v3m3gOhFNIxHpy1UhNUv6dC26e905NxQJinHwjgAt2C9HHmGwp50DOniyovOO-riMbv_FqlyqZkj6F79uSwTG2vg9qOJLJ4ZeknhqObYmrZBvJEKm2miMBj8xe20DOf7RKmZgiR2uO7i41aegpStzclm2tHOlUvrrBNxg" />
</div>
<div className="mt-1.5 flex justify-between items-center text-[10px] font-label-code text-ink-soft">
<span>MATTE FINISH</span>
<span className="text-accent-frames font-bold">12×18 IN</span>
</div>
</div>
{/*  Decorative Museum Hanging Wires / Hanging Hardware illusion  */}
<div className="absolute -top-6 left-1/2 -translate-x-1/2 w-px h-10 bg-accent-frames/40 z-0"></div>
<div className="absolute -top-6 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-accent-frames z-10 shadow-sm"></div>
</div>
</div>
</section>
</div>
</div>
{/*  SECTION 2: ABOUT HAPPY FRAME PHOTOGRAPHY (MUSEUM PLAQUE STYLE)  */}
<section className="w-full py-space-section-mobile lg:py-space-section-desktop bg-surface relative">
<div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
{/*  Visual Display: Featured Framing Piece with Studio Lighting Halo  */}
<div className="lg:col-span-6 order-2 lg:order-1 flex justify-center">
<div className="relative w-full max-w-[480px]">
{/*  Gallery spotlight back shadow  */}
<div className="absolute inset-0 bg-accent-frames/10 rounded-2xl filter blur-2xl transform scale-95"></div>
{/*  Museum Frame Card Structure  */}
<div className="relative bg-bg-cream border-[3px] border-accent-frames/40 p-6 sm:p-8 rounded-xl shadow-xl">
{/*  Inner Thin Gold Matte Line  */}
<div className="border border-accent-frames/60 p-4 sm:p-6 bg-surface">
<div className="aspect-[4/3] w-full overflow-hidden shadow-inner relative">
<img className="w-full h-full object-cover" data-alt="Close-up detail of handcrafted bespoke picture frames being precision joined in a workshop, sawdust on dark wooden workbench, gold leaf foil application tool, with rich warm light emphasizing artisan craftsmanship in Marandahalli." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSiMFFnwbw0-19pd7pheg6b8meSns88A2VnYnqSgDsAVXBbbwbX9WP8heT05dXUlSFETMy108v-tYzAeHedtbgbMclaXCYsXx7dKgx57F0C2rAhprDd5g-0wIPrnAYdLwdz01FmdmkNf0QBkNdxaFDS2P8bbJRfmV4Rq-H5CdRUIg783z9rx7nzLvSOeD4tK98-H2_nL00ZQrHyo2X0bfdGCQIS7TX3C75q7pllbg" />
<div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded text-xs font-label-code text-ink font-semibold">
                    CRAFT BENCH NO. 4
                  </div>
</div>
<div className="mt-4 flex items-center justify-between text-xs text-ink-soft font-body-default">
<span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-accent-frames">verified</span>Hand-Jointed Moulding</span>
<span>99.2% Clarity Grade</span>
</div>
</div>
{/*  Brass corner ornamental brackets  */}
<div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-accent-frames"></div>
<div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-accent-frames"></div>
<div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-accent-frames"></div>
<div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-accent-frames"></div>
</div>
</div>
</div>
{/*  Museum Brass Plaque Text Block (6 Cols)  */}
<div className="lg:col-span-6 order-1 lg:order-2 flex flex-col">
{/*  Plaque Outer Mount  */}
<div className="bg-tint-frames p-6 sm:p-8 rounded-xl border border-accent-frames/40 shadow-md relative overflow-hidden">
{/*  Polished Brass Plaque Header  */}
<div className="flex items-center gap-3 pb-4 mb-5 border-b border-accent-frames/30">
<div className="w-3 h-3 rounded-full bg-accent-frames/50 ring-2 ring-accent-frames/20 shadow-inner"></div>
<span className="font-label-code text-xs uppercase tracking-widest text-accent-frames font-bold">Museum Plaque • Curatorial Note</span>
<div className="w-3 h-3 rounded-full bg-accent-frames/50 ring-2 ring-accent-frames/20 shadow-inner ml-auto"></div>
</div>
<h2 className="font-display-editorial text-heading-h2-mobile sm:text-heading-h2 text-ink font-bold leading-tight mb-4">
              Preserving Emotion in Polished Grain &amp; Glass
            </h2>
<p className="font-body-default text-ink text-base sm:text-body-default leading-relaxed mb-6">
              Happy Frame Photography is focused on making your memorable moments even more special. We offer photo frame solutions to display your favourite photographs, family memories and special occasions.
            </p>
<p className="font-body-default text-ink-soft text-sm sm:text-base leading-relaxed mb-8">
              From grand living room gallery clusters to intimate work desk portraits, our artisan framing techniques safeguard your prints against humidity, dust, and fading through museum-grade archival backing.
            </p>
{/*  4 Key Features Matrix (Museum specs)  */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
<div className="p-3.5 bg-surface rounded-lg border border-accent-frames/20 flex items-start gap-3">
<span className="material-symbols-outlined text-accent-frames text-[22px] shrink-0">forest</span>
<div>
<h4 className="font-heading-h3 text-sm font-bold text-ink">Premium Woods</h4>
<p className="font-body-default text-xs text-ink-soft">Teak &amp; synthetic engineered moisture-resistant profiles.</p>
</div>
</div>
<div className="p-3.5 bg-surface rounded-lg border border-accent-frames/20 flex items-start gap-3">
<span className="material-symbols-outlined text-accent-frames text-[22px] shrink-0">visibility</span>
<div>
<h4 className="font-heading-h3 text-sm font-bold text-ink">Anti-Glare Acrylic</h4>
<p className="font-body-default text-xs text-ink-soft">Shatterproof crystal clarity with non-reflective glaze.</p>
</div>
</div>
<div className="p-3.5 bg-surface rounded-lg border border-accent-frames/20 flex items-start gap-3">
<span className="material-symbols-outlined text-accent-frames text-[22px] shrink-0">history_edu</span>
<div>
<h4 className="font-heading-h3 text-sm font-bold text-ink">Archival Matte</h4>
<p className="font-body-default text-xs text-ink-soft">Acid-free cotton rag prints preventing hue degradation.</p>
</div>
</div>
<div className="p-3.5 bg-surface rounded-lg border border-accent-frames/20 flex items-start gap-3">
<span className="material-symbols-outlined text-accent-frames text-[22px] shrink-0">straighten</span>
<div>
<h4 className="font-heading-h3 text-sm font-bold text-ink">Custom Sizing</h4>
<p className="font-body-default text-xs text-ink-soft">Bespoke sizing from desk miniatures to 6ft wall murals.</p>
</div>
</div>
</div>
{/*  Plaque Fastener Rivets illusion  */}
<div className="absolute bottom-2.5 right-3 text-[10px] font-label-code text-accent-frames/70 uppercase">
              MARANDAHALLI CRAFTSMANSHIP GUARANTEE
            </div>
</div>
</div>
</div>
</div>
</section>
{/*  SECTION 3: OUR SERVICES (POLAROID FAN LAYOUT)  */}
<section className="w-full py-space-section-mobile lg:py-space-section-desktop bg-bg-soft relative overflow-hidden" id="services-archive">
<div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
{/*  Section Header  */}
<div className="text-center max-w-2xl mx-auto mb-14">
<span className="font-label-caps text-label-caps uppercase tracking-widest text-accent-frames font-semibold">Bespoke Catalog</span>
<h2 className="font-display-editorial text-heading-h2-mobile sm:text-heading-h2 text-ink font-bold mt-2">
          Curated Framing Services
        </h2>
<p className="font-body-default text-ink-soft text-sm sm:text-base mt-3">
          Hover over each fanned memory card to inspect the details, materials, and display options designed for your living spaces.
        </p>
</div>
{/*  Fanned Polaroid Layout Track  */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 items-stretch">
{/*  Polaroid Card 01  */}
<div className="group relative bg-surface p-4 sm:p-5 rounded-md shadow-md border border-border/80 transform lg:-rotate-2 hover:rotate-0 hover:-translate-y-3 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between">
<div>
<div className="aspect-square bg-slate-100 overflow-hidden mb-4 shadow-inner relative">
<img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Classic tabletop wooden photograph frame with stand holding a serene portrait of a mother and child, warm natural daylight reflecting off smooth varnished walnut timber." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4NZl7vdMVIl1sXk0KtESTd4n7HPkUkb8HDs4bk0Fj4R7EchaZn-muko_ADrBfuiCCxyNxyOtxc3tD7wCE8IQtVthfHESeDQfRoKSMercZuNRos8fFZMcJ7Y2S_6v2G3FzDgI2_gzNM9QJChxZPAFVOiU1H__zqm4FxfaJka6SSt0FyIMnWaOJa05ivJXWvf3cfhSaCMUhDi3YGljn_I4pjT8Adly-MaT8WJ-vPTM" />
<div className="absolute top-2 left-2 bg-ink/70 backdrop-blur-sm text-surface text-[10px] font-label-code px-2 py-0.5 rounded">
                01 / PHOTO FRAMES
              </div>
</div>
<div className="pt-1">
<span className="font-label-code text-[11px] text-accent-frames tracking-wider font-semibold">SERIES I</span>
<h3 className="font-display-editorial text-xl font-bold text-ink mt-1">Photo Frames</h3>
<p className="font-body-default text-xs text-ink-soft mt-2 leading-relaxed">
                Beautiful frame collections for your favourite photographs. Crafted for sideboards, nightstands, and study desks.
              </p>
</div>
</div>
<div className="mt-6 pt-3 border-t border-border flex items-center justify-between">
<span className="font-display-editorial italic text-xs text-accent-frames font-medium">Classic Elegance</span>
<span className="material-symbols-outlined text-[18px] text-ink-soft group-hover:text-accent-frames transition-colors">favorite</span>
</div>
</div>
{/*  Polaroid Card 02  */}
<div className="group relative bg-surface p-4 sm:p-5 rounded-md shadow-md border border-border/80 transform lg:rotate-1 hover:rotate-0 hover:-translate-y-3 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between">
<div>
<div className="aspect-square bg-slate-100 overflow-hidden mb-4 shadow-inner relative">
<img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Bespoke personalized wooden photo frame engraved with wedding anniversary dates and commemorative calligraphy, adorned with champagne gold inner trim on white marble desk." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOleLL3Km8lN0L2PPk7MVYotjV9Wb1XVlXJGXOmZb09YQmdBuV4N41F4iRKp5kmhD_I5X7TNoZHmjmjcZpE7Ijkw-6LLv2Kykjx3zTcpylkTSKsUMsreOfyTyo5Zs-4BMCol-OpnUXbRmj205riSKWFNwXAmZqRow8zs26h5lGLlU0ZOUxZoMPE3aSjoGWXoWM7HdAiwyn4ZLThvB066mpsWfSmCGoWzSeVRZ1Umw" />
<div className="absolute top-2 left-2 bg-accent-frames text-surface text-[10px] font-label-code px-2 py-0.5 rounded">
                02 / PERSONALIZED
              </div>
</div>
<div className="pt-1">
<span className="font-label-code text-[11px] text-accent-frames tracking-wider font-semibold">SERIES II</span>
<h3 className="font-display-editorial text-xl font-bold text-ink mt-1">Customized Frames</h3>
<p className="font-body-default text-xs text-ink-soft mt-2 leading-relaxed">
                Personalized frames designed around your memories, special dates, custom anniversary calligraphy, and style preferences.
              </p>
</div>
</div>
<div className="mt-6 pt-3 border-t border-border flex items-center justify-between">
<span className="font-display-editorial italic text-xs text-accent-frames font-medium">Laser Engraved</span>
<span className="material-symbols-outlined text-[18px] text-ink-soft group-hover:text-accent-frames transition-colors">auto_awesome</span>
</div>
</div>
{/*  Polaroid Card 03  */}
<div className="group relative bg-surface p-4 sm:p-5 rounded-md shadow-md border border-border/80 transform lg:-rotate-1 hover:rotate-0 hover:-translate-y-3 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between">
<div>
<div className="aspect-square bg-slate-100 overflow-hidden mb-4 shadow-inner relative">
<img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Multi-aperture collage picture frame with 9 curated square family celebration photos neatly cut into an off-white bevelled mat board inside a champagne gold frame." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDStAny99t2GyPytrPOqGeRbLdV6QOXBzWHoJ2XoExfK07dDl1S8LqRwT6g-XOQjb8BChSgg2SpiAFRjsUlq705ozWlxBNyhpd2HkuvsMK7dE-zUvzkF2I9pvBt77YZWi4ZxICY9nLkrlFY6f-2gnnByQpj0LntEFyoDD3aTzOQb8XHnTeogmflOlIlyJgSmzU7CkcuoUngiW2a23CnptKdhwYjtoPTUgZpidPTM5o" />
<div className="absolute top-2 left-2 bg-ink/70 backdrop-blur-sm text-surface text-[10px] font-label-code px-2 py-0.5 rounded">
                03 / STORY COLLAGE
              </div>
</div>
<div className="pt-1">
<span className="font-label-code text-[11px] text-accent-frames tracking-wider font-semibold">SERIES III</span>
<h3 className="font-display-editorial text-xl font-bold text-ink mt-1">Photo Collage Frames</h3>
<p className="font-body-default text-xs text-ink-soft mt-2 leading-relaxed">
                Bring multiple favourite moments together in one cohesive, beautiful display. Multi-aperture matting engineered to tell stories.
              </p>
</div>
</div>
<div className="mt-6 pt-3 border-t border-border flex items-center justify-between">
<span className="font-display-editorial italic text-xs text-accent-frames font-medium">Multi-Window Grid</span>
<span className="material-symbols-outlined text-[18px] text-ink-soft group-hover:text-accent-frames transition-colors">dashboard</span>
</div>
</div>
{/*  Polaroid Card 04  */}
<div className="group relative bg-surface p-4 sm:p-5 rounded-md shadow-md border border-border/80 transform lg:rotate-2 hover:rotate-0 hover:-translate-y-3 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between">
<div>
<div className="aspect-square bg-slate-100 overflow-hidden mb-4 shadow-inner relative">
<img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Contemporary living room gallery wall with seven coordinated large scale black and gold picture frames arranged symmetrically above an emerald velvet sofa, glowing spotlighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzZR0Lted9SRRcsw4gtUnL6Ys6Hcjbb1OU3caGVUzMr_r7Lmw0lrrSPfc0ba6MmtzZpCYu8ThcMCCTWjwvU2FYfue1RlcFFaql2g1aMphHt3B9T3CUJlZ3UVocO2nXAcw3Q-EsrbZehjDA6FyiBKu6noa138KMnKIm_zU71wz-p3cHY45dt4H9ZApeG8N3jym0iXkDragvfaLFwEqcIco4AsEWnNBmjKvoDz6pYLQ" />
<div className="absolute top-2 left-2 bg-ink/70 backdrop-blur-sm text-surface text-[10px] font-label-code px-2 py-0.5 rounded">
                04 / WALL GALLERIES
              </div>
</div>
<div className="pt-1">
<span className="font-label-code text-[11px] text-accent-frames tracking-wider font-semibold">SERIES IV</span>
<h3 className="font-display-editorial text-xl font-bold text-ink mt-1">Wall Photo Frames</h3>
<p className="font-body-default text-xs text-ink-soft mt-2 leading-relaxed">
                Stylish multi-frame galleries to decorate your home, living room, and workplace. Complete with layout planning templates.
              </p>
</div>
</div>
<div className="mt-6 pt-3 border-t border-border flex items-center justify-between">
<span className="font-display-editorial italic text-xs text-accent-frames font-medium">Grand Feature Wall</span>
<span className="material-symbols-outlined text-[18px] text-ink-soft group-hover:text-accent-frames transition-colors">grid_view</span>
</div>
</div>
</div>
{/*  Live Consultation Strip  */}
<div className="mt-12 bg-surface p-6 rounded-2xl border border-accent-frames/20 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-full bg-tint-frames border border-accent-frames/40 flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-accent-frames text-2xl">crop_original</span>
</div>
<div>
<h4 className="font-heading-h3 text-base font-bold text-ink">Need a custom dimension or peculiar wall space fitted?</h4>
<p className="font-body-default text-xs sm:text-sm text-ink-soft">Send your photo and wall dimensions via WhatsApp for an immediate digital mockup.</p>
</div>
</div>
<a className="h-11 px-5 rounded-lg bg-accent-frames text-white font-heading-h3 text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-amber-700 shadow-md transition-colors shrink-0" href="https://wa.me/918760661182?text=Hi%20Vijay,%20I%20would%20like%20a%20custom%20photo%20framing%20quote." rel="noopener noreferrer" target="_blank">
<span>Request Custom Mockup</span>
<span className="material-symbols-outlined text-[16px]">chat</span>
</a>
</div>
</div>
</section>
{/*  SECTION 4: MEET THE OWNER (ORNATE ROUND FRAME)  */}
<section className="w-full py-space-section-mobile lg:py-space-section-desktop bg-bg-cream relative">
<div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
<div className="bg-surface rounded-2xl border-2 border-accent-frames/30 p-8 sm:p-12 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center gap-8 md:gap-12">
{/*  Ambient Decorative Halo Behind Portrait  */}
<div className="absolute -top-24 -left-24 w-72 h-72 bg-accent-frames/10 rounded-full blur-2xl pointer-events-none"></div>
{/*  Ornate Gold Medallion Circular Frame  */}
<div className="relative shrink-0">
{/*  Outer Gold Filigree Ring Mockup  */}
<div className="w-52 h-52 sm:w-64 sm:h-64 rounded-full p-2.5 bg-gradient-to-tr from-accent-frames via-brand-yellow to-accent-frames shadow-[0_15px_35px_-5px_rgba(202,138,4,0.35)] flex items-center justify-center">
{/*  Inner Medallion Fluting  */}
<div className="w-full h-full rounded-full p-2 bg-tint-frames border-2 border-dashed border-accent-frames flex items-center justify-center">
<div className="w-full h-full rounded-full overflow-hidden shadow-inner relative">
<img className="w-full h-full object-cover" data-alt="Portrait of Vijay, framing specialist and owner of Happy Frame Photography, warmly smiling in his workshop surrounded by framed fine-art prints and wooden moulding stock, gentle warm backlight." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCe7P-Zx8o2yfGyFtRJmrBJh2olYsK7xioEmSOHuw4lbtqLhabeYJGVxm1id4QWqCshDcrS0OmIWbnv5K9Yq6FJrQWyhm7FIzLHA3HnXFiU-4AhSA4UCanN4XAb7-L7BZfJRDitulqwJgcUA5At3HxibPzAvV_OMLwIMeN-QmyBJQp3_WXqKm9WqjSKDF-Ft3xRQxYd9FEKhwLyZHbYqyt9x_tsnCaKsix2cgyYnOo" />
<div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
</div>
</div>
</div>
{/*  Ornamental seal tag  */}
<div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-accent-frames text-white px-3.5 py-0.5 rounded-full font-label-code text-[10px] tracking-wider uppercase font-semibold shadow-md whitespace-nowrap">
            STUDIO DIRECTOR
          </div>
</div>
{/*  Editorial Profile Details  */}
<div className="flex flex-col text-center md:text-left">
<div className="inline-flex items-center justify-center md:justify-start gap-2 mb-2">
<span className="w-2 h-2 rounded-full bg-accent-frames"></span>
<span className="font-label-caps text-label-caps text-accent-frames tracking-widest uppercase">Master Framer &amp; Founder</span>
</div>
<h2 className="font-display-editorial text-3xl sm:text-4xl font-bold text-ink">
            Vijay
          </h2>
<p className="font-label-code text-xs text-ink-soft uppercase tracking-wider mt-1 mb-4">
            Business Owner &amp; Framing Specialist • TN29 Creative Network
          </p>
<blockquote className="font-display-editorial text-lg sm:text-xl italic text-ink border-l-0 md:border-l-2 border-accent-frames/40 pl-0 md:pl-4 my-2 leading-relaxed">
            “Bringing memories to life through beautiful photo frame collections and creative presentation.”
          </blockquote>
<p className="font-body-default text-xs sm:text-sm text-ink-soft mt-3 leading-relaxed">
            With years dedicated to physical photo preservation, Vijay ensures every joint is seamless, every mount board is acid-free, and every family heirloom endures across generations in Marandahalli.
          </p>
{/*  Direct specialist contact pill  */}
<div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-4">
<a className="inline-flex items-center gap-2 text-xs font-heading-h3 font-semibold text-ink hover:text-accent-frames transition-colors" href="tel:+918760661182">
<span className="w-7 h-7 rounded-full bg-tint-frames border border-accent-frames/30 flex items-center justify-center text-accent-frames">
<span className="material-symbols-outlined text-[14px]">call</span>
</span>
<span>Direct Studio Desk: +91 8760661182</span>
</a>
<a className="inline-flex items-center gap-1.5 text-xs font-label-code text-accent-frames hover:underline" href="https://instagram.com/happy_frame_photography" rel="noopener noreferrer" target="_blank">
<span className="material-symbols-outlined text-[14px]">photo_camera</span>
<span>@happy_frame_photography</span>
</a>
</div>
</div>
</div>
</div>
</section>
{/*  SECTION 5: BEFORE / AFTER INTERACTIVE FRAMING SHOWCASE  */}
<section className="w-full py-space-section-mobile lg:py-space-section-desktop bg-surface relative">
<div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
<div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
<div>
<span className="font-label-caps text-label-caps uppercase tracking-widest text-accent-frames font-semibold">Transformative Craftsmanship</span>
<h2 className="font-display-editorial text-heading-h2-mobile sm:text-heading-h2 text-ink font-bold mt-2">
            The Preservation Difference
          </h2>
</div>
<p className="font-body-default text-sm text-ink-soft max-w-md mt-3 md:mt-0">
          Compare unframed raw photographs against our precision matted, glass-protected museum framing presentation.
        </p>
</div>
{/*  Interactive Before / After Sliders Grid  */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
{/*  Comparison Card 1: Family Wedding Archive  */}
<div className="bg-bg-soft rounded-2xl p-5 sm:p-6 border border-border shadow-sm flex flex-col">
<div className="flex items-center justify-between mb-4">
<div>
<h3 className="font-heading-h3 text-lg font-bold text-ink">Heritage Wedding Photograph</h3>
<p className="font-body-default text-xs text-ink-soft">Raw Unprotected Paper vs. Double Mat Champagne Gold Teak</p>
</div>
<span className="px-2.5 py-1 bg-tint-frames text-accent-frames text-[11px] font-label-code rounded-md font-semibold">
              SAMPLE #01
            </span>
</div>
{/*  Interactive Comparison Container  */}
<ImageCompareSlider
      id="compare-1"
      afterImg="https://lh3.googleusercontent.com/aida-public/AB6AXuCFPYbxf8lMqeKjCZhEn5wwe4NxKyQEOjWP0Z30Cymlqn5CFO8F995G9pcJJwJ3lYrYXU54PUskGGDu1dhDcAuIToptA8jax_DQTGnieEtcREsQ3aPvfDJNqx-Xwaz-rIbLs97B7ojCF9koFr31SU-Bo5Oqdxswkzo_qPvUbWB7w3r_Sp0502duVOjHxKRnoBkUCRjvCFO8q3Y3Kxcuxp6GRJO8_nj4iPSGxONbJNk"
      beforeImg="https://lh3.googleusercontent.com/aida-public/AB6AXuDnP70a8Qsn6uMgNTkFnp8HArC3W3jv-G89u5CBDhdpvaRItNaSxJL5kCkhM4xB21YiDxQL-JQbPkMOJ8bsXBi1akJZt-VLv1rKT4s4w_wAjrgQDWtnZ6flYlNszdEyXx0z8WjpB-EI3XNuwI6r9Nf0qxYwRfHqOJQEpC1k6Rr9glEZAVbZv4SLlL1YLm96Ox_vAf1e1_Ngi8F_I16y5_YdWSmC8mjC9YvaZw7_dx0"
      afterAlt="Exquisitely framed traditional South Indian wedding ceremony portrait with rich golden border detailing"
      beforeAlt="Unframed raw physical printed photograph with slight curled dog-eared edges"
      beforeLabel="RAW SNAPSHOT"
      afterLabel="MUSEUM ARCHIVAL FRAME"
      afterBorderClass="border-[#A16207]"
    />
<div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs text-ink-soft">
<span>Drag slider horizontally or hover to inspect finish</span>
<span className="font-label-code text-accent-frames font-medium">Anti-UV Acrylic • 20yr Shield</span>
</div>
</div>
{/*  Comparison Card 2: Solo Portraiture & Special Occasions  */}
<div className="bg-bg-soft rounded-2xl p-5 sm:p-6 border border-border shadow-sm flex flex-col">
<div className="flex items-center justify-between mb-4">
<div>
<h3 className="font-heading-h3 text-lg font-bold text-ink">Fine-Art Studio Portrait</h3>
<p className="font-body-default text-xs text-ink-soft">Digital Screen Print vs. Deep Shadowbox Floating Matte</p>
</div>
<span className="px-2.5 py-1 bg-tint-frames text-accent-frames text-[11px] font-label-code rounded-md font-semibold">
              SAMPLE #02
            </span>
</div>
{/*  Interactive Comparison Container 2  */}
<ImageCompareSlider
      id="compare-2"
      afterImg="https://lh3.googleusercontent.com/aida-public/AB6AXuCve1QiqvG2RK0j_a08PVliNBaIHMrEs0A_vB1UUqAbNGMogNejIyZ20qhw7PpfV8XNF7RmLp3BZb8VcOMuj--x9Dn7y2EV8bCeVjqTS0LuePRcv9Dsn2m_-GShYSEwuABNDawBpvo23HZ5thC4vG16sH53A7akvG2VLQlYiN74JbZZHWxLWN6hbYbVj-K5U5S3hyyl-p1lpDFSWCOIT9oLUstO9JKraUfB0s2cQc4"
      beforeImg="https://lh3.googleusercontent.com/aida-public/AB6AXuB-Sm0Mo-bLtdm3pUXz-jo4CssWqfhH1uzhEQMUjeHBUA44TALYEh6ROv7-eQ-7Tx4n2mncgUVafqQzB6ftiNgdegmqDf9Hm_dchdoZYGIYX93UJD-307zyMC2w9NverEEa0vdxH5BXoxRz0pmLrKownJqq75Cr_dW52r0UpQ3AfRlrrYajtadztq8pGtnuvDrW-JNeLdgKc97H5Qjuvju25AYMJntCmxcsOpkqc3s"
      afterAlt="Monochrome deep black and white fine-art portrait floating in deep shadowbox frame"
      beforeAlt="Flat standard inkjet print on thin photographic paper curling slightly"
      beforeLabel="RAW PRINT"
      afterLabel="GALLERY SHADOWBOX"
      afterBorderClass="border-[#CA8A04]"
    />
<div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs text-ink-soft">
<span>Engineered with 10mm spatial depth float</span>
<span className="font-label-code text-accent-frames font-medium">Custom Cut Profile</span>
</div>
</div>
</div>
</div>
</section>
{/*  SECTION 6: CONNECT WITH US (LUXURY GIFT CARD CTA)  */}
<section className="w-full py-space-section-mobile lg:py-space-section-desktop bg-bg-cream relative" id="connect-studio">
<div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
{/*  Luxury Gift Voucher Card Container  */}
<div className="relative bg-surface rounded-2xl border-2 border-accent-frames p-8 sm:p-12 shadow-2xl overflow-hidden">
{/*  Gold Ribbon Corner Detail (Section 9.6 Spec)  */}
<div className="absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-bl from-accent-frames via-brand-yellow to-accent-frames transform rotate-45 flex items-end justify-center shadow-md">
<span className="text-ink font-heading-h3 text-[10px] uppercase font-bold tracking-widest pb-1 text-center">GIFT • ART</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
<div className="md:col-span-7">
<div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-tint-frames border border-accent-frames/30 text-accent-frames font-label-code text-xs font-semibold mb-3">
<span>SPECIAL OCCASIONS &amp; MEMORIES</span>
</div>
<h2 className="font-display-editorial text-3xl sm:text-4xl font-bold text-ink mb-3">
              Make Your Memories Special With a Beautiful Photo Frame.
            </h2>
<p className="font-body-default text-ink-soft text-sm sm:text-base mb-6 leading-relaxed">
              Whether you are preparing a wedding gift, celebrating an anniversary, or framing an ancestral portrait, our team in Marandahalli crafts pieces that stand the test of time.
            </p>
<div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
{/*  Primary WhatsApp Action  */}
<a className="h-12 px-6 rounded-xl bg-whatsapp-green text-white font-heading-h3 text-sm font-semibold flex items-center justify-center gap-2 shadow-lg hover:scale-105 active:scale-95 transition-all" href="https://wa.me/918760661182?text=Hello%20Happy%20Frame%20Photography,%20I%20would%20like%20to%20order%20a%20frame." rel="noopener noreferrer" target="_blank">
<span className="material-symbols-outlined text-[20px]">chat</span>
<span>WhatsApp: +91 8760661182</span>
</a>
{/*  Instagram Portal Button  */}
<a className="h-12 px-6 rounded-xl bg-tint-frames border border-accent-frames text-ink font-heading-h3 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-accent-frames hover:text-white transition-all" href="https://instagram.com/happy_frame_photography" rel="noopener noreferrer" target="_blank">
<span className="material-symbols-outlined text-[20px] text-accent-frames">photo_camera</span>
<span>@happy_frame_photography</span>
</a>
</div>
</div>
{/*  Right Card Telemetry & Address Stamp  */}
<div className="md:col-span-5 bg-tint-frames p-6 rounded-xl border border-accent-frames/30 flex flex-col justify-between">
<div>
<div className="flex items-center justify-between pb-3 border-b border-accent-frames/20 mb-3">
<span className="font-label-code text-xs text-ink-soft">STUDIO DESK</span>
<span className="w-2 h-2 rounded-full bg-accent-frames"></span>
</div>
<h4 className="font-heading-h3 text-sm font-bold text-ink">Happy Frame Photography</h4>
<p className="font-body-default text-xs text-ink-soft mt-1 leading-relaxed">
                Part of TN29 Computers Creative Hub.<br />
                Near Impressive Tattoo Studio, Vellchandai Road, 4-Road, Marandahalli, Tamil Nadu.
              </p>
</div>
<div className="mt-6 pt-3 border-t border-accent-frames/20 flex flex-col gap-1.5 font-label-code text-[11px] text-ink-soft">
<div className="flex justify-between">
<span>Working Days:</span>
<span className="text-ink font-semibold">Mon - Sun</span>
</div>
<div className="flex justify-between">
<span>Direct Delivery:</span>
<span className="text-ink font-semibold">Tamil Nadu Wide</span>
</div>
<div className="flex justify-between">
<span>Packaging:</span>
<span className="text-accent-frames font-semibold">Cushioned Wooden Crate</span>
</div>
</div>
</div>
</div>
</div>
</div>
</section>

        <PhotographyCatalogSection />

        <FaqSection
          title="Photo Framing & Restoration FAQs"
          subtitle="Everything you need to know about Happy Frame Photography's archival framing and photo restoration."
          faqs={[
            {
              question: "What types of photo frames do you offer?",
              answer: "We craft custom wooden frames, synthetic museum-grade frames, matte-laminated wedding frames, canvas mounts, and LED backlit gift frames.",
            },
            {
              question: "Can you restore old, torn, or faded family photographs?",
              answer: "Yes! Our digital restoration lab repairs scratches, tears, water damage, and color fading, then prints on archival-grade paper that lasts for decades.",
            },
            {
              question: "Do you deliver framed photos outside Marandahalli?",
              answer: "Yes, we ship across Tamil Nadu in cushioned wooden crates to ensure zero glass or frame damage during transit.",
            },
            {
              question: "What paper and lamination quality do you use?",
              answer: "We use museum-grade archival matte and lustre photo papers with UV-protective lamination so colors never fade.",
            },
            {
              question: "Can I order custom sizes for wedding or temple portraits?",
              answer: "Yes, we custom-cut frames to any dimension, from tabletop sizes up to large 36x48 inch wall portraits.",
            },
            {
              question: "Do you offer LED backlit and gift frames?",
              answer: "Yes, we create custom LED backlit frames, collage frames, and wooden-engraved gift frames for birthdays, weddings, and anniversaries.",
            },
            {
              question: "How long does custom framing or restoration take?",
              answer: "Standard custom framing is ready within 24–48 hours, while detailed photo restoration takes 2–3 days depending on damage.",
            },
            {
              question: "Can I send my photos via WhatsApp for printing?",
              answer: "Yes! Send your high-resolution photos to +91 87606 61182 on WhatsApp and we will share frame previews before printing.",
            },
          ]}
        />

</div>
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}
