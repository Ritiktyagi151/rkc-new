import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal, SafeImage, EASE_SMOOTH } from "../../components/MotionPrimitives";

const CATEGORY_PRODUCTS = {
  "Stone CNC Router": [
    {
      name: "Stone CNC Router 4-Head",
      spec: "Multi-Head · Heavy Bed",
      img: "/assets/image/product category/Stone-cnc-router-machine4-head.png",
      link: "/product/Stone-cnc-router-machine-4head",
    },
    {
      name: "Stone CNC Router Model 2036",
      spec: "AC Motor · Computerized",
      img: "/assets/image/product category/Stone-cnc-router-machine-model-2036.png",
      link: "/product/Stone-cnc-router-machine-model-2036",
    },
    {
      name: "Stone CNC Model 2536 Single Head",
      spec: "Single Spindle · High Rigidity",
      img: "/assets/image/product category/Stone-cnc-router_model-no-2536-single-head.png",
      link: "/product/Stone-cnc-router-model-2536-single-head",
    },
    {
      name: "Stone Profile Cutting Machine",
      spec: "Edge Profiling · Automated",
      img: "/assets/image/product category/Stone-profile-cutting-machine.png",
      link: "/product/Stone-Profile-Cutting-Machine",
    },
    {
      name: "Stone Pillar Carving Model 3036",
      spec: "Cylindrical Stone · 4th Axis",
      img: "/assets/image/product category/Stone-piller-carving-machine-model3036.png",
      link: "/product/Stone-Pillar-Carving-Machine-Model-3036",
    },
  ],
  "Wood Engraving CNC": [
    {
      name: "Wood Auto Tool Changer Multi",
      spec: "ATC Carousel · Batch Output",
      img: "/assets/image/product category/Wood-AUTO-TOOLS-CHANGER-cnc-router-machine-multi.png",
      link: "/product/Wood-Auto-Tools-Changer-CNC-Router-Machine-Multi",
    },
    {
      name: "Wood CNC Router Model 1325",
      spec: "1300×2500mm · Vacuum Ready",
      img: "/assets/image/product category/Wood-cnc-route-model-no-1325.png",
      link: "/product/Wood-CNC-Router-Model-No-1325",
    },
    {
      name: "Wood CNC Multi-Head Router",
      spec: "Multi-Spindle · Furniture",
      img: "/assets/image/product category/Wood-cnc-router-machine-multi-head.png",
      link: "/product/Multi-Head-CNC-Router",
    },
    {
      name: "Wood Engraving CNC Router",
      spec: "High-Speed Spindle · MDF & Teak",
      img: "/assets/image/bg themes/Wood-Engraving-CNC-Router-Machine.png",
      link: "/product/Wood-Engraving-CNC-Router-Machine",
    },
    {
      name: "CNC Rotary Machine",
      spec: "4th Axis · Cylindrical Wood",
      img: "/assets/image/product category/CNC-Rotary-Machine1.jpg",
      link: "/product/CNC-Rotary-Machine",
    },
  ],
  "Door & Furniture CNC": [
    {
      name: "Door ATC CNC Routers",
      spec: "Automatic Tool Changer · Doors",
      img: "/assets/image/bg themes/Door-ATC-CNC-Routers.png",
      link: "/product/Door-ATC-CNC-Routers",
    },
    {
      name: "Door Cutting CNC Router",
      spec: "Precision Carving · Solid Wood",
      img: "/assets/image/bg themes/Door-Cutting-CNC-Router.png",
      link: "/product/Door-Cutting-CNC-Router",
    },
    {
      name: "Furniture CNC Router",
      spec: "Cabinetry & Custom Panels",
      img: "/assets/image/bg themes/Furniture-CNC-Router.png",
      link: "/product/Furniture-CNC-Router",
    },
    {
      name: "Wood Pattern CNC Router",
      spec: "3D Pattern & Mould Routing",
      img: "/assets/image/bg themes/Wood-Pattern-CNC-Router.png",
      link: "/product/Wood-Pattern-CNC-Router",
    },
    {
      name: "Vacuum Bed Dust Collector CNC",
      spec: "Clean Workshop Extraction",
      img: "/assets/image/bg themes/Woodworking-CNC-Router-With-Dust-Collector-Vacuum-System-removebg-preview.png",
      link: "/product/Woodworking-CNC-Router-With-Dust-Collector-and-Vacuum-System",
    },
  ],
  "Metal & Laser CNC": [
    {
      name: "Metal Engraving CNC Model 4040",
      spec: "Compact Precision · Cast Frame",
      img: "/assets/image/product category/Metal-engraving-cnc-model-4040.png",
      link: "/product/Metal-Engraving-CNC-Model-4040",
    },
    {
      name: "Metal Engraving CNC Model 6090",
      spec: "600×900mm · Aluminum & Brass",
      img: "/assets/image/product category/Metal-engraving-cnc-machine-model-6090.png",
      link: "/product/Metal-Engraving-CNC-Model-6090",
    },
    {
      name: "Metal Cutting CNC Router",
      spec: "High-Torque Industrial Milling",
      img: "/assets/image/bg themes/Metal-Cutting-CNC-Router.png",
      link: "/product/Metal-Cutting-CNC-Router",
    },
    {
      name: "Metal Laser Machine",
      spec: "Fiber Laser · Sheet Fabrication",
      img: "/assets/image/product category/Metal-Laser-Machine.png",
      link: "/product/Metal-Laser-Machine",
    },
    {
      name: "Granite CNC Router",
      spec: "Heavy Gantry · Hard Surface",
      img: "/assets/image/product category/Granite-CNC-Router.png",
      link: "/product/Granite-CNC-Router",
    },
  ],
};

const CATEGORY_KEYS = Object.keys(CATEGORY_PRODUCTS);

export default function Categories() {
  const [activeCategory, setActiveCategory] = useState(CATEGORY_KEYS[0]);

  return (
    <section className="bg-[#EFF6FF] py-16 lg:py-20 border-b border-blue-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-bold text-[#DC2626] tracking-wide mb-2">
              Machine Series by Material
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900">
              Explore Our CNC Categories
            </h2>
          </div>

          {/* Interactive Segmented Control */}
          <div
            role="tablist"
            aria-label="CNC Machine Categories"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-white border border-blue-200/80 rounded-xl shadow-sm self-start lg:self-auto"
          >
            {CATEGORY_KEYS.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    selected
                      ? "text-white"
                      : "text-slate-600 hover:text-[#1D4ED8]"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="homeCategoryTab"
                      transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                      className="absolute inset-0 bg-[#1D4ED8] rounded-lg shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Animated Machine Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_SMOOTH }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5"
          >
            {CATEGORY_PRODUCTS[activeCategory].map((product) => (
              <Link
                key={product.link}
                to={product.link}
                className="group bg-white rounded-2xl border border-blue-100 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1.5 hover:border-[#1D4ED8]/50 hover:shadow-lg hover:shadow-blue-900/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <div className="bg-[#F8FAFC] border-b border-slate-200 h-48 p-4 flex items-center justify-center overflow-hidden">
                  <SafeImage
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-contain transition-transform duration-300 ease-smooth group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-[11px] text-[#1D4ED8] font-medium mb-1.5">
                      {product.spec}
                    </p>
                    <h3 className="font-display text-sm sm:text-base font-bold text-navy-900 leading-snug group-hover:text-[#1D4ED8] transition-colors">
                      {product.name}
                    </h3>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#DC2626] group-hover:text-[#1D4ED8] transition-colors">
                    <span>Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
