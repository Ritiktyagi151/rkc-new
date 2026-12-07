import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import { Reveal, SafeImage } from "../../components/MotionPrimitives";

const TOP_PRODUCTS = [
  {
    title: "Stone CNC Router",
    category: "Stone Series",
    img: "/assets/image/bg themes/Stone-CNC-Router.png",
    link: "/product/Stone-CNC-Router-2",
  },
  {
    title: "Stone CNC Model 2536 Single Head",
    category: "Stone Series",
    img: "/assets/image/product category/Stone-cnc-router_model-no-2536-single-head.png",
    link: "/product/Stone-cnc-router-model-2536-single-head",
  },
  {
    title: "Glass Engraving CNC Machine",
    category: "Glass & Specialty",
    img: "/assets/image/bg themes/Glass-Engraving-CNC-Machine.png",
    link: "/product/Glass-Engraving-CNC-Machine",
  },
  {
    title: "Stone CNC Router Machine",
    category: "Stone Series",
    img: "/assets/image/bg themes/Stone-Engraving-Machine.png",
    link: "/product/Stone-CNC-Router-Machine",
  },
  {
    title: "Metal Cutting CNC Router",
    category: "Metal Fabrication",
    img: "/assets/image/bg themes/Metal-Cutting-CNC-Router.png",
    link: "/product/Metal-Cutting-CNC-Router",
  },
  {
    title: "Stone CNC Router 4-Head",
    category: "Multi-Spindle",
    img: "/assets/image/product category/Stone-cnc-router-machine4-head.png",
    link: "/product/Stone-cnc-router-machine-4head",
  },
  {
    title: "Door Cutting CNC Router",
    category: "Door Systems",
    img: "/assets/image/bg themes/Door-Cutting-CNC-Router.png",
    link: "/product/Door-Cutting-CNC-Router",
  },
  {
    title: "Furniture CNC Router",
    category: "Woodworking",
    img: "/assets/image/bg themes/Furniture-CNC-Router.png",
    link: "/product/Furniture-CNC-Router",
  },
  {
    title: "Stone CNC Router Model 2036",
    category: "Stone Series",
    img: "/assets/image/product category/Stone-cnc-router-machine-model-2036.png",
    link: "/product/Stone-cnc-router-machine-model-2036",
  },
  {
    title: "Stone Profile Cutting Machine",
    category: "Stone Profiling",
    img: "/assets/image/product category/Stone-profile-cutting-machine.png",
    link: "/product/Stone-Profile-Cutting-Machine",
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
