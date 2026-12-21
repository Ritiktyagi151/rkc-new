import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import {
  EASE_SMOOTH,
  SafeImage,
  toSafeMediaUrl,
} from "../../components/MotionPrimitives";
import { SAMPLE_WORKS } from "../Home/SampleWorkShowcase";
import { useSEO } from "../../hooks/useSEO";

const GALLERY_IMAGES = [
  {
    id: 1,
    title: "RK Corporation Greater Noida Manufacturing Plant",
    category: "Factory Headquarters",
    img: "/rkc-newdata/images/factory-photo-front-1.jpg",
  },
  {
    id: 2,
    title: "Stone CNC Router 4-Head (Model RK-3015)",
    category: "Multi-Spindle Stone",
    img: "/rkc-newdata/images/rk-stone-4-head-1.jpg",
  },
  {
    id: 3,
    title: "Stone CNC Router Model RK2036 Double Head",
    category: "Double-Head Stone",
    img: "/rkc-newdata/images/rk-stone-2036-double-head-1.jpg",
  },
  {
    id: 4,
    title: "Super Model RK-3025 3-Head Stone CNC Router",
    category: "3-Head Stone Series",
    img: "/rkc-newdata/images/stone-3025-3-head-1.jpg",
  },
  {
    id: 5,
    title: "Stone CNC Router RK-1325 Single Head",
    category: "Single-Head Stone",
    img: "/rkc-newdata/images/stone-cnc-1325-single-head-1.jpg",
    fit: "contain",
  },
  {
    id: 6,
    title: "No-Table 1000mm High-Gantry Stone CNC Router",
    category: "1000mm Z-Clearance",
    img: "/rkc-newdata/images/No-Table Type 1000mm High-Gantry Stone CNC Router.jpeg",
  },
  {
    id: 7,
    title: "RK-2536 Double-Head Stone Profile Cutter Machine",
    category: "Stone Profiling",
    img: "/rkc-newdata/images/rk-stone-profile-cutter-1.jpg",
  },
  {
    id: 8,
    title: "Stone Pillar Carving Machine (Spindle + Saw Blade)",
    category: "Pillar Carving",
    img: "/rkc-newdata/images/stone-pillar-carving-machine-1.jpg",
    fit: "contain",
  },
  {
    id: 9,
    title: "Dual-Bed Rotary Pillar & Flat-Bed Stone CNC Machine",
    category: "Rotary + Flat Combo",
    img: "/rkc-newdata/images/stone-pillar-machine-1.jpg",
  },
  {
    id: 10,
    title: "Wood CNC Router Model RK-1325",
    category: "Woodworking",
    img: "/rkc-newdata/images/rk-1325-wood-cnc-1.jpg",
  },
  {
    id: 11,
    title: "Wood Engraving RK-1325 (Roller, Vacuum & Side Rotary)",
    category: "Woodworking Catalog",
    img: "/rkc-newdata/images/catalog-wood-engraving-1325-1.jpg",
  },
  {
    id: 12,
    title: "Metal Engraving CNC Model 6090",
    category: "Metal Series",
    img: "/assets/image/Product/Metal-engraving-cnc-machine-model-6090.jpg",
  },
  {
    id: 13,
    title: "Wood Auto Tool Changer CNC Router (Multi)",
    category: "Wood ATC Series",
    img: "/assets/image/Product/Wood-AUTO-TOOLS-CHANGER-cnc-router-machine-multi.png",
    fit: "contain",
  },
  {
    id: 14,
    title: "Wood CNC Router Multi-Head Production System",
    category: "Wood Multi-Head",
    img: "/assets/image/Product/Wood-cnc-router-machine-multi-head.jpg",
    fit: "contain",
  },
  {
    id: 15,
    title: "Metal Engraving CNC Model 4040",
    category: "Precision Metal CNC",
    img: "/assets/image/Product/Metal-engraving-cnc-model-4040.jpg",
    fit: "contain",
  },
  {
    id: 16,
    title: "Pattern & Door CNC Router Model 1325",
    category: "Door & Pattern CNC",
    img: "/assets/image/Product/Pattern-cnc-router-machine-model-1325.png",
    fit: "contain",
  },
];

