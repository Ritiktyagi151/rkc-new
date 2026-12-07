import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import factoryTeamImg from "../../assets/images/about_precision_engineering_1796617902270.jpg";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  EASE_SMOOTH,
  toSafeMediaUrl,
} from "../../components/MotionPrimitives";
import { useQuoteModal } from "../../components/QuoteModal";
import DirectorMessage from "../../components/DirectorMessage";
import { useSEO } from "../../hooks/useSEO";

const PILLARS = [
  {
    number: "01.",
    title: "Our Vision",
    description:
      "To engineer dependable, cost-effective CNC machinery that consistently exceeds industrial tolerances through disciplined craftsmanship, sustainable manufacturing, and lasting client partnerships.",
  },
  {
    number: "02.",
    title: "Our Mission",
    description:
      "To design and deliver energy-efficient CNC routers for stone engraving, furniture, signage, door manufacturing, and metalworking—backed by rapid commissioning and nationwide after-sales support.",
  },
  {
    number: "03.",
    title: "Core Values",
    description:
      "Integrity, engineering rigor, transparency, customer accountability, continuous training, and long-term reliability in every gantry frame and spindle we ship.",
  },
];

const STATS = [
  { value: "2002", label: "Founded in India" },
  { value: "50+", label: "Skilled staff members" },
  { value: "15+", label: "Dedicated CNC engineers" },
  { value: "15+ States", label: "Domestic & export network" },
];

const TEAM_MEMBERS = [
  {
    id: "zsm-jaipur-rajasthan",
    role: "ZSM – Jaipur, Rajasthan",
    department: "Zonal Sales · Rajasthan",
    description:
      "Leads CNC router consultations, stone & temple carving machinery sales, and client partnerships across Jaipur and Rajasthan.",
    image:
      "/assets/aistudio/WhatsApp_Image_2026-12-07_at_11.55.28_AM_4bc2a66d.jpeg",
    accentBar: "bg-[#1D4ED8]",
  },
  {
    id: "delhi-ncr",
    role: "Delhi NCR",
    department: "Regional Sales & Operations",
    description:
      "Manages client consultations, Greater Noida plant visits, machine configurations, and regional coordination across Delhi NCR.",
    image:
      "/assets/aistudio/WhatsApp_Image_2026-12-07_at_11.55.28_AM__1__716afd04.jpeg",
    accentBar: "bg-[#F59E0B]",
  },
  {
    id: "technical-engineer",
    role: "Technical Engineer",
    department: "Installation & Technical Support",
    description:
      "Specializes in CNC machine commissioning, DSP controller setup, spindle calibration, operator training, and after-sales technical service.",
    image:
      "/assets/aistudio/WhatsApp_Image_2026-12-07_at_11.55.29_AM_905266dc.jpeg",
    accentBar: "bg-[#DC2626]",
  },
];

