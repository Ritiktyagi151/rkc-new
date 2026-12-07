import React from "react";
import factoryTeamImg from "../../assets/images/about_precision_engineering_1796617902270.jpg";
import { Reveal, StaggerGrid, StaggerItem } from "../../components/MotionPrimitives";

const ADVANTAGES = [
  {
    index: "01",
    title: "Certified Engineering Team",
    metric: "15+ Engineers · 50+ Staff",
    accent: "text-amber-400",
    borderHover: "hover:border-amber-400/50",
    description:
      "In-house mechanical and electrical engineers design, assemble, and calibrate every gantry frame and control cabinet at our Greater Noida plant.",
  },
  {
    index: "02",
    title: "Reliable Dispatch & Delivery",
    metric: "7-Day Standard Lead Time",
    accent: "text-sky-400",
    borderHover: "hover:border-sky-400/50",
    description:
      "Streamlined assembly lines supporting up to 20 units per day ensure predictable delivery schedules across India and international export markets.",
  },
  {
    index: "03",
    title: "Industrial-Grade Materials",
    metric: "Heavy SS & Cast Steel",
    accent: "text-rose-400",
    borderHover: "hover:border-rose-400/50",
    description:
      "Stress-relieved steel beds, high-rigidity linear rails, and water-cooled spindles resist stone slurry corrosion and maintain accuracy for years.",
  },
  {
    index: "04",
    title: "Installation & 24/7 Support",
    metric: "1-Year Warranty & Spares",
    accent: "text-amber-400",
    borderHover: "hover:border-amber-400/50",
    description:
      "Dedicated technicians handle on-site commissioning, operator CAD/CAM training, preventive maintenance, and rapid spare parts availability.",
  },
];

export default function Chooseus() {
  return (
    <section className="relative bg-[#0B1528] text-white py-16 lg:py-24 overflow-hidden">

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Factory Photography */}
          <Reveal className="lg:col-span-5 flex flex-col">
            <div className="relative rounded-2xl overflow-hidden border border-blue-400/25 shadow-2xl flex-1 min-h-[320px] lg:min-h-full">
              <img
                src={factoryTeamImg}
                alt="RK Corporation engineers calibrating CNC gantry rails in Greater Noida"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-[#0B1528]/90 border-t border-white/10">
                <p className="font-mono text-xs text-amber-400 tabular-nums">
                  Ecotech-1 Extension · Greater Noida
                </p>
                <p className="font-display text-lg font-bold text-white mt-1">
                  Precision assembly and dial-gauge calibration before every shipment.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Proof & Capabilities Grid */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <Reveal className="mb-8">
              <p className="text-xs font-bold text-amber-400 tracking-wide mb-2">
                Why Choose RK Corporation
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                Engineered for workshops that cannot afford downtime
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                We combine energy-efficient industrial drives with rigid steel fabrication so your operators achieve cleaner cuts, lower maintenance costs, and faster payback.
              </p>
            </Reveal>

            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ADVANTAGES.map((item) => (
                <StaggerItem key={item.index}>
                  <div
                    className={`h-full rounded-2xl bg-white/[0.06] backdrop-blur-sm border border-white/10 p-6 transition-all duration-200 hover:-translate-y-0.5 ${item.borderHover}`}
                  >
                    <div className="flex items-baseline justify-between gap-2 mb-3">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${item.accent}`}
                      >
                        {item.index}
                      </span>
                      <span className="font-mono text-[11px] text-slate-300 tabular-nums">
                        {item.metric}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-200/90 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </div>
    </section>
  );
}