const GALLERY_VIDEOS = [
  {
    id: 1,
    title: "4-Axis Rotary Stone Pillar Carving – Live Wet Cut",
    caption:
      "Water-cooled CNC spindle carving a fluted lotus temple pillar base in solid sandstone with continuous coolant flow.",
    src: "/rkc-newdata/WhatsApp Video 2026-12-02 at 7.53.23 PM.mp4",
    poster: "/rkc-newdata/images/poster-rotary-1.jpg",
  },
  {
    id: 2,
    title: "Precision Sandstone Temple Pillar Finishing Pass",
    caption:
      "Detailed 3D floral motif and lotus capital machining on our heavy-duty rotary pillar CNC router.",
    src: "/rkc-newdata/WhatsApp Video 2026-12-04 at 1.48.27 PM.mp4",
    poster: "/rkc-newdata/images/poster-rotary-2.jpg",
  },
  {
    id: 3,
    title: "Stone CNC Router Flat-Bed Wet-Cutting Demo",
    caption:
      "Multi-axis water-cooled spindle carving intricate stone relief on our Greater Noida production floor.",
    src: "/assets/video/stone-machine1.mp4",
    poster: "/rkc-newdata/images/poster-stone-flat.jpg",
  },
  {
    id: 4,
    title: "Factory Dispatch & Gantry Operation",
    caption:
      "Precision axis calibration and heavy gantry motion verification prior to client shipping.",
    src: "/assets/video/WhatsApp Video 2025-07-25 at 12.12.01_cf1be1d8.mp4",
    poster: "/rkc-newdata/images/poster-factory-dispatch.jpg",
  },
];

