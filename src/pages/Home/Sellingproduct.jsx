import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import { Reveal, SafeImage } from "../../components/MotionPrimitives";

const TOP_PRODUCTS = [
  {
    title: "Stone CNC Router 4-Head (RK-3015)",
    category: "Multi-Spindle Stone",
    img: "/rkc-newdata/images/rk-stone-4-head-1.jpg",
    link: "/product/Stone-cnc-router-machine-4head",
  },
  {
    title: "Stone CNC Router RK-2036 Double Head",
    category: "Double-Head Stone",
    img: "/rkc-newdata/images/rk-stone-2036-double-head-1.jpg",
    link: "/product/Stone-cnc-router-machine-model-2036",
  },
  {
    title: "Super Model RK-3025 3-Head Stone CNC",
    category: "Heavy Duty Stone",
    img: "/rkc-newdata/images/stone-3025-3-head-1.jpg",
    link: "/product/Heavy-Duty-Stone-CNC-Router",
  },
  {
    title: "Stone CNC RK-1325 Single Head",
    category: "Stone Series",
    img: "/rkc-newdata/images/stone-cnc-1325-single-head-1.jpg",
    link: "/product/Stone-cnc-router-model-2536-single-head",
  },
  {
    title: "No-Table 1000mm High-Gantry CNC",
    category: "Heavy Stone Blocks",
    img: "/rkc-newdata/images/No-Table Type 1000mm High-Gantry Stone CNC Router.jpeg",
    link: "/product/No-Table-1000mm-Stone-CNC-Router",
  },
  {
    title: "RK-2536 Stone Profile Cutting Machine",
    category: "Stone Profiling",
    img: "/rkc-newdata/images/rk-stone-profile-cutter-1.jpg",
    link: "/product/Stone-Profile-Cutting-Machine",
  },
  {
    title: "Stone Pillar Carving Machine (Dual Head)",
    category: "Pillar Carving",
    img: "/rkc-newdata/images/stone-pillar-carving-machine-1.jpg",
    link: "/product/Stone-Pillar-Carving-Machine-Model-3036",
  },
  {
    title: "Dual-Bed Rotary Pillar & Slab CNC",
    category: "4th Axis Rotary",
    img: "/rkc-newdata/images/stone-pillar-machine-1.jpg",
    link: "/product/CNC-Router-With-Rotary",
  },
  {
    title: "Wood CNC Router Model RK-1325",
    category: "Woodworking",
    img: "/rkc-newdata/images/rk-1325-wood-cnc-1.jpg",
    link: "/product/Wood-CNC-Router-Model-No-1325",
  },
  {
    title: "Wood Engraving RK-1325 (Vacuum & Rotary)",
    category: "Multi-Config Wood",
    img: "/rkc-newdata/images/catalog-wood-engraving-1325-1.jpg",
    link: "/product/Wood-Engraving-CNC-Router-Machine",
  },
  {
    title: "Wood Auto Tool Changer Multi",
    category: "Woodworking ATC",
    img: "/assets/image/product category/Wood-AUTO-TOOLS-CHANGER-cnc-router-machine-multi.png",
    link: "/product/Wood-Auto-Tools-Changer-CNC-Router-Machine-Multi",
  },
  {
    title: "Door ATC CNC Routers",
    category: "Door Systems",
    img: "/assets/image/bg themes/Door-ATC-CNC-Routers.png",
    link: "/product/Door-ATC-CNC-Routers",
  },
  {
    title: "Metal Cutting CNC Router",
    category: "Metal Fabrication",
    img: "/assets/image/bg themes/Metal-Cutting-CNC-Router.png",
    link: "/product/Metal-Cutting-CNC-Router",
  },
  {
    title: "Glass Engraving CNC Machine",
    category: "Glass & Specialty",
    img: "/assets/image/bg themes/Glass-Engraving-CNC-Machine.png",
    link: "/product/Glass-Engraving-CNC-Machine",
  },
];

export default function Sellingproduct() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="bg-[#EFF6FF] py-16 lg:py-20 border-b border-blue-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold text-[#DC2626] tracking-wide mb-2">
              Most Requested Models
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900">
              Top Selling CNC Machines
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              ref={prevRef}
              type="button"
              aria-label="Previous top selling machines"
              className="w-10 h-10 rounded-lg border border-blue-200 bg-white text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white hover:border-[#1D4ED8] transition-colors flex items-center justify-center shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              ref={nextRef}
              type="button"
              aria-label="Next top selling machines"
              className="w-10 h-10 rounded-lg border border-blue-200 bg-white text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white hover:border-[#1D4ED8] transition-colors flex items-center justify-center shadow-sm"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>

        <Swiper
          modules={[Navigation, Autoplay]}
          loop
          spaceBetween={20}
          slidesPerView={1.2}
          autoplay={{ delay: 3800, disableOnInteraction: true }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 5 },
          }}
          className="rk-swiper"
        >
          {TOP_PRODUCTS.map((product) => (
            <SwiperSlide key={product.link} className="h-auto">
              <Link
                to={product.link}
                className="group bg-white rounded-2xl border border-blue-100 overflow-hidden flex flex-col h-full transition-all duration-200 hover:-translate-y-1 hover:border-[#1D4ED8]/50 hover:shadow-lg hover:shadow-blue-900/10"
              >
                <div className="h-44 bg-[#F8FAFC] border-b border-slate-200 p-4 flex items-center justify-center overflow-hidden">
                  <SafeImage
                    src={product.img}
                    alt={product.title}
                    className="w-full h-full object-contain transition-transform duration-300 ease-smooth group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-semibold text-[#1D4ED8] mb-1">
                      {product.category}
                    </p>
                    <h3 className="font-display text-sm font-bold text-navy-900 leading-snug group-hover:text-[#1D4ED8] transition-colors line-clamp-2">
                      {product.title}
                    </h3>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#DC2626] group-hover:text-[#1D4ED8]">
                    <span>View Machine</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