export default function AboutUs() {
  const { openQuote } = useQuoteModal();

  useSEO({
    title: "About RK Corporation – CNC Router Manufacturer Since 2002",
    description:
      "Learn about RK Corporation's Greater Noida manufacturing facility, 50+ engineering staff, quality assurance policies, and CNC machinery heritage since 2002.",
  });

  return (
    <div className="bg-slate-50">
      {/* Solid Architectural Page Header */}
      <section className="relative bg-[#0B1B3E] text-white border-b-2 border-[#1D4ED8] overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_SMOOTH }}
            className="max-w-3xl"
          >
            <p className="text-xs font-bold text-amber-400 tracking-wide mb-3">
              About RK Corporation · Greater Noida, Uttar Pradesh
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              Two decades of precision CNC engineering for Indian industry
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Established in 2002, RK Corporation manufactures and supplies industrial Stone CNC Routers, Wood CNC Routers, 3D Engraving Systems, Door ATC Routers, and Metal CNC equipment across India and global export markets.
            </p>
          </motion.div>

          <div className="mt-10 pt-8 border-t border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-400 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Overview + Live Shop-Floor Video */}
      <section className="bg-white border-b border-slate-200 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <Reveal className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium text-brand-cobalt tracking-wide mb-2">
              Our Heritage
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              Manufactured in Greater Noida for nonstop factory workflows
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              With over twenty years of specialized CNC engineering, we have built a comprehensive product line spanning Stone CNC Routers, Multi-Head Carving Systems, Wood CNC Routers, 3D Engraving Machines, and bespoke Door CNC solutions tailored to workshop production volumes.
            </p>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Our technical credibility, customer-first approach, and strict pre-dispatch inspection procedures have earned long-term trust with stone fabricators, temple architects, furniture producers, and metalworking plants across India.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <Link
                to="/productmain"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-medium hover:bg-brand-cobalt transition-colors"
              >
                <span>Explore Machinery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => openQuote()}
                className="px-5 py-2.5 rounded-lg border border-slate-300 text-navy-900 text-sm font-medium hover:border-navy-900 transition-colors text-center"
              >
                Request Factory Tour
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 flex flex-col">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#071020] flex flex-col flex-1 shadow-sm">
              <div className="aspect-video lg:aspect-auto lg:flex-1 min-h-[220px] sm:min-h-[280px] bg-[#071020]">
                <video
                  src={toSafeMediaUrl(
                    "/rkc-newdata/WhatsApp Video 2026-12-02 at 7.53.23 PM.mp4"
                  )}
                  poster="/rkc-newdata/images/poster-rotary-1.jpg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-[#0B1528] border-t border-white/10 p-4 sm:p-5">
                <p className="font-mono text-xs text-sky-300">
                  Plant 1 · Sector-Ecotech-1 Extension
                </p>
                <p className="text-sm font-medium text-white mt-0.5">
                  Live 4-Axis Rotary Stone Pillar Carving verification
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Director's Message */}
      <DirectorMessage variant="tinted" />

      {/* Our Leadership & Engineering Team */}
      <section className="bg-white border-b border-slate-200 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-bold text-[#1D4ED8] tracking-wide mb-2">
                Our Core Team · RK Corporation
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B1528]">
                Meet the People Behind Every Machine
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md">
              Experienced industrial leaders driving precision manufacturing, quality assurance, and dedicated pan-India customer service.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
            {TEAM_MEMBERS.map((member) => (
              <StaggerItem key={member.id}>
                <article className="group h-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#1D4ED8] transition-all duration-200 hover:-translate-y-1 flex flex-col">
                  <div className={`h-1.5 w-full ${member.accentBar}`} />
                  <div className="aspect-[4/5] w-full bg-slate-50 overflow-hidden border-b border-slate-200">
                    <img
                      src={member.image}
                      alt={`${member.role} – RK Corporation`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-smooth group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#1D4ED8] uppercase tracking-wider">
                        {member.department}
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#0B1528] mt-1">
                        {member.role}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {member.description}
                      </p>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Vision, Mission, Core Values */}
      <section className="bg-slate-50 border-b border-slate-200 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((item) => (
              <StaggerItem key={item.number}>
                <div className="h-full bg-white rounded-2xl border border-slate-200 p-7">
                  <span className="font-mono text-xs font-medium text-brand-cobalt">
                    {item.number}
                  </span>
                  <h3 className="font-display text-xl font-bold text-navy-900 mt-2">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Customer Policy & Quality Calibration */}
      <section className="bg-white border-b border-slate-200 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">
          {/* Customer Policy Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <Reveal className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 h-full min-h-[320px] bg-slate-100">
                <img
                  src="/rkc-newdata/images/factory-photo-front-1.jpg"
                  alt="RK Corporation Greater Noida CNC manufacturing plant front view"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium text-brand-cobalt tracking-wide mb-2">
                Service &amp; Commissioning
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
                Customer Policy
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                We believe in transparent engineering specifications, ethical business practices, and long-term machine reliability. Every CNC machine leaving our floor is inspected for structural alignment, electrical safety, and spindle stability.
              </p>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                To keep your production uninterrupted, we provide end-to-end after-sales support including installation training, on-site assistance, detailed operator manuals, timely spare parts dispatch, preventive maintenance, software guidance, and 1-year warranty coverage.
              </p>
            </Reveal>
          </div>

          {/* People Policy Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <Reveal className="lg:col-span-6 order-2 lg:order-1 flex flex-col justify-center">
              <p className="text-xs font-medium text-brand-cobalt tracking-wide mb-2">
                Engineering Culture
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
                People Development &amp; Growth
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                Our engineering team is the foundation of our quality. With over 50 production staff members and 15 specialized mechanical and CNC controls engineers, we invest continuously in hands-on calibration training and modern automation workflows.
              </p>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                We maintain a safe, collaborative workshop environment that encourages technical curiosity, precision workmanship, and long-term career advancement in Indian industrial manufacturing.
              </p>
              <div className="mt-6">
                <Link
                  to="/career"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cobalt hover:text-navy-900 transition-colors"
                >
                  <span>Explore open engineering roles</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 order-1 lg:order-2">
              <div className="rounded-2xl overflow-hidden border border-slate-200 h-full min-h-[280px]">
                <img
                  src={factoryTeamImg}
                  alt="RK Corporation engineers inspecting CNC gantry assembly"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
