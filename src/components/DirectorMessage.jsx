import React from "react";
import { Link } from "react-router-dom";
import { Quote, ArrowRight } from "lucide-react";
import { Reveal } from "./MotionPrimitives";
import { useQuoteModal } from "./QuoteModal";

const DIRECTOR_IMAGE =
  "/assets/aistudio/WhatsApp_Image_2026-12-04_at_11.46.22_AM_20be617a.jpeg";

const LEADERSHIP_COMMITMENTS = [
  { label: "Est. 2011", detail: "Over a decade of CNC innovation" },
  { label: "100% Tested", detail: "Load-calibrated before dispatch" },
  { label: "Pan-India", detail: "Installation & lifetime spares" },
];

export default function DirectorMessage({
  variant = "light",
  showAboutLink = false,
}) {
  const { openQuote } = useQuoteModal();

  const sectionBg =
    variant === "tinted"
      ? "bg-[#EFF6FF] border-b border-blue-200"
      : "bg-white border-b border-slate-200";

  return (
    <section className={`${sectionBg} py-16 lg:py-22`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Director Portrait Frame */}
          <Reveal className="lg:col-span-5">
            <div className="max-w-md mx-auto lg:max-w-none rounded-2xl overflow-hidden border border-slate-200 bg-[#0B1528] shadow-xl">
              {/* Solid 3-Segment Brand Accent Bar */}
              <div aria-hidden="true" className="h-1.5 w-full flex">
                <span className="flex-1 bg-[#1D4ED8]" />
                <span className="flex-1 bg-[#F59E0B]" />
                <span className="flex-1 bg-[#DC2626]" />
              </div>

              <div className="aspect-square w-full bg-slate-200 overflow-hidden">
                <img
                  src={DIRECTOR_IMAGE}
                  alt="Managing Director of RK Corporation"
                  loading="lazy"
                  className="w-full h-full object-contain object-top"
                />
              </div>

              <div className="bg-[#0B1528] border-t-2 border-[#F59E0B] px-6 py-5 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#FBBF24] uppercase tracking-wider">
                    Managing Director
                  </p>
                  <p className="font-display text-lg font-bold text-white mt-0.5">
                    RK Corporation
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-300 border border-slate-700 bg-[#112240] px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0">
                  Greater Noida
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Director's Message */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#1D4ED8] tracking-wide mb-3">
              <span className="w-6 h-[2px] bg-[#DC2626]" aria-hidden="true" />
              <span>Message From the Director&apos;s Desk</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B1528] leading-tight">
              Engineering reliability and lasting partnership into every CNC machine
            </h2>

            <div className="mt-6 relative pl-6 border-l-4 border-[#1D4ED8]">
              <Quote
                className="w-7 h-7 text-[#1D4ED8]/25 mb-2"
                aria-hidden="true"
              />
              <blockquote className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                <p>
                  &ldquo;When we founded RK Corporation in 2011, our vision was straightforward: to give Indian stone fabricators, woodworkers, and industrial workshops world-class CNC router technology engineered for real factory conditions—without compromise on frame rigidity, precision, or after-sales accountability.&rdquo;
                </p>
                <p>
                  &ldquo;Every machine that rolls out of our Greater Noida manufacturing unit carries our team&apos;s personal commitment. From heavy stress-relieved steel beds and precision spindles to on-site installation and operator training across India, we measure our success by the uptime and growth of our customers&apos; businesses.&rdquo;
                </p>
              </blockquote>
            </div>

            {/* Key Commitments Strip */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {LEADERSHIP_COMMITMENTS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-white border border-slate-200 px-4 py-3.5 shadow-sm"
                >
                  <p className="font-display text-base font-bold text-[#1D4ED8]">
                    {item.label}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Row */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openQuote("Director Desk Consultation")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#DC2626] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Connect With Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {showAboutLink && (
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-lg border border-slate-300 bg-white text-[#0B1528] text-sm font-semibold hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Read Full Company Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