export default function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") === "samples" ? "samples" : "images";
  const [activeTab, setActiveTab] = useState(initialTab);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const activeImageList = activeTab === "samples" ? SAMPLE_WORKS : GALLERY_IMAGES;

  useEffect(() => {
    const paramTab = searchParams.get("tab");
    if (paramTab === "samples" || paramTab === "images" || paramTab === "video") {
      setActiveTab(paramTab);
    }
  }, [searchParams]);

  useSEO({
    title: "CNC Machine Photo, Sample Work & Video Gallery | RK Corporation",
    description:
      "Inspect high-resolution photographs, finished 3D carved marble & wood sample works, and live cutting videos of Stone, Wood, and Metal CNC Routers from RK Corporation.",
  });

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % activeImageList.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex(
          (prev) => (prev - 1 + activeImageList.length) % activeImageList.length
        );
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, activeImageList.length]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setLightboxIndex(null);
    setSearchParams({ tab: tabId }, { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Band */}
      <section className="relative bg-[#0B1B3E] text-white border-b-2 border-[#1D4ED8] overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_SMOOTH }}
            className="max-w-2xl"
          >
            <p className="text-xs font-bold text-amber-400 tracking-wide mb-2">
              Visual Showcase · Greater Noida Plant
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              CNC Machine Gallery
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Inspect build quality, heavy steel gantries, multi-head configurations, and live cutting demonstrations straight from our production bay.
            </p>
          </motion.div>

          {/* Segmented Media Switch */}
          <div
            role="tablist"
            aria-label="Gallery Media Type"
            className="inline-flex items-center gap-1 p-1.5 bg-navy-900 border border-slate-800 rounded-xl self-start md:self-auto max-w-full overflow-x-auto scrollbar-hide"
          >
            {[
              { id: "images", label: `Machines (${GALLERY_IMAGES.length})` },
              { id: "samples", label: `Sample Work (${SAMPLE_WORKS.length})` },
              { id: "video", label: `Live Demos (${GALLERY_VIDEOS.length})` },
            ].map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleTabChange(tab.id)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    selected ? "text-navy-950" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="galleryMediaTab"
                      transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                      className="absolute inset-0 bg-white rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Media Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <AnimatePresence mode="wait">
          {activeTab === "images" ? (
            <motion.div
              key="images"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_SMOOTH }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {GALLERY_IMAGES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group text-left bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-brand-cobalt/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cobalt"
                >
                  <div
                    className={`relative h-56 overflow-hidden ${
                      item.fit === "contain" ? "bg-white p-2" : "bg-slate-100"
                    }`}
                  >
                    <SafeImage
                      src={item.img}
                      alt={item.title}
                      className={`w-full h-full transition-transform duration-500 ease-smooth group-hover:scale-105 ${
                        item.fit === "contain" ? "object-contain" : "object-cover"
                      }`}
                    />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-navy-950/65 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] font-medium text-brand-cobalt">
                      {item.category}
                    </p>
                    <h2 className="font-display text-sm font-semibold text-navy-900 mt-0.5 line-clamp-2">
                      {item.title}
                    </h2>
                  </div>
                </button>
              ))}
            </motion.div>
          ) : activeTab === "samples" ? (
            <motion.div
              key="samples"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_SMOOTH }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {SAMPLE_WORKS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group text-left bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-[#1D4ED8] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  <div className="relative h-64 bg-slate-100 overflow-hidden">
                    <SafeImage
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
                    />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#0B1528]/80 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] font-semibold text-[#1D4ED8]">
                      {item.category} · {item.material}
                    </p>
                    <h2 className="font-display text-base font-bold text-[#0B1528] mt-1 line-clamp-1">
                      {item.title}
                    </h2>
                    <p className="text-xs text-slate-600 mt-1">
                      Machine: {item.machine}
                    </p>
                  </div>
                </button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="videos"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_SMOOTH }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {GALLERY_VIDEOS.map((video) => (
                <div
                  key={video.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
                >
                  <div className="aspect-video bg-navy-950">
                    <video
                      src={toSafeMediaUrl(video.src)}
                      poster={video.poster}
                      title={video.title}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain bg-[#071020]"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <h2 className="font-display text-base sm:text-lg font-semibold text-navy-900">
                      {video.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {video.caption}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Interactive Lightbox Modal (Portaled Above Navbar) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {lightboxIndex !== null && (
              <div
                className="fixed inset-0 z-[9999] flex items-center justify-center p-2.5 sm:p-8"
                role="dialog"
                aria-modal="true"
                aria-label="Image lightbox preview"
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
              className="relative z-10 w-full max-w-4xl bg-navy-900 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 sm:py-4 border-b border-slate-800 text-white">
                <div className="min-w-0">
                  <p className="text-xs text-sky-400">
                    {activeImageList[lightboxIndex]?.category} ·{" "}
                    <span className="font-mono tabular-nums">
                      {lightboxIndex + 1} / {activeImageList.length}
                    </span>
                  </p>
                  <h3 className="font-display text-sm sm:text-lg font-semibold truncate">
                    {activeImageList[lightboxIndex]?.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative bg-navy-950 flex items-center justify-center max-h-[72vh] min-h-[240px] sm:min-h-[300px] p-2 sm:p-4">
                <SafeImage
                  src={activeImageList[lightboxIndex]?.img}
                  alt={activeImageList[lightboxIndex]?.title || "Gallery image"}
                  className="max-h-[68vh] w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (prev) =>
                        (prev - 1 + activeImageList.length) %
                        activeImageList.length
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-navy-900/85 border border-white/15 text-white hover:bg-white hover:text-navy-950 transition-colors flex items-center justify-center"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (prev) => (prev + 1) % activeImageList.length
                    )
                  }
                  aria-label="Next image"
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-navy-900/85 border border-white/15 text-white hover:bg-white hover:text-navy-950 transition-colors flex items-center justify-center"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
