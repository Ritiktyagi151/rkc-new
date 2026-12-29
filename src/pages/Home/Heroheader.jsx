import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
} from "lucide-react";
import heroFacilityImg from "../../assets/images/hero_cnc_stone_facility_1796617902451.jpg";
import { useQuoteModal } from "../../components/QuoteModal";
import {
  EASE_SMOOTH,
  SafeImage,
  toSafeMediaUrl,
} from "../../components/MotionPrimitives";

const SHOWCASE_SLIDES = [
  {
    id: "model-4head",
    type: "image",
    shortLabel: "4-Head",
    title: "Stone CNC Router 4-Head",
    subtitle: "RK-3015 multi-spindle heavy gantry for simultaneous marble & granite carving",
    spec: "4 Spindles · Water-Cooled · Heavy Steel Bed",
    src: "/rkc-newdata/images/rk-stone-4-head-1.jpg",
    link: "/product/Stone-cnc-router-machine-4head",
  },
  {
    id: "video-live",
    type: "video",
    shortLabel: "Live Video",
    title: "Live 4-Axis Rotary Stone Pillar Carving",
    subtitle: "Real-time wet-cut sandstone temple pillar sculpting at our Greater Noida floor",
    spec: "Live Rotary Demo · High-Pressure Coolant Jet",
    src: "/rkc-newdata/WhatsApp Video 2026-12-04 at 1.48.27 PM.mp4",
    poster: "/rkc-newdata/images/poster-rotary-2.jpg",
    link: "/gallery?tab=video",
  },
  {
    id: "model-2036",
    type: "image",
    shortLabel: "RK-2036",
    title: "Stone CNC Router Model RK2036 Double Head",
    subtitle: "Dual-spindle high-rigidity engraving for temple stonework and monuments",
    spec: "Double Head · Heavy Gantry · 220–440V",
    src: "/rkc-newdata/images/rk-stone-2036-double-head-1.jpg",
    link: "/product/Stone-cnc-router-machine-model-2036",
  },
  {
    id: "wood-1325",
    type: "image",
    shortLabel: "Wood 1325",
    title: "Wood CNC Router Model RK-1325",
    subtitle: "High-speed precision woodworking gantry for doors, panels, and furniture",
    spec: "1300×2500mm · Vacuum Ready · Heavy Frame",
    src: "/rkc-newdata/images/rk-1325-wood-cnc-1.jpg",
    link: "/product/Wood-CNC-Router-Model-No-1325",
  },
  {
    id: "stone-3025-3head",
    type: "image",
    shortLabel: "3-Head",
    title: "Super Model RK-3025 3-Head Stone CNC",
    subtitle: "Triple water-cooled spindle production powerhouse for high-volume marble relief",
    spec: "3 Spindles · Stainless T-Slot Bed",
    src: "/rkc-newdata/images/stone-3025-3-head-1.jpg",
    link: "/product/Heavy-Duty-Stone-CNC-Router",
  },
];

const METRICS = [
  { value: "15+ Years", label: "Manufacturing excellence since 2011", accent: "text-amber-400" },
  { value: "50+ Models", label: "Stone, wood, door, metal & laser CNC", accent: "text-sky-400" },
  { value: "20 Units/Day", label: "Greater Noida plant supply capacity", accent: "text-amber-400" },
  { value: "1-Year", label: "Factory warranty & pan-India support", accent: "text-sky-400" },
];

