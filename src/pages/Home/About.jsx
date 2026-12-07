import React from "react";
import { Reveal, StaggerGrid, StaggerItem } from "../../components/MotionPrimitives";

const PILLARS = [
  {
    number: "01.",
    title: "Precision Engineering",
    description:
      "Computerized CNC gantry control and stress-relieved stainless steel frames maintain consistent tolerances across marble, granite, hardwood, and sheet metal.",
    spec: "Heavy-duty rigid chassis · Low-vibration linear guides",
    topBar: "bg-[#1D4ED8]",
    surface: "bg-[#EFF6FF] border-blue-200 hover:border-[#1D4ED8]",
    numColor: "text-[#1D4ED8]",
  },
  {
    number: "02.",
    title: "High Production Efficiency",
    description:
      "High-torque AC motors, water-cooled spindles, and automatic tool changers accelerate batch output while reducing shop-floor power draw.",
    spec: "Continuous 24-hour duty cycle · 220–440V industrial power",
    topBar: "bg-[#F59E0B]",
    surface: "bg-[#FFFBEB] border-amber-200 hover:border-[#F59E0B]",
    numColor: "text-amber-700",
  },
  {
    number: "03.",
    title: "Verified Quality Assurance",
    description:
      "Every machine is calibrated and load-tested at our Greater Noida facility before dispatch, backed by a 1-year warranty and on-site operator training.",
    spec: "1-year factory warranty · Pan-India service engineers",
    topBar: "bg-[#DC2626]",
    surface: "bg-[#FEF2F2] border-red-200 hover:border-[#DC2626]",
    numColor: "text-[#DC2626]",
  },
];

export default function About() {
  return (
    <section className="bg-white border-b border-slate-200 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-bold text-[#1D4ED8] tracking-wide mb-2">
              Engineering Standards
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900">
              Built for accuracy under heavy industrial loads
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Designed in Greater Noida for workshops scaling stone monument carving, architectural woodwork, and metal fabrication.
          </p>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => (
            <StaggerItem key={pillar.number}>
              <div
                className={`h-full rounded-2xl border overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between ${pillar.surface}`}
              >
                <div className={`h-1.5 w-full ${pillar.topBar}`} />
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-navy-900">
                      <span
                        className={`font-mono mr-2 text-base font-semibold ${pillar.numColor}`}
                      >
                        {pillar.number}
                      </span>
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                  <p className="mt-6 pt-4 border-t border-slate-200/80 font-mono text-xs text-slate-600">
                    {pillar.spec}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
