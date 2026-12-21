import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SafeImage } from "../../components/MotionPrimitives";

const FEATURED_SYSTEMS = [
  {
    title: "Stone CNC Router RK-2036 Double Head",
    category: "Heavy-Duty Stone Carving",
    description:
      "Dual-spindle high-rigidity stone router engineered for deep temple relief, granite engraving, and architectural marble slabs.",
    image: "/rkc-newdata/images/rk-stone-2036-double-head-1.jpg",
    link: "/product/Stone-cnc-router-machine-model-2036",
    span: "sm:col-span-2 lg:col-span-6 lg:row-span-2",
    mediaHeight: "aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:flex-1 lg:min-h-[340px]",
  },
  {
    title: "Dual-Bed Stone Pillar & Saw CNC",
    category: "Rotary Pillar + Flat Bed",
    description:
      "Combined heavy-duty rotary pillar lathe and flat stainless T-slot bed with spindle & diamond saw blade.",
    image: "/rkc-newdata/images/stone-pillar-machine-1.jpg",
    link: "/product/CNC-Router-With-Rotary",
    span: "lg:col-span-3",
    mediaHeight: "aspect-[16/10] lg:h-44",
  },
  {
    title: "No-Table 1000mm High-Gantry CNC",
    category: "Oversized Stone Blocks",
    description:
      "Open-floor portal gantry with 1000mm Z-clearance built for massive sandstone and marble blocks.",
    image: "/rkc-newdata/images/No-Table Type 1000mm High-Gantry Stone CNC Router.jpeg",
    link: "/product/No-Table-1000mm-Stone-CNC-Router",
    span: "lg:col-span-3",
    mediaHeight: "aspect-[16/10] lg:h-44",
  },
  {
    title: "RK-2536 Stone Profile Cutter",
    category: "Double-Head Profiling",
    description:
      "Precision double-spindle stone profiling router with dedicated control cabinet for architectural moldings.",
    image: "/rkc-newdata/images/rk-stone-profile-cutter-1.jpg",
    link: "/product/Stone-Profile-Cutting-Machine",
    span: "lg:col-span-3",
    mediaHeight: "aspect-[16/10] lg:h-44",
  },
  {
    title: "Wood CNC Router RK-1325",
    category: "Automated Woodworking",
    description:
      "High-speed 1300×2500mm woodworking CNC router built for uninterrupted door, panel, and furniture production.",
    image: "/rkc-newdata/images/rk-1325-wood-cnc-1.jpg",
    link: "/product/Wood-CNC-Router-Model-No-1325",
    span: "lg:col-span-3",
    mediaHeight: "aspect-[16/10] lg:h-44",
  },
];

export default function Banner() {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-bold text-[#1D4ED8] tracking-wide mb-2">
              Flagship Industrial Systems
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900">
              Engineered for specialized workshop demands
            </h2>
          </div>
          <Link
            to="/productmain"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View all 50+ machines</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </Reveal>

        {/* 5-Card Responsive Asymmetric Bento Grid (Zero orphan cells on tablet/desktop & zero caption overlap on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {FEATURED_SYSTEMS.map((item, idx) => (
            <Reveal
              key={item.link}
              delay={idx * 0.05}
              className={item.span}
            >
              <Link
                to={item.link}
                className="group flex flex-col h-full w-full rounded-2xl overflow-hidden border border-slate-200 bg-[#0B1528] shadow-sm hover:shadow-xl hover:shadow-blue-950/15 transition-all duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <div className={`w-full overflow-hidden bg-[#071020] ${item.mediaHeight}`}>
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
                  />
                </div>
                <div className="p-4 sm:p-5 bg-[#0B1528] border-t border-white/10 flex items-end justify-between gap-3 flex-1 lg:flex-none">
                  <div className="min-w-0">
                    <p className="text-[11px] sm:text-xs font-semibold text-amber-300 mb-1">
                      {item.category}
                    </p>
                    <h3
                      className={`font-display font-bold text-white leading-snug ${
                        idx === 0 ? "text-xl sm:text-2xl lg:text-3xl" : "text-base sm:text-lg"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1.5 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-amber-400 text-navy-950 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
