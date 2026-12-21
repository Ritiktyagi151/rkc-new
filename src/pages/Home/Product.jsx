import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  SafeImage,
  toSafeMediaUrl,
} from "../../components/MotionPrimitives";

const FACTORY_VIDEOS = [
  {
    id: "rotary-pillar-carving-1",
    label: "Live Floor Demo 01 · Rotary CNC",
    title: "4-Axis Rotary Stone Pillar Carving in Live Action",
    caption:
      "High-torque water-cooled spindle sculpting a fluted lotus temple pillar base in solid sandstone with continuous coolant flow.",
    src: "/rkc-newdata/WhatsApp Video 2026-12-02 at 7.53.23 PM.mp4",
    poster: "/rkc-newdata/images/poster-rotary-1.jpg",
  },
  {
    id: "rotary-pillar-finishing-2",
    label: "Live Floor Demo 02 · Rotary Detailing",
    title: "Precision 3D Sandstone Temple Pillar Detailing",
    caption:
      "Fine CNC finishing passes carving floral temple motifs and lotus capitals with zero gantry chatter at our Greater Noida testing bay.",
    src: "/rkc-newdata/WhatsApp Video 2026-12-04 at 1.48.27 PM.mp4",
    poster: "/rkc-newdata/images/poster-rotary-2.jpg",
  },
  {
    id: "stone-flat-cut-3",
    label: "Live Floor Demo 03 · Flat-Bed Stone CNC",
    title: "High-Torque Flat-Bed Stone Carving in Real Time",
    caption:
      "Water-cooled multi-axis stone CNC router executing intricate granite and marble relief carving with heavy steel bed stability.",
    src: "/assets/video/stone-machine1.mp4",
    poster: "/rkc-newdata/images/poster-stone-flat.jpg",
  },
  {
    id: "factory-dispatch-4",
    label: "Live Floor Demo 04 · Plant Calibration",
    title: "Gantry Motion Test & Pre-Dispatch Calibration",
    caption:
      "Full axis travel verification and heavy steel frame load inspection at our Greater Noida Ecotech-1 plant before shipment.",
    src: "/assets/video/WhatsApp Video 2025-07-25 at 12.12.01_cf1be1d8.mp4",
    poster: "/rkc-newdata/images/poster-factory-dispatch.jpg",
  },
];

const SPECIALIZED_MACHINES = [
  {
    title: "Stone CNC Router 4-Head (RK-3015)",
    category: "Multi-Spindle Stone",
    img: "/rkc-newdata/images/rk-stone-4-head-1.jpg",
    link: "/product/Stone-cnc-router-machine-4head",
  },
  {
    title: "Super Model RK-3025 3-Head Stone CNC",
    category: "Heavy Duty Stone",
    img: "/rkc-newdata/images/stone-3025-3-head-1.jpg",
    link: "/product/Heavy-Duty-Stone-CNC-Router",
  },
  {
    title: "Stone CNC RK-1325 Single Head",
    category: "Compact Stone CNC",
    img: "/rkc-newdata/images/stone-cnc-1325-single-head-1.jpg",
    link: "/product/Stone-cnc-router-model-2536-single-head",
  },
  {
    title: "No-Table 1000mm High-Gantry CNC",
    category: "1000mm Z-Clearance",
    img: "/rkc-newdata/images/No-Table Type 1000mm High-Gantry Stone CNC Router.jpeg",
    link: "/product/No-Table-1000mm-Stone-CNC-Router",
  },
  {
    title: "Stone Pillar Carving Machine",
    category: "Spindle + Saw Blade",
    img: "/rkc-newdata/images/stone-pillar-carving-machine-1.jpg",
    link: "/product/Stone-Pillar-Carving-Machine-Model-3036",
  },
  {
    title: "Dual-Bed Rotary Pillar & Slab CNC",
    category: "4th Axis + Flat Bed",
    img: "/rkc-newdata/images/stone-pillar-machine-1.jpg",
    link: "/product/CNC-Router-With-Rotary",
  },
  {
    title: "Wood Engraving RK-1325 Configs",
    category: "Vacuum & Side Rotary",
    img: "/rkc-newdata/images/catalog-wood-engraving-1325-1.jpg",
    link: "/product/Wood-Engraving-CNC-Router-Machine",
  },
  {
    title: "RK-2536 Stone Profile Cutter",
    category: "Double-Head Profile",
    img: "/rkc-newdata/images/rk-stone-profile-cutter-1.jpg",
    link: "/product/Stone-Profile-Cutting-Machine",
  },
  {
    title: "Wood Auto Tool Changer Multi",
    category: "Auto Tool Changer",
    img: "/assets/image/product category/Wood-AUTO-TOOLS-CHANGER-cnc-router-machine-multi.png",
    link: "/product/Wood-Auto-Tools-Changer-CNC-Router-Machine-Multi",
  },
  {
    title: "Door ATC CNC Router",
    category: "Door Systems",
    img: "/assets/image/bg themes/Door-ATC-CNC-Routers.png",
    link: "/product/Door-ATC-CNC-Routers",
  },
  {
    title: "Metal Engraving CNC Model 6090",
    category: "Metal Fabrication",
    img: "/assets/image/product category/Metal-engraving-cnc-machine-model-6090.png",
    link: "/product/Metal-Engraving-CNC-Model-6090",
  },
  {
    title: "Vacuum Bed Dust Collector CNC",
    category: "Clean Extraction",
    img: "/assets/image/bg themes/Woodworking-CNC-Router-With-Dust-Collector-Vacuum-System-removebg-preview.png",
    link: "/product/Woodworking-CNC-Router-With-Dust-Collector-and-Vacuum-System",
  },
];

