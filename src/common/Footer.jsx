import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";
import { useQuoteModal } from "../components/QuoteModal";

const SOCIAL_LINKS = [
  {
    name: "WhatsApp",
    href: "https://wa.me/919872563981?text=Hello%20RK%20Corporation%2C%20I%20would%20like%20details%20about%20your%20CNC%20machines.",
    Icon: FaWhatsapp,
    color: "#25D366",
    hoverBg: "hover:bg-[#16A34A] hover:border-[#16A34A]",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/rkcorporation1234",
    Icon: FaFacebookF,
    color: "#1877F2",
    hoverBg: "hover:bg-[#1877F2] hover:border-[#1877F2]",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/rkcorp_cnc/",
    Icon: FaInstagram,
    color: "#E4405F",
    hoverBg: "hover:bg-[#E1306C] hover:border-[#E1306C]",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/144191291",
    Icon: FaLinkedinIn,
    color: "#0A66C2",
    hoverBg: "hover:bg-[#0A66C2] hover:border-[#0A66C2]",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@rkcorporation2141?si=rsmP4eFkYOgW6B83",
    Icon: FaYoutube,
    color: "#FF0000",
    hoverBg: "hover:bg-[#DC2626] hover:border-[#DC2626]",
  },
];

export default function Footer() {
  const { openQuote } = useQuoteModal();

  const featuredProducts = [
    { name: "Stone CNC Router Model 2036", link: "/product/Stone-cnc-router-machine-model-2036" },
    { name: "8x4 Feet Stone CNC Router", link: "/product/8x4-Feet-Stone-CNC-Router" },
    { name: "Heavy Duty Stone CNC Router", link: "/product/Heavy-Duty-Stone-CNC-Router" },
    { name: "Wood Engraving CNC Router", link: "/product/Wood-Engraving-CNC-Router-Machine" },
    { name: "Door ATC CNC Routers", link: "/product/Door-ATC-CNC-Routers" },
    { name: "Metal Cutting CNC Router", link: "/product/Metal-Cutting-CNC-Router" },
  ];

  const navigationLinks = [
    { name: "Home", link: "/" },
    { name: "Products Catalog", link: "/productmain" },
    { name: "About RK Corporation", link: "/about" },
    { name: "Machine Gallery", link: "/gallery" },
    { name: "Engineering Blog", link: "/blog" },
    { name: "Careers", link: "/career" },
    { name: "Contact Us", link: "/contact" },
  ];

  return (
    <footer className="bg-navy-950 text-slate-300 relative overflow-hidden pb-12 sm:pb-0">
      {/* Top Solid 3-Segment Brand Accent Bar */}
      <div aria-hidden="true" className="h-1 w-full flex">
        <span className="flex-1 bg-[#1D4ED8]" />
        <span className="flex-1 bg-[#F59E0B]" />
        <span className="flex-1 bg-[#DC2626]" />
      </div>

      {/* Top CTA Band */}
      <div className="relative border-b border-slate-800/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-amber-400 tracking-wide mb-2">
              Greater Noida Manufacturing Plant · Est. 2011
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Need custom bed dimensions or multi-spindle configurations?
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openQuote()}
              className="px-6 py-3 rounded-lg bg-amber-400 text-navy-950 text-sm font-bold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
            >
              Request Manufacturing Quote
            </button>
            <Link
              to="/contact"
              className="px-5 py-3 rounded-lg border border-blue-400/40 bg-blue-500/10 text-white text-sm font-semibold hover:bg-blue-500/20 transition-colors whitespace-nowrap shrink-0"
            >
              Schedule Plant Visit
            </Link>
          </div>
        </div>
      </div>

      {/* Main Columns */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="RK Corporation Home" className="inline-flex items-center">
              <div className="bg-white rounded-xl px-3 py-1 inline-flex items-center justify-center shadow-sm">
                <span className="h-14 w-[108px] overflow-hidden flex items-center justify-center shrink-0">
                  <img
                    src="/assets/aistudio/rk_logo_401ebb02.png"
                    alt="RK Corporation"
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-300/90 leading-relaxed max-w-sm">
              Leading Indian manufacturer and supplier of precision CNC stone engraving routers, woodworking machines, metal CNC routers, and laser systems engineered for continuous industrial production.
            </p>
            <div className="text-xs text-sky-300 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>Mon–Sat · 09:30–18:30 IST</span>
              <span aria-hidden="true">/</span>
              <span>Pan-India &amp; Global Export</span>
            </div>

            {/* Social Media Links */}
            <div className="pt-1">
              <p className="text-xs font-semibold text-white mb-2.5">
                Connect With Us
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = item.Icon;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow RK Corporation on ${item.name}`}
                      title={item.name}
                      className={`w-10 h-10 rounded-lg bg-[#112240] border border-slate-700 ${item.hoverBg} transition-colors duration-200 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]`}
                    >
                      <Icon className="w-4 h-4" style={{ color: item.color }} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:contents">
          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navigationLinks.map((item) => (
                <li key={item.link}>
                  <Link
                    to={item.link}
                    className="text-slate-400 hover:text-amber-300 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Machines */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              CNC Machinery
            </h3>
            <ul className="space-y-2.5 text-sm">
              {featuredProducts.map((product) => (
                <li key={product.link}>
                  <Link
                    to={product.link}
                    className="text-slate-400 hover:text-sky-300 transition-colors"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/productmain"
                  className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 font-semibold transition-colors"
                >
                  <span>View all 50+ machines</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>
          </div>

          {/* Plant Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Manufacturing Unit
            </h3>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                <span>
                  Plot No. 322, Sector-Ecotech-1 Extension, Greater Noida – 201310, Uttar Pradesh, India
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                <div className="flex flex-col gap-0.5 font-mono text-xs sm:text-sm tabular-nums">
                  <a
                    href="tel:+919872563981"
                    className="hover:text-amber-300 transition-colors"
                  >
                    +91 98725 63981
                  </a>
                  <a
                    href="tel:+919988558289"
                    className="hover:text-amber-300 transition-colors"
                  >
                    +91 99885 58289
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-red-400 shrink-0" />
                <a
                  href="mailto:rkgroupcnc@gmail.com"
                  className="hover:text-amber-300 transition-colors"
                >
                  rkgroupcnc@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="relative border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-white font-semibold">RK Corporation</span>. All rights reserved.
          </p>
          <p>
            Designed and Developed by{" "}
            <a
              href="https://www.jaiviktechnology.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:text-amber-300 font-semibold transition-colors underline-offset-4 hover:underline"
            >
              Jaikvik Technology India Pvt. Ltd.
            </a>
          </p>
        </div>
      </div>

    </footer>
  );
}
