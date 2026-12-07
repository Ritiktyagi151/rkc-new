import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Reveal, EASE_SMOOTH } from "../../components/MotionPrimitives";
import { useQuoteModal } from "../../components/QuoteModal";

const FAQS = [
  {
    q: "What types of CNC router machines does RK Corporation manufacture?",
    a: "We manufacture heavy-duty Stone CNC Routers (single head, double head, and 4-head), 3D Stone Engraving Machines, Stone Pillar Carving Machines, Wood CNC Routers, Door ATC CNC Routers, Rotary Axis CNC Routers, Metal CNC Engraving Machines, and Fiber Laser Cutting systems.",
  },
  {
    q: "Does RK Corporation provide installation, operator training, and warranty?",
    a: "Yes. Every CNC machine includes a 1-year comprehensive warranty, on-site installation by our Greater Noida engineering team, operator CAD/CAM training, detailed manuals, and nationwide spare parts dispatch.",
  },
  {
    q: "Can I order custom bed sizes or multi-spindle configurations?",
    a: "Yes. Our manufacturing plant at Sector-Ecotech-1 Extension, Greater Noida builds standard and custom working beds (including 4×4, 8×4 feet, 1325, 2036, 2536, and 3036 models) with single, double, or 4-head water-cooled spindles tailored to your stone, wood, or metal production.",
  },
  {
    q: "What is the standard delivery lead time across India and for exports?",
    a: "Standard industrial models ship within 7 working days from Greater Noida after full calibration and load testing. We deliver across 15+ Indian states and export to Europe, the Middle East, Africa, Australia, and the Americas.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const { openQuote } = useQuoteModal();

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-bold text-[#1D4ED8] tracking-wide mb-2">
              Buyer Guide &amp; Support
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900">
              Frequently Asked CNC Machine Questions
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Clear technical answers on machine sizing, stone engraving spindles, Greater Noida factory testing, warranty coverage, and delivery schedules.
            </p>
            <button
              type="button"
              onClick={() => openQuote()}
              className="mt-6 px-5 py-2.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#DC2626] transition-colors"
            >
              Ask an Engineer Directly
            </button>
          </Reveal>

          <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-navy-900">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#1D4ED8] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#DC2626]" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: EASE_SMOOTH }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-8 text-sm sm:text-base text-slate-600 leading-relaxed">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