function VideoShowcaseCard({ video }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
      setPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !muted;
    setMuted(!muted);
  };

  return (
    <div className="rounded-2xl overflow-hidden bg-[#0B1528] border border-blue-400/25 shadow-xl shadow-blue-950/15 flex flex-col h-full">
      {/* Unobstructed 16:9 Video Viewport */}
      <div className="relative aspect-video bg-[#071020] overflow-hidden">
        <video
          ref={videoRef}
          loop
          autoPlay
          muted
          playsInline
          preload="metadata"
          poster={video.poster}
          src={toSafeMediaUrl(video.src)}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? `Pause ${video.title}` : `Play ${video.title}`}
            className="w-9 h-9 rounded-lg bg-[#0B1528]/85 border border-white/20 text-white hover:bg-[#1D4ED8] transition-colors flex items-center justify-center"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? `Unmute ${video.title}` : `Mute ${video.title}`}
            className="w-9 h-9 rounded-lg bg-[#0B1528]/85 border border-white/20 text-white hover:bg-[#1D4ED8] transition-colors flex items-center justify-center"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Caption cleanly positioned below video for all screen sizes */}
      <div className="p-4 sm:p-5 bg-[#0B1528] border-t border-white/10 flex-1 flex flex-col justify-center">
        <p className="font-mono text-[11px] sm:text-xs text-amber-400 font-medium mb-1">
          {video.label}
        </p>
        <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
          {video.title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed line-clamp-2">
          {video.caption}
        </p>
      </div>
    </div>
  );
}

export default function Product() {
  return (
    <section
      id="factory-videos"
      className="bg-[#F8FAFC] py-14 sm:py-16 lg:py-20 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* All 4 Live Factory Videos Section */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-bold text-[#DC2626] tracking-wide mb-2">
              Live Production Floor · Greater Noida Plant
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900">
              Watch Our CNC Machines in Live Action
            </h2>
          </div>
          <Link
            to="/gallery?tab=video"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#DC2626] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open full video &amp; photo gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 mb-14">
          {FACTORY_VIDEOS.map((video, idx) => (
            <Reveal key={video.id} delay={idx * 0.06} className="h-full">
              <VideoShowcaseCard video={video} />
            </Reveal>
          ))}
        </div>

        {/* 12-Machine Specialized Lineup Grid (Zero empty cells on 1/2/3/4 col screens) */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold text-[#1D4ED8] tracking-wide mb-1.5">
              Workshop-Ready Models
            </p>
            <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-navy-900">
              Specialized CNC Machinery Lineup
            </h3>
          </div>
          <Link
            to="/productmain"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#DC2626] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Compare all specifications</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {SPECIALIZED_MACHINES.map((machine) => (
            <StaggerItem key={machine.link}>
              <Link
                to={machine.link}
                className="group bg-white rounded-2xl border border-blue-100 p-4 h-full flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#1D4ED8]/50 hover:shadow-lg hover:shadow-blue-900/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <div>
                  <p className="text-[11px] font-semibold text-[#1D4ED8]">
                    {machine.category}
                  </p>
                  <h4 className="font-display text-base font-bold text-navy-900 mt-0.5 leading-snug group-hover:text-[#1D4ED8] transition-colors line-clamp-2">
                    {machine.title}
                  </h4>
                </div>

                <div className="my-3.5 h-40 flex items-center justify-center bg-[#EFF6FF] rounded-xl p-3 overflow-hidden">
                  <SafeImage
                    src={machine.img}
                    alt={machine.title}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 ease-smooth group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-[#DC2626] group-hover:text-[#1D4ED8] transition-colors">
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
