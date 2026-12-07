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
import { EASE_SMOOTH, SafeImage } from "../../components/MotionPrimitives";

const SHOWCASE_SLIDES = [
  {
    id: "model-4head",
    type: "image",
    title: "Stone CNC Router 4-Head",
    subtitle: "Multi-spindle heavy gantry for simultaneous marble & granite carving",
    spec: "4 Spindles · Water-Cooled · Heavy Steel Bed",
    src: "/assets/image/Product/Stone-cnc-router-machine4-head.jpg",
    link: "/product/Stone-cnc-router-machine-4head",
  },
  {
    id: "video-live",
    type: "video",
    title: "Live CNC Stone Carving",
    subtitle: "Real-time multi-axis wet-cut precision machining at Plant 1",
    spec: "Live Factory Floor Demo · Zero-Vibration Rail",
    src: "/assets/video/stone-machine1.mp4",
    link: "/gallery",
  },
  {
    id: "model-2036",
    type: "image",
    title: "Stone CNC Router Model 2036",
    subtitle: "High-rigidity precision engraving for temple stonework and monuments",
    spec: "AC Motor · Computerized · 220–440V",
    src: "/assets/image/Product/Stone-cnc-router-machine-model-2036.jpg",
    link: "/product/Stone-cnc-router-machine-model-2036",
  },
  {
    id: "wood-atc",
    type: "image",
    title: "Wood Auto Tool Changer CNC",
    subtitle: "Automated multi-bit tool carousel for continuous door & furniture output",
    spec: "ATC Carousel · Vacuum Bed · High Speed",
    src: "/assets/image/Product/Wood-AUTO-TOOLS-CHANGER-cnc-router-machine-multi.png",
    link: "/product/Wood-Auto-Tools-Changer-CNC-Router-Machine-Multi",
  },
  {
    id: "metal-6090",
    type: "image",
    title: "Metal Engraving CNC Model 6090",
    subtitle: "Cast-iron rigidity for precision brass, aluminum, and steel dies",
    spec: "600×900mm · High-Torque Spindle",
    src: "/assets/image/Product/Metal-engraving-cnc-machine-model-6090.jpg",
    link: "/product/Metal-Engraving-CNC-Model-6090",
  },
];

const METRICS = [
  { value: "22+ Years", label: "Manufacturing excellence since 2002", accent: "text-amber-400" },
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
      {/* Rich Architectural Backdrop + Brand Color Atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={heroFacilityImg}
          alt="RK Corporation multi-head CNC stone router carving marble slab"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-[#0B1528]/82" />
      </div>

      {/* Main Split Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 lg:pt-18 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_SMOOTH }}
              className="text-xs sm:text-sm font-semibold text-amber-400 tracking-wide mb-4"
            >
              Greater Noida, India · CNC Machinery Manufacturer Since 2002
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_SMOOTH }}
              className="font-display font-bold tracking-tight text-white leading-[1.07]"
              style={{ fontSize: "clamp(2.25rem, 4.3vw, 3.8rem)" }}
            >
              Precision CNC Routers Built for{" "}
              <span className="text-[#FBBF24]">
                Stone, Wood &amp; Metal
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE_SMOOTH }}
              className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl"
            >
              RK Corporation engineers heavy-duty multi-spindle stone engraving machines, automatic tool-changing woodworking routers, and industrial metal CNC systems built for nonstop factory output.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE_SMOOTH }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/productmain"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold shadow-lg hover:bg-[#DC2626] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <span>Explore 50+ CNC Machines</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={() => openQuote()}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-amber-400 text-navy-950 text-sm font-bold hover:bg-amber-300 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                Request Custom Quote
              </button>
            </motion.div>

            {/* Quick Machine Thumbnails Jump Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_SMOOTH }}
              className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4 text-xs text-slate-300"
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
            <div className="relative rounded-2xl overflow-hidden border border-blue-400/25 bg-navy-900 shadow-2xl shadow-blue-950/60 flex-1 min-h-[340px] sm:min-h-[400px] lg:min-h-[450px] flex flex-col justify-between">
              {/* Media Viewport */}
              <div className="relative flex-1 min-h-[260px] sm:min-h-[310px] overflow-hidden bg-navy-950">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.45, ease: EASE_SMOOTH }}
                    className="absolute inset-0"
                  >
                    {current.type === "video" ? (
                      <video
                        src={current.src}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <SafeImage
                        src={current.src}
                        alt={current.title}
                        loading="eager"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Slide Controls */}
                <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setAutoPlay((p) => !p)}
                    aria-label={autoPlay ? "Pause showcase" : "Play showcase"}
                    className="w-9 h-9 rounded-lg bg-navy-950/75 backdrop-blur-sm border border-white/20 text-white hover:bg-[#1D4ED8] transition-colors flex items-center justify-center"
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
                    className="w-9 h-9 rounded-lg bg-navy-950/75 backdrop-blur-sm border border-white/20 text-white hover:bg-[#1D4ED8] transition-colors flex items-center justify-center"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next machine"
                    className="w-9 h-9 rounded-lg bg-navy-950/75 backdrop-blur-sm border border-white/20 text-white hover:bg-[#1D4ED8] transition-colors flex items-center justify-center"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Bottom Caption Bar inside media */}
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 z-10 bg-[#0B1528]/90 border-t border-white/10 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-amber-300 tabular-nums mb-1 truncate">
                      {current.spec}
                    </p>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-white truncate">
                      {current.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-200 mt-0.5 line-clamp-1">
                      {current.subtitle}
                    </p>
                  </div>
                  <Link
                    to={current.link}
                    className="px-4 py-2 rounded-lg bg-amber-400 text-navy-950 text-xs font-bold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
                  >
                    Inspect Specs
                  </Link>
                </div>
              </div>

              {/* 5-Slide Interactive Selector Bar */}
              <div className="grid grid-cols-5 border-t border-slate-800 bg-navy-900/95">
                {SHOWCASE_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveIndex(idx);
                    }}
                    className={`px-2.5 py-3 text-left transition-colors border-r last:border-r-0 border-slate-800 relative focus-visible:outline-none ${
                      idx === activeIndex
                        ? "bg-[#1D4ED8]/25 text-white"
                        : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                    }`}
                  >
                    {idx === activeIndex && (
                      <span className="absolute top-0 left-0 right-0 h-[3px] bg-[#FBBF24]" />
                    )}
                    <span className="font-mono text-[10px] block text-amber-400 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-[11px] font-semibold block truncate mt-0.5">
                      {slide.type === "video"
                        ? "Live Video"
                        : slide.title.replace("Stone CNC Router ", "")}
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
