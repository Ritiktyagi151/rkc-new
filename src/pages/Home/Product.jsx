import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Reveal, StaggerGrid, StaggerItem, SafeImage } from "../../components/MotionPrimitives";

const FACTORY_VIDEOS = [
  {
    id: "stone-cut-1",
    label: "Live Floor Demo 01",
    title: "High-Torque Stone Carving in Real Time",
    caption:
      "Water-cooled multi-axis stone CNC router executing intricate granite and marble relief carving with zero gantry vibration.",
    src: "/assets/video/stone-machine1.mp4",
  },
  {
    id: "factory-dispatch-2",
    label: "Live Floor Demo 02",
    title: "Gantry Motion Test & Pre-Dispatch Calibration",
    caption:
      "Full axis travel verification and heavy steel frame load inspection at our Greater Noida Ecotech-1 plant before shipment.",
    src: "/assets/video/WhatsApp Video 2025-07-25 at 12.12.01_cf1be1d8.mp4",
  },
];

const SPECIALIZED_MACHINES = [
  {
    title: "Furniture CNC Router",
    category: "Woodworking",
    img: "/assets/image/bg themes/Furniture-CNC-Router.png",
    link: "/product/Furniture-CNC-Router",
  },
  {
    title: "Door Cutting CNC Router",
    category: "Door Systems",
    img: "/assets/image/bg themes/Door-Cutting-CNC-Router.png",
    link: "/product/Door-Cutting-CNC-Router",
  },
  {
    title: "Mini CNC Router",
    category: "Compact Bench",
    img: "/assets/image/bg themes/cnc-stone-router-1325.png",
    link: "/product/Mini-CNC-Router",
  },
  {
    title: "Door ATC CNC Router",
    category: "Auto Tool Changer",
    img: "/assets/image/bg themes/Door-ATC-CNC-Routers.png",
    link: "/product/Door-ATC-CNC-Routers",
  },
  {
    title: "3D Stone CNC Router",
    category: "Stone Relief",
    img: "/assets/image/product category/Stone-3D-CNC-Machine.png",
    link: "/product/3D-Stone-CNC-Router",
  },
  {
    title: "CNC Router With Rotary",
    category: "4th Axis Rotary",
    img: "/assets/image/bg themes/CNC-Router-With-Rotary.png",
    link: "/product/CNC-Router-With-Rotary",
  },
  {
    title: "4 Axis CNC Router",
    category: "Multi-Axis",
    img: "/assets/image/bg themes/4-Axis-CNC-Router.png",
    link: "/product/4-Axis-CNC-Router",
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
      videoRef.current.play();
      setPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !muted;
    setMuted(!muted);
  };

  return (
    <div className="relative rounded-2xl overflow-hidden bg-navy-950 border border-blue-400/25 shadow-xl shadow-blue-950/20 group">
      <div className="relative aspect-[16/10] bg-navy-950 overflow-hidden">
        <video
          ref={videoRef}
          loop
          autoPlay
          muted
          playsInline
          src={video.src}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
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

        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-[#0B1528]/90 border-t border-white/10">
          <p className="font-mono text-xs text-amber-400 font-medium mb-1">
            {video.label}
          </p>
          <h3 className="font-display text-lg sm:text-xl font-bold text-white">
            {video.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-200 mt-1.5 leading-relaxed line-clamp-2">
            {video.caption}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Product() {
  return (
    <section
      id="factory-videos"
      className="bg-[#F8FAFC] py-16 lg:py-20 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dual Live Factory Videos Section */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold text-[#DC2626] tracking-wide mb-2">
              Live Production Floor · Greater Noida Plant
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900">
              Watch Our CNC Machines in Live Action
            </h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#DC2626] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open full video &amp; photo gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
          {FACTORY_VIDEOS.map((video, idx) => (
            <Reveal key={video.id} delay={idx * 0.08}>
              <VideoShowcaseCard video={video} />
            </Reveal>
          ))}
        </div>

        {/* 8-Machine Specialized Lineup Grid */}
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

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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

                <div className="my-3.5 h-36 flex items-center justify-center bg-[#EFF6FF] rounded-xl p-3 overflow-hidden">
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
