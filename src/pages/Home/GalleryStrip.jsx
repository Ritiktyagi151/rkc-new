import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { Reveal, StaggerGrid, StaggerItem, SafeImage, EASE_SMOOTH } from "../../components/MotionPrimitives";

const GALLERY_SHOWCASE = [
  {
    title: "RK Corporation Greater Noida Plant",
    category: "Manufacturing HQ",
    img: "/rkc-newdata/images/factory-photo-front-1.jpg",
  },
  {
    title: "Stone CNC Router 4-Head (RK-3015)",
    category: "Multi-Spindle Stone",
    img: "/rkc-newdata/images/rk-stone-4-head-1.jpg",
  },
  {
    title: "Stone CNC Router Model RK2036 Double Head",
    category: "Double-Head Stone",
    img: "/rkc-newdata/images/rk-stone-2036-double-head-1.jpg",
  },
  {
    title: "Super Model RK-3025 3-Head Stone CNC",
    category: "3-Head Stone Series",
    img: "/rkc-newdata/images/stone-3025-3-head-1.jpg",
  },
  {
    title: "No-Table 1000mm High-Gantry Stone CNC",
    category: "1000mm Z-Clearance",
    img: "/rkc-newdata/images/No-Table Type 1000mm High-Gantry Stone CNC Router.jpeg",
  },
  {
    title: "RK-2536 Double-Head Stone Profile Cutter",
    category: "Architectural Profiling",
    img: "/rkc-newdata/images/rk-stone-profile-cutter-1.jpg",
  },
  {
    title: "Dual-Bed Stone Pillar & Slab CNC Machine",
    category: "Rotary Pillar + Flat Bed",
    img: "/rkc-newdata/images/stone-pillar-machine-1.jpg",
  },
  {
    title: "Wood CNC Router Model RK-1325",
    category: "Industrial Woodworking",
    img: "/rkc-newdata/images/rk-1325-wood-cnc-1.jpg",
  },
  {
    title: "Wood Auto Tool Changer CNC Multi",
    category: "Woodworking ATC",
    img: "/assets/image/Product/Wood-AUTO-TOOLS-CHANGER-cnc-router-machine-multi.png",
    fit: "contain",
  },
  {
    title: "Metal Engraving CNC Model 6090",
    category: "Metal Fabrication",
    img: "/assets/image/Product/Metal-engraving-cnc-machine-model-6090.jpg",
  },
  {
    title: "Metal Engraving CNC Model 4040",
    category: "Compact Metal Series",
    img: "/assets/image/Product/Metal-engraving-cnc-model-4040.jpg",
  },
  {
    title: "CNC Router Model 1325 With Rotary Axis",
    category: "4th Axis Rotary",
    img: "/assets/image/Product/Cnc-router-machine-model-no-1325-with-rotary-axis.jpg",
  },
];

export default function GalleryStrip() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % GALLERY_SHOWCASE.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex(
          (prev) =>
            (prev - 1 + GALLERY_SHOWCASE.length) % GALLERY_SHOWCASE.length
        );
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  return (
    <section
      id="machine-gallery-strip"
      className="bg-white py-14 sm:py-16 lg:py-20 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-bold text-[#1D4ED8] tracking-wide mb-2">
              Real Machine Photography
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900">
              Inside Our CNC Machine Showcase
            </h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore complete gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {GALLERY_SHOWCASE.map((item, idx) => (
            <StaggerItem key={item.title}>
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group flex flex-col w-full h-full text-left rounded-2xl overflow-hidden border border-slate-200 bg-[#0B1528] shadow-sm hover:shadow-xl hover:shadow-blue-950/15 transition-all duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <div
                  className={`relative w-full aspect-[4/3] overflow-hidden ${
                    item.fit === "contain" ? "bg-white p-2" : "bg-[#071020]"
                  }`}
                >
                  <SafeImage
                    src={item.img}
                    alt={`${item.title} manufactured by RK Corporation`}
                    className={`w-full h-full transition-transform duration-500 ease-smooth group-hover:scale-105 ${
                      item.fit === "contain" ? "object-contain" : "object-cover"
                    }`}
                  />
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#0B1528]/80 border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
                <div className="p-3.5 sm:p-4 bg-[#0B1528] border-t border-white/10 w-full flex-1 flex flex-col justify-center">
                  <p className="text-[11px] font-semibold text-amber-300">
                    {item.category}
                  </p>
                  <h3 className="font-display text-sm sm:text-base font-bold text-white leading-snug line-clamp-1 mt-0.5">
                    {item.title}
                  </h3>
                </div>
              </button>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      {/* Homepage Photo Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Machine photograph preview"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-navy-950/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, ease: EASE_SMOOTH }}
              className="relative z-10 w-full max-w-4xl bg-navy-900 rounded-2xl border border-blue-400/30 overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 text-white">
                <div>
                  <p className="text-xs text-amber-400 font-medium">
                    {GALLERY_SHOWCASE[lightboxIndex].category} ·{" "}
                    <span className="font-mono tabular-nums">
                      {lightboxIndex + 1} / {GALLERY_SHOWCASE.length}
                    </span>
                  </p>
                  <h3 className="font-display text-base sm:text-lg font-bold">
                    {GALLERY_SHOWCASE[lightboxIndex].title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close preview"
                  className="w-10 h-10 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="relative bg-navy-950 flex items-center justify-center max-h-[72vh] min-h-[280px]">
                <SafeImage
                  src={GALLERY_SHOWCASE[lightboxIndex].img}
                  alt={GALLERY_SHOWCASE[lightboxIndex].title}
                  className="max-h-[70vh] w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (prev) =>
                        (prev - 1 + GALLERY_SHOWCASE.length) %
                        GALLERY_SHOWCASE.length
                    )
                  }
                  aria-label="Previous photograph"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-navy-900/85 border border-white/20 text-white hover:bg-amber-400 hover:text-navy-950 transition-colors flex items-center justify-center"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (prev) => (prev + 1) % GALLERY_SHOWCASE.length
                    )
                  }
                  aria-label="Next photograph"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-navy-900/85 border border-white/20 text-white hover:bg-amber-400 hover:text-navy-950 transition-colors flex items-center justify-center"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