export default function Heroheader() {
  const { openQuote } = useQuoteModal();
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const current = SHOWCASE_SLIDES[activeIndex];

  const handlePrev = () => {
    setAutoPlay(false);
    setActiveIndex(
      (prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length
    );
  };

  const handleNext = () => {
    setAutoPlay(false);
    setActiveIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
  };

  return (
    <section className="relative bg-navy-950 text-white overflow-hidden">
      {/* Rich Architectural Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={heroFacilityImg}
          alt="RK Corporation multi-head CNC stone router carving marble slab"
          className="w-full h-full object-cover opacity-20 sm:object-contain sm:opacity-40"
        />
        <div className="absolute inset-0 bg-[#0B1528]/90 sm:bg-[#0B1528]/80" />
      </div>

      {/* Main Split Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-7 sm:pt-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_SMOOTH }}
              className="text-[10px] sm:text-sm font-semibold text-amber-400 tracking-[0.12em] uppercase mb-2 sm:mb-4"
            >
              Greater Noida, India · CNC Machinery Manufacturer Since 2011
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_SMOOTH }}
              className="font-display font-bold tracking-tight text-white leading-[1.08]"
              style={{ fontSize: "clamp(1.8rem, 7vw, 3.8rem)" }}
            >
              <span className="sm:hidden">Precision CNC Routers</span>
              <span className="hidden sm:inline">Precision CNC Routers Built for </span>{" "}
              <span className="text-[#FBBF24]">
                <span className="sm:hidden">for Stone &amp; Wood</span>
                <span className="hidden sm:inline">Stone, Wood &amp; Metal</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE_SMOOTH }}
              className="mt-2.5 sm:mt-5 text-[13px] sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-xl"
            >
              <span className="sm:hidden">Heavy-duty CNC machines engineered for precise, reliable factory production.</span>
              <span className="hidden sm:inline">RK Corporation engineers heavy-duty multi-spindle stone engraving machines, automatic tool-changing woodworking routers, and industrial metal CNC systems built for nonstop factory output.</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE_SMOOTH }}
              className="mt-4 sm:mt-8 flex flex-col min-[390px]:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 sm:gap-4"
            >
              <Link
                to="/productmain"
                className="inline-flex items-center justify-center gap-1.5 px-3 min-[390px]:px-2.5 sm:px-6 py-3 sm:py-3.5 rounded-lg bg-[#1D4ED8] text-white text-xs min-[390px]:text-[11px] sm:text-sm font-semibold shadow-lg hover:bg-[#DC2626] transition-colors duration-200 text-center leading-tight min-w-0 flex-1 sm:flex-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <span>Explore 50+ CNC Machines</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={() => openQuote()}
                className="inline-flex items-center justify-center px-3 min-[390px]:px-2.5 sm:px-6 py-3 sm:py-3.5 rounded-lg bg-amber-400 text-navy-950 text-xs min-[390px]:text-[11px] sm:text-sm font-bold hover:bg-amber-300 transition-colors duration-200 text-center leading-tight min-w-0 flex-1 sm:flex-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                Request Custom Quote
              </button>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_SMOOTH }}
              className="hidden sm:flex mt-5 sm:mt-8 pt-4 sm:pt-6 border-t border-white/10 flex-wrap items-center gap-2.5 sm:gap-4 text-[11px] sm:text-xs text-slate-300"
            >
              <a
                href="#factory-videos"
                className="inline-flex items-center gap-2 font-semibold text-sky-300 hover:text-amber-300 transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Watch Live Factory Videos</span>
              </a>
              <span aria-hidden="true" className="text-slate-600">/</span>
              <a
                href="#machine-gallery-strip"
                className="font-medium text-slate-300 hover:text-white transition-colors"
              >
                View Machine Photo Gallery
              </a>
            </motion.div>
          </div>

          {/* Right Interactive Machine & Video Showcase Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE_SMOOTH }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="relative rounded-2xl overflow-hidden border border-blue-400/25 bg-navy-900 shadow-2xl shadow-blue-950/60 flex-1 flex flex-col">
              {/* Media Viewport (Unobstructed across all screen sizes) */}
              <div className="relative aspect-[16/10] sm:aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[300px] overflow-hidden bg-[#071020]">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE_SMOOTH }}
                    className="absolute inset-0"
                  >
                    {current.type === "video" ? (
                      <video
                        src={toSafeMediaUrl(current.src)}
                        poster={current.poster}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <SafeImage
                        src={current.src}
                        alt={current.title}
                        loading="eager"
                        className="w-full h-full object-contain"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Slide Controls */}
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setAutoPlay((p) => !p)}
                    aria-label={autoPlay ? "Pause showcase" : "Play showcase"}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#0B1528]/80 border border-white/20 text-white hover:bg-[#1D4ED8] transition-colors flex items-center justify-center"
                  >
                    {autoPlay ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Play className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous machine"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#0B1528]/80 border border-white/20 text-white hover:bg-[#1D4ED8] transition-colors flex items-center justify-center"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next machine"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#0B1528]/80 border border-white/20 text-white hover:bg-[#1D4ED8] transition-colors flex items-center justify-center"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Clean Solid Caption Bar Below Media (Zero Photo Overlap) */}
              <div className="p-3 sm:p-5 bg-[#0B1528] border-t border-white/10 flex flex-row items-center sm:items-end justify-between gap-2 sm:gap-4">
                <div className="min-w-0">
                  <p className="hidden sm:block font-mono text-[11px] sm:text-xs text-amber-300 tabular-nums mb-1 truncate">
                    {current.spec}
                  </p>
                  <h2 className="font-display text-sm sm:text-lg lg:text-xl font-bold text-white leading-tight line-clamp-2 sm:truncate">
                    {current.title}
                  </h2>
                  <p className="hidden sm:block text-xs sm:text-sm text-slate-300 mt-0.5 line-clamp-1">
                    {current.subtitle}
                  </p>
                </div>
                <Link
                  to={current.link}
                  className="inline-flex items-center justify-center px-2.5 sm:px-4 py-2 rounded-lg bg-amber-400 text-navy-950 text-[10px] sm:text-xs font-bold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 self-center sm:self-end"
                >
                  Inspect Specs
                </Link>
              </div>

              {/* 5-Slide Interactive Selector Bar */}
              <div className="grid grid-cols-5 border-t border-slate-800 bg-navy-900">
                {SHOWCASE_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveIndex(idx);
                    }}
                    className={`px-1.5 sm:px-2.5 py-2.5 sm:py-3 text-left transition-colors border-r last:border-r-0 border-slate-800 relative focus-visible:outline-none ${
                      idx === activeIndex
                        ? "bg-[#1D4ED8]/30 text-white"
                        : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                    }`}
                  >
                    {idx === activeIndex && (
                      <span className="absolute top-0 left-0 right-0 h-[3px] bg-[#FBBF24]" />
                    )}
                    <span className="font-mono text-[10px] block text-amber-400 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-semibold block truncate mt-0.5">
                      {slide.shortLabel}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width 4-Column Vibrant Proof Strip */}
      <div className="relative border-t border-slate-800 bg-[#0F1F40]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {METRICS.map((metric) => (
              <div key={metric.value} className="space-y-1">
                <div
                  className={`font-display text-2xl sm:text-3xl font-bold tabular-nums tracking-tight ${metric.accent}`}
                >
                  {metric.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-200 leading-snug">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
