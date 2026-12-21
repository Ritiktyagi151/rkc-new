import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import {
  Reveal,
  EASE_SMOOTH,
  SafeImage,
} from "../../components/MotionPrimitives";
import { useQuoteModal } from "../../components/QuoteModal";

function showPreview(dialog) {
  if (dialog && !dialog.open) dialog.showModal();
}

// eslint-disable-next-line react-refresh/only-export-components
export const SAMPLE_WORKS = [
  {
    id: "shiva-feature-wall",
    title: "Shiva Sandstone Mural",
    category: "Stone Mural",
    material: "Sandstone",
    machine: "Heavy-Duty Stone CNC Router",
    machineLink: "/product/Heavy-Duty-Stone-CNC-Router",
    img: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_11.54.30_AM__1__3ebb6441.jpeg",
    span: "lg:col-span-4 lg:row-span-2 min-h-[280px] sm:min-h-[340px] lg:min-h-[540px]",
    objectPos: "object-center",
  },
  {
    id: "carved-marble-temple-pillar",
    title: "Marble Temple Pillar",
    category: "Rotary Pillar",
    material: "White Marble",
    machine: "Stone Pillar Carving Machine",
    machineLink: "/product/Stone-Pillar-Carving-Machine-Model-3036",
    img: "/rkc-newdata/WhatsApp Image 2026-12-03 at 9.58.03 AM.jpeg",
    span: "lg:col-span-3 lg:row-span-2 min-h-[280px] sm:min-h-[340px] lg:min-h-[540px]",
    objectPos: "object-center",
  },
  {
    id: "seven-horses-mural",
    title: "7 Horses 3D Mural",
    category: "3D Relief",
    material: "White Marble",
    machine: "3D Stone CNC Router",
    machineLink: "/product/3D-Stone-CNC-Router",
    img: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_11.54.31_AM__1__080a44d6.jpeg",
    span: "lg:col-span-5 min-h-[260px] sm:min-h-[280px] lg:min-h-[260px]",
    objectPos: "object-center",
  },
  {
    id: "om-lotus-panel",
    title: "Om & Lotus Panel",
    category: "Temple Relief",
    material: "Wood / Stone",
    machine: "Stone CNC Router Model 2036",
    machineLink: "/product/Stone-cnc-router-machine-model-2036",
    img: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_11.54.32_AM_621dd926.jpeg",
    span: "lg:col-span-5 min-h-[260px] sm:min-h-[280px] lg:min-h-[260px]",
    objectPos: "object-center",
  },
  {
    id: "marble-tree-wet-cut",
    title: "Marble Tree Engraving",
    category: "Wet Carving",
    material: "White Marble",
    machine: "Stone CNC Router Machine",
    machineLink: "/product/Stone-CNC-Router-Machine",
    img: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_11.54.31_AM_f56af8cc.jpeg",
    span: "lg:col-span-3 min-h-[280px] sm:min-h-[320px]",
    objectPos: "object-center",
  },
  {
    id: "geometric-mandala-panel",
    title: "3D Mandala Jaali",
    category: "3D Jaali",
    material: "Sandstone",
    machine: "Wood Engraving CNC Router",
    machineLink: "/product/Wood-Engraving-CNC-Router-Machine",
    img: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_11.54.31_AM__2__07d12a92.jpeg",
    span: "lg:col-span-3 min-h-[280px] sm:min-h-[320px]",
    objectPos: "object-center",
  },
  {
    id: "namaste-door-panel",
    title: "Namaste 3D Door",
    category: "Door Carving",
    material: "Teak / MDF",
    machine: "Door ATC CNC Routers",
    machineLink: "/product/Door-ATC-CNC-Routers",
    img: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_11.54.29_AM_3cf901ac.jpeg",
    span: "lg:col-span-3 min-h-[280px] sm:min-h-[320px]",
    objectPos: "object-center",
  },
  {
    id: "heritage-dwarapal-panels",
    title: "Heritage Arch Panels",
    category: "Heritage Stone",
    material: "Sandstone",
    machine: "Stone CNC Router 4-Head",
    machineLink: "/product/Stone-cnc-router-machine-4head",
    img: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_11.54.30_AM_d9f697b5.jpeg",
    span: "lg:col-span-3 min-h-[280px] sm:min-h-[320px]",
    objectPos: "object-center",
  },
];

