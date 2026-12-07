import React, { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Cpu } from "lucide-react";

// eslint-disable-next-line react-refresh/only-export-components
export const EASE_SMOOTH = [0.16, 1, 0.3, 1];

// eslint-disable-next-line react-refresh/only-export-components
export function toSafeMediaUrl(src) {
  if (typeof src !== "string") return "";
  const trimmed = src.trim();
  if (!trimmed) return "";
  try {
    return encodeURI(decodeURI(trimmed));
  } catch {
    return encodeURI(trimmed);
  }
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#F59E0B] origin-left z-50 pointer-events-none"
    />
  );
}

export function ScrollSlideSection({
  children,
  direction = "up",
  className = "",
}) {
  const offsets = {
    left: { x: -36, y: 0 },
    right: { x: 36, y: 0 },
    up: { x: 0, y: 32 },
  };
  const initialOffset = offsets[direction] || offsets.up;

  return (
    <div className="overflow-x-clip">
      <motion.div
        initial={{ opacity: 0, x: initialOffset.x, y: initialOffset.y }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: false, amount: "some" }}
        transition={{ duration: 0.55, ease: EASE_SMOOTH }}
        className={`will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
  once = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: "some" }}
      transition={{ duration: 0.5, delay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({ children, className = "", stagger = 0.05 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "" }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.42, ease: EASE_SMOOTH },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackTitle,
  loading = "lazy",
}) {
  const safeSrc = toSafeMediaUrl(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [safeSrc]);

  if (!safeSrc || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 text-slate-500 p-6 text-center ${className}`}
        role="img"
        aria-label={alt || fallbackTitle || "CNC Industrial Equipment"}
      >
        <Cpu className="w-8 h-8 text-slate-400 mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium text-slate-600 line-clamp-2 max-w-[180px]">
          {fallbackTitle || alt || "RK Corporation Machinery"}
        </span>
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
