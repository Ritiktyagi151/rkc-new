import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "../../components/MotionPrimitives";
import { useQuoteModal } from "../../components/QuoteModal";

export default function PromiseSection() {
  const { openQuote } = useQuoteModal();

  return (
    <section className="relative bg-[#1D4ED8] text-white py-16 lg:py-20 overflow-hidden">
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <p className="text-xs font-bold text-amber-300 tracking-wide mb-3">
            Our Manufacturing Commitment
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
            Built for marble, granite, wood &amp; architectural precision
          </h2>
          <p className="mt-5 text-sm sm:text-base lg:text-lg text-blue-50 leading-relaxed max-w-3xl mx-auto">
            RK Corporation delivers tailored CNC stone engraving, carving, and cutting systems alongside woodworking and metal CNC routers. Every machine is built for lasting rigidity, lower production cycle times, and reliable after-sales engineering support across India and overseas markets.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/productmain"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-amber-400 text-navy-950 text-sm font-bold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 shadow-lg shadow-navy-950/20"
            >
              <span>Browse Full Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => openQuote()}
              className="inline-flex items-center px-6 py-3.5 rounded-lg border border-white/40 bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
            >
              Talk to an Engineer
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
