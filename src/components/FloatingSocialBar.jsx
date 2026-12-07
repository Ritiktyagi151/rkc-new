import React from "react";
import { motion } from "framer-motion";
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { EASE_SMOOTH } from "./MotionPrimitives";

const SOCIAL_LINKS = [
  {
    name: "WhatsApp",
    href: "https://wa.me/919872563981?text=Hello%20RK%20Corporation%2C%20I%20would%20like%20details%20about%20your%20CNC%20machines.",
    bg: "bg-[#16A34A] hover:bg-[#15803D]",
    Icon: FaWhatsapp,
    external: true,
    ariaLabel: "Chat with RK Corporation on WhatsApp",
  },
  {
    name: "Call Now",
    href: "tel:+919872563981",
    bg: "bg-[#1D4ED8] hover:bg-[#1E40AF]",
    Icon: FaPhoneAlt,
    external: false,
    ariaLabel: "Call RK Corporation at +91 98725 63981",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/rkcorporation1234",
    bg: "bg-[#1877F2] hover:bg-[#1565C0]",
    Icon: FaFacebookF,
    external: true,
    ariaLabel: "Follow RK Corporation on Facebook",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/rkcorp_cnc/",
    bg: "bg-[#E1306C] hover:bg-[#C12259]",
    Icon: FaInstagram,
    external: true,
    ariaLabel: "Follow RK Corporation on Instagram",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/144191291",
    bg: "bg-[#0A66C2] hover:bg-[#004182]",
    Icon: FaLinkedinIn,
    external: true,
    ariaLabel: "Connect with RK Corporation on LinkedIn",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@rkcorporation2141?si=rsmP4eFkYOgW6B83",
    bg: "bg-[#DC2626] hover:bg-[#B91C1C]",
    Icon: FaYoutube,
    external: true,
    ariaLabel: "Watch RK Corporation CNC demos on YouTube",
  },
];

export default function FloatingSocialBar() {
  return (
    <>
      {/* Tablet & Desktop: Constant Right-Edge Vertical Social Bar */}
      <motion.aside
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, delay: 0.2, ease: EASE_SMOOTH }}
        aria-label="Constant Social Media & Quick Contact Links"
        className="hidden sm:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-1.5"
      >
        {SOCIAL_LINKS.map((item) => {
          const Icon = item.Icon;
          return (
            <a
              key={item.name}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              aria-label={item.ariaLabel}
              title={item.name}
              className={`group flex items-center justify-end text-white ${item.bg} shadow-md rounded-l-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]`}
            >
              <span className="inline-block max-w-0 overflow-hidden whitespace-nowrap text-xs font-semibold tracking-wide transition-all duration-200 group-hover:max-w-[96px] group-hover:pl-3 group-hover:pr-1">
                {item.name}
              </span>
              <span className="w-10 h-10 lg:w-11 lg:h-11 flex items-center justify-center shrink-0">
                <Icon className="w-[17px] h-[17px] lg:w-[18px] lg:h-[18px]" />
              </span>
            </a>
          );
        })}
      </motion.aside>

      {/* Mobile (<640px): Clean Bottom Action Dock (Never overlaps content or cards) */}
      <nav
        aria-label="Mobile Quick Social & Contact Bar"
        className="sm:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-6 border-t border-slate-800 shadow-[0_-4px_16px_rgba(11,21,40,0.28)]"
      >
        {SOCIAL_LINKS.map((item) => {
          const Icon = item.Icon;
          return (
            <a
              key={item.name}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              aria-label={item.ariaLabel}
              className={`h-12 flex items-center justify-center text-white ${item.bg} transition-colors active:opacity-90`}
            >
              <Icon className="w-[18px] h-[18px]" />
            </a>
          );
        })}
      </nav>
    </>
  );
}
