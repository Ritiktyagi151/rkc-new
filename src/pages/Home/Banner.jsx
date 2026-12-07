import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SafeImage } from "../../components/MotionPrimitives";

const FEATURED_SYSTEMS = [
  {
    title: "Stone CNC Router Model 2036",
    category: "Heavy-Duty Stone Carving",
    description:
      "High-rigidity multi-axis stone router engineered for deep temple relief, granite engraving, and architectural marble slabs.",
    image: "/assets/image/Product/Stone-cnc-router-machine-model-2036.jpg",
    link: "/product/Stone-cnc-router-machine-model-2036",
    span: "lg:col-span-6 lg:row-span-2 min-h-[340px] lg:min-h-[480px]",
  },
  {
    title: "3D Stone CNC Machine",
    category: "Sculptural 3D Relief",
    description:
      "Multi-axis 3D relief engraving for monuments, decorative stone panels, and sandstone architecture.",
    image: "/assets/image/Stone-3D-CNC-Machine.jpg",
    link: "/product/3D-Stone-CNC-Router",
    span: "lg:col-span-3 min-h-[230px]",
  },
  {
    title: "CNC Router With Rotary Axis",
    category: "Cylindrical Pillar Turning",
    description:
      "4th-axis rotary attachment for carved marble pillars, balustrades, and bespoke furniture legs.",
    image: "/assets/image/Product/Cnc-router-machine-model-no-1325-with-rotary-axis.jpg",
    link: "/product/CNC-Router-With-Rotary",
    span: "lg:col-span-3 min-h-[230px]",
  },
  {
    title: "Wood Auto Tool Changer Multi",
    category: "Automated Woodworking",
    description:
      "Multi-head automatic tool changing gantry engineered for uninterrupted cabinet and door manufacturing.",
    image: "/assets/image/Product/Wood-cnc-router-machine-multi-head.jpg",
    link: "/product/Wood-Auto-Tools-Changer-CNC-Router-Machine-Multi",
    span: "lg:col-span-3 min-h-[230px]",
  },
  {
    title: "Fiber Metal Laser Machine",
    category: "Sheet Metal Fabrication",
    description:
      "High-speed industrial laser system delivering burr-free precision cuts across steel and aluminum.",
    image: "/assets/image/bg themes/fiber-laser-metal-cutting-machine.jpg",
    link: "/product/Metal-Laser-Machine",
    span: "lg:col-span-3 min-h-[230px]",
  },
];

export default function Banner() {
  return (
    <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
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

        {/* 5-Card Asymmetric Visual Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {FEATURED_SYSTEMS.map((item, idx) => (
            <Reveal
              key={item.link}
              delay={idx * 0.06}
              className={item.span}
            >
              <Link
                to={item.link}
                className="group relative block h-full w-full rounded-2xl overflow-hidden border border-slate-200 bg-navy-900 shadow-sm hover:shadow-xl hover:shadow-blue-950/15 transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-[#0B1528]/90 border-t border-white/10 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-amber-300 mb-1">
                      {item.category}
                    </p>
                    <h3
                      className={`font-display font-bold text-white leading-snug ${
                        idx === 0 ? "text-2xl sm:text-3xl" : "text-lg"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200 mt-1.5 line-clamp-2">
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