export default function SampleWorkShowcase() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const { openQuote } = useQuoteModal();

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % SAMPLE_WORKS.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex(
          (prev) => (prev - 1 + SAMPLE_WORKS.length) % SAMPLE_WORKS.length
        );
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex]);

  return (
    <section
      id="cnc-sample-work"
      className="bg-[#0B1528] text-white py-16 lg:py-22 border-b border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-[#FBBF24] tracking-wide mb-2">
              Real CNC Output &amp; Carving Precision
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              What Our CNC Machines Carve &amp; Deliver
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
              Actual 3D marble, sandstone, and wood carvings produced on RK Corporation CNC machines.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openQuote("Custom CNC Carving Machine Inquiry")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FBBF24] text-[#0B1528] text-sm font-bold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request Machine For This Work</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/gallery?tab=samples"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg border border-slate-700 bg-[#112240] text-white text-sm font-semibold hover:border-[#FBBF24] hover:text-[#FBBF24] transition-colors whitespace-nowrap shrink-0"
            >
              <span>All Samples</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        {/* 7-Item Asymmetric Craftsmanship Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {SAMPLE_WORKS.map((work, idx) => (
            <Reveal
              key={work.id}
              delay={idx * 0.05}
              className={work.span}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative block w-full h-full text-left rounded-2xl overflow-hidden border border-slate-700 bg-[#071020] shadow-lg hover:border-[#FBBF24] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                <SafeImage
                  src={work.img}
                  alt={`${work.title} – CNC carved sample work by RK Corporation`}
                  className={`w-full h-full object-cover ${work.objectPos} transition-transform duration-500 ease-smooth group-hover:scale-105`}
                />

                {/* Top Expand Indicator */}
                <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-lg bg-[#0B1528]/85 border border-white/20 text-white group-hover:bg-[#FBBF24] group-hover:text-[#0B1528] transition-colors flex items-center justify-center">
                  <Maximize2 className="w-4 h-4" />
                </span>

                {/* Minimal Single-Row Caption Bar with Crisp Black Text */}
                <div className="absolute inset-x-0 bottom-0 px-3.5 py-2.5 bg-white/95 backdrop-blur-sm border-t border-slate-200 flex items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-black text-xs sm:text-sm leading-tight truncate">
                    {work.title}
                  </h3>
                  <span className="text-[11px] font-semibold text-[#1D4ED8] shrink-0">
                    {work.material}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Full-Resolution Uncropped Artwork Lightbox (Portaled Above Navbar) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {lightboxIndex !== null && (
              <dialog
                ref={showPreview}
                onCancel={() => setLightboxIndex(null)}
                className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none border-0 bg-transparent p-2.5 sm:p-8 open:flex items-center justify-center backdrop:bg-transparent"
                aria-label="CNC sample work full preview"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setLightboxIndex(null)}
                  className="fixed inset-0 bg-[#050B16]/90 backdrop-blur-sm"
                />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, ease: EASE_SMOOTH }}
              className="relative z-10 w-full max-w-4xl max-h-full bg-[#0B1528] rounded-2xl border border-slate-700 overflow-y-auto overscroll-contain shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 sm:py-4 border-b border-slate-800 text-white">
                <div className="min-w-0">
                  <p className="text-xs text-[#FBBF24] font-mono truncate">
                    {SAMPLE_WORKS[lightboxIndex].category} ·{" "}
                    {SAMPLE_WORKS[lightboxIndex].material} ·{" "}
                    <span className="tabular-nums">
                      {lightboxIndex + 1} / {SAMPLE_WORKS.length}
                    </span>
                  </p>
                  <h3 className="font-display text-sm sm:text-lg font-bold truncate mt-0.5">
                    {SAMPLE_WORKS[lightboxIndex].title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close preview"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative bg-[#071020] flex items-center justify-center p-2.5 sm:p-4">
                <SafeImage
                  src={SAMPLE_WORKS[lightboxIndex].img}
                  alt={SAMPLE_WORKS[lightboxIndex].title}
                  className="max-h-[min(60dvh,max(140px,calc(100dvh_-_16rem)))] w-auto object-contain rounded-lg"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (prev) =>
                        (prev - 1 + SAMPLE_WORKS.length) % SAMPLE_WORKS.length
                    )
                  }
                  aria-label="Previous sample work"
                  className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0B1528] border border-white/25 text-white hover:bg-[#FBBF24] hover:text-[#0B1528] transition-colors flex items-center justify-center"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev + 1) % SAMPLE_WORKS.length)
                  }
                  aria-label="Next sample work"
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0B1528] border border-white/25 text-white hover:bg-[#FBBF24] hover:text-[#0B1528] transition-colors flex items-center justify-center"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-t border-slate-800 bg-[#0F1D36] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-slate-300">
                  Recommended Machine:{" "}
                  <Link
                    to={SAMPLE_WORKS[lightboxIndex].machineLink}
                    onClick={() => setLightboxIndex(null)}
                    className="font-semibold text-[#FBBF24] hover:underline"
                  >
                    {SAMPLE_WORKS[lightboxIndex].machine}
                  </Link>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const targetMachine = SAMPLE_WORKS[lightboxIndex].machine;
                    setLightboxIndex(null);
                    openQuote(targetMachine);
                  }}
                  className="w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-lg bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold hover:bg-[#DC2626] transition-colors whitespace-nowrap shrink-0 text-center"
                >
                  Get Quote for This Machine
                </button>
              </div>
            </motion.div>
          </dialog>
        )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
