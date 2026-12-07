import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";
import productData from "../pages/product/Productdata.json";
import { useQuoteModal } from "../components/QuoteModal";
import { EASE_SMOOTH, SafeImage } from "../components/MotionPrimitives";

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { openQuote } = useQuoteModal();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navSearch, setNavSearch] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const headerRef = useRef(null);
  const searchBoxRef = useRef(null);

  const categories = useMemo(
    () =>
      productData.map((cat) => ({
        id: cat.categoryId,
        name: cat.categoryName,
        products: (cat.products || []).map((p) => ({
          id: p.id,
          name: p.name,
          image: p.image,
        })),
      })),
    []
  );

  const allProducts = useMemo(
    () =>
      categories.flatMap((c) =>
        c.products.map((p) => ({ ...p, category: c.name }))
      ),
    [categories]
  );

  const searchResults = useMemo(() => {
    const q = navSearch.trim().toLowerCase();
    if (!q) return [];
    return allProducts
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [navSearch, allProducts]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
    setSearchFocused(false);
    setNavSearch("");
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const isActive = (path) => {
    if (path === "/productmain") {
      return (
        pathname.startsWith("/product") || pathname.startsWith("/products")
      );
    }
    if (path === "/") {
      return pathname === "/";
    }
    return pathname === path || pathname.startsWith(path);
  };

  const navLinkClass = (path) =>
    `relative py-1.5 text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2.5px] after:rounded-full after:bg-[#1D4ED8] after:transition-transform after:duration-200 after:origin-left ${
      isActive(path)
        ? "text-[#1D4ED8] after:w-full after:scale-x-100"
        : "text-slate-700 hover:text-[#1D4ED8] after:w-full after:scale-x-0 hover:after:scale-x-100"
    }`;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      navigate(`/product/${searchResults[0].id}`);
      setSearchFocused(false);
      setMobileOpen(false);
    } else if (navSearch.trim()) {
      navigate("/productmain");
      setSearchFocused(false);
      setMobileOpen(false);
    }
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 w-full transition-shadow duration-200 ${
        scrolled ? "shadow-[0_6px_24px_rgba(11,21,40,0.12)]" : ""
      }`}
    >
      {/* TIER 1: Top Contact Navbar (Solid Deep Navy - No Gradients) */}
      <div className="bg-[#0B1528] text-slate-200 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 sm:h-10 flex items-center justify-between gap-4 text-xs">
          {/* Contact Phones & Email */}
          <div className="flex items-center gap-3 sm:gap-5 min-w-0">
            <a
              href="tel:+919872563981"
              className="inline-flex items-center gap-1.5 font-mono text-white hover:text-[#FBBF24] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#FBBF24] shrink-0" />
              <span>+91 98725 63981</span>
            </a>

            <span className="hidden sm:inline text-slate-600" aria-hidden="true">
              |
            </span>

            <a
              href="tel:+919988558289"
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-slate-200 hover:text-[#FBBF24] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <span>+91 99885 58289</span>
            </a>

            <span className="hidden md:inline text-slate-600" aria-hidden="true">
              |
            </span>

            <a
              href="mailto:rkgroupcnc@gmail.com"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#FBBF24] transition-colors truncate"
            >
              <Mail className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
              <span className="truncate">rkgroupcnc@gmail.com</span>
            </a>
          </div>

          {/* Plant Location & Business Hours */}
          <div className="hidden lg:flex items-center gap-5 shrink-0 text-slate-300">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-[#FBBF24] shrink-0" />
              <span>Ecotech-1 Extension, Greater Noida (UP)</span>
            </span>
            <span className="text-slate-600" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
              <span>Mon–Sat: 09:30–18:30</span>
            </span>
          </div>
        </div>
      </div>

      {/* TIER 2: Main Navigation Bar with Logo, Live Search Bar & Actions (Solid White) */}
      <div className="bg-white border-t-[3px] border-t-[#1D4ED8] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[76px] md:h-[84px] flex items-center justify-between gap-4 lg:gap-6">
          {/* Zone 1: Highlighted & Animated Brand Logo */}
          <Link
            to="/"
            aria-label="RK Corporation Home"
            className="relative inline-flex items-center shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] group"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.86, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.45, ease: EASE_SMOOTH }}
              className="relative h-14 w-[108px] sm:h-16 sm:w-[122px] md:h-[68px] md:w-[134px] rounded-xl bg-[#EFF6FF] border-2 border-[#1D4ED8]/35 shadow-sm group-hover:border-[#1D4ED8] group-hover:bg-white group-hover:shadow-md transition-colors duration-200 overflow-hidden flex items-center justify-center px-1"
            >
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1D4ED8] group-hover:bg-[#DC2626] transition-colors duration-200"
              />
              <motion.img
                src="/assets/aistudio/rk_logo_401ebb02.png"
                alt="RK Corporation – CNC Router Machine Manufacturer"
                animate={{ y: [0, -2.5, 0], scale: [1.72, 1.79, 1.72] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-full h-full object-contain drop-shadow-[0_2px_6px_rgba(29,78,216,0.25)]"
              />
            </motion.div>
          </Link>

          {/* Zone 2: Inline Live Search Bar (Desktop & Tablet) */}
          <div
            ref={searchBoxRef}
            className="hidden md:block relative flex-1 max-w-xs lg:max-w-sm"
          >
            <form onSubmit={handleSearchSubmit} role="search">
              <Search className="w-4 h-4 text-[#1D4ED8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={navSearch}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setNavSearch(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search CNC machines (Stone, Wood, Door)..."
                aria-label="Search CNC machines"
                className="w-full pl-10 pr-9 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-500 focus:outline-none focus:bg-white focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-500/20 transition-colors"
              />
              {navSearch && (
                <button
                  type="button"
                  onClick={() => setNavSearch("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-slate-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </form>

            {/* Instant Search Dropdown */}
            <AnimatePresence>
              {searchFocused && navSearch.trim().length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: EASE_SMOOTH }}
                  className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden z-50"
                >
                  {searchResults.length > 0 ? (
                    <div className="divide-y divide-slate-100">
                      {searchResults.map((item) => (
                        <Link
                          key={item.id}
                          to={`/product/${item.id}`}
                          onClick={() => {
                            setSearchFocused(false);
                            setNavSearch("");
                          }}
                          className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-[#EFF6FF] transition-colors"
                        >
                          <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 p-1 shrink-0 overflow-hidden flex items-center justify-center">
                            <SafeImage
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-[#0B1528] truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#1D4ED8] truncate">
                              {item.category}
                            </p>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        </Link>
                      ))}
                      <Link
                        to="/productmain"
                        onClick={() => setSearchFocused(false)}
                        className="flex items-center justify-between px-4 py-2.5 bg-[#F8FAFC] text-xs font-semibold text-[#1D4ED8] hover:text-[#DC2626] transition-colors"
                      >
                        <span>Browse all {allProducts.length} CNC machines</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ) : (
                    <div className="p-4 text-center">
                      <p className="text-xs text-slate-600">
                        No machine found for "{navSearch}".
                      </p>
                      <Link
                        to="/productmain"
                        onClick={() => setSearchFocused(false)}
                        className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-[#1D4ED8] hover:text-[#DC2626]"
                      >
                        <span>Explore full catalog</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Zone 3: Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-6 shrink-0"
          >
            <Link to="/" className={navLinkClass("/")}>
              Home
            </Link>
            <div
              className="relative flex items-center"
              onMouseEnter={() => setMegaOpen(true)}
            >
              <button
                type="button"
                onClick={() => setMegaOpen((prev) => !prev)}
                aria-expanded={megaOpen}
                className={`${navLinkClass("/productmain")} inline-flex items-center gap-1`}
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    megaOpen ? "rotate-180 text-[#DC2626]" : ""
                  }`}
                />
              </button>
            </div>
            <Link to="/about" className={navLinkClass("/about")}>
              About
            </Link>
            <Link to="/gallery" className={navLinkClass("/gallery")}>
              Gallery
            </Link>
            <Link to="/blog" className={navLinkClass("/blog")}>
              Blog
            </Link>
            <Link to="/contact" className={navLinkClass("/contact")}>
              Contact
            </Link>
          </nav>

          {/* Medium-Large Compact Navigation (md to xl) */}
          <nav
            aria-label="Tablet Navigation"
            className="hidden md:flex xl:hidden items-center gap-4 shrink-0"
          >
            <button
              type="button"
              onClick={() => setMegaOpen((prev) => !prev)}
              aria-expanded={megaOpen}
              className={`${navLinkClass("/productmain")} inline-flex items-center gap-1`}
            >
              <span>Products</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  megaOpen ? "rotate-180 text-[#DC2626]" : ""
                }`}
              />
            </button>
            <Link to="/about" className={navLinkClass("/about")}>
              About
            </Link>
            <Link to="/gallery" className={navLinkClass("/gallery")}>
              Gallery
            </Link>
            <Link to="/contact" className={navLinkClass("/contact")}>
              Contact
            </Link>
          </nav>

          {/* Zone 4: Solid Primary CTA + Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => openQuote()}
              className="hidden md:inline-flex items-center justify-center px-4 lg:px-5 py-2.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#DC2626] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
            >
              Request Quote
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B1528] bg-slate-100 hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Compact Search Strip below Main Navbar */}
        <div className="md:hidden px-4 pb-3 bg-white">
          <form onSubmit={handleSearchSubmit} role="search" className="relative">
            <Search className="w-4 h-4 text-[#1D4ED8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={navSearch}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setNavSearch(e.target.value);
                setSearchFocused(true);
              }}
              placeholder="Search Stone, Wood, Door CNC machines..."
              aria-label="Search CNC machines"
              className="w-full pl-10 pr-9 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-500 focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
            />
            {navSearch && (
              <button
                type="button"
                onClick={() => setNavSearch("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-slate-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>

          <AnimatePresence>
            {searchFocused && navSearch.trim().length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 2 }}
                className="mt-2 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden divide-y divide-slate-100"
              >
                {searchResults.length > 0 ? (
                  searchResults.slice(0, 5).map((item) => (
                    <Link
                      key={item.id}
                      to={`/product/${item.id}`}
                      onClick={() => {
                        setSearchFocused(false);
                        setNavSearch("");
                      }}
                      className="flex items-center gap-3 px-3 py-2.5 hover:bg-[#EFF6FF]"
                    >
                      <div className="w-9 h-9 rounded bg-slate-50 border border-slate-200 p-1 shrink-0 flex items-center justify-center">
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#0B1528] truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#1D4ED8] truncate">
                          {item.category}
                        </p>
                      </div>
                    </Link>
                  ))
                ) : (
                  <p className="p-3 text-xs text-slate-500 text-center">
                    No matching CNC machines found.
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Desktop Mega-Catalog Panel */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_SMOOTH }}
            onMouseLeave={() => setMegaOpen(false)}
            className="hidden md:block absolute left-0 right-0 top-full bg-white border-b border-slate-200 shadow-2xl"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-7">
              <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
                <div>
                  <p className="font-display text-base font-bold text-[#0B1528]">
                    CNC Machinery Categories
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Industrial Stone, Wood, Door, Metal &amp; Laser machines engineered in Greater Noida
                  </p>
                </div>
                <Link
                  to="/productmain"
                  onClick={() => setMegaOpen(false)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#EFF6FF] text-sm font-semibold text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Browse Full Catalog ({allProducts.length})</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-h-[56vh] overflow-y-auto pr-2">
                {categories.slice(0, 8).map((cat) => (
                  <div key={cat.id}>
                    <Link
                      to={`/productmain?category=${encodeURIComponent(cat.name)}`}
                      onClick={() => setMegaOpen(false)}
                      className="font-display text-sm font-bold text-[#1D4ED8] hover:text-[#DC2626] transition-colors block mb-3"
                    >
                      {cat.name}
                    </Link>
                    <ul className="space-y-1.5">
                      {cat.products.slice(0, 6).map((p) => (
                        <li key={p.id}>
                          <Link
                            to={`/product/${p.id}`}
                            onClick={() => setMegaOpen(false)}
                            className="text-xs text-slate-600 hover:text-[#1D4ED8] transition-colors block py-0.5 truncate"
                          >
                            {p.name}
                          </Link>
                        </li>
                      ))}
                      {cat.products.length > 6 && (
                        <li>
                          <Link
                            to={`/productmain?category=${encodeURIComponent(cat.name)}`}
                            onClick={() => setMegaOpen(false)}
                            className="text-xs font-semibold text-[#DC2626] hover:underline inline-block pt-1"
                          >
                            +{cat.products.length - 6} more models
                          </Link>
                        </li>
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#0B1528]/70"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: EASE_SMOOTH }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-xs bg-white shadow-2xl flex flex-col"
            >
              <div className="h-[3px] w-full bg-[#1D4ED8]" />
              <div className="h-[72px] px-5 border-b border-slate-200 flex items-center justify-between">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  aria-label="RK Corporation Home"
                  className="inline-flex items-center"
                >
                  <span className="relative h-14 w-[108px] rounded-xl bg-[#EFF6FF] border-2 border-[#1D4ED8]/35 overflow-hidden flex items-center justify-center shrink-0 px-1">
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1D4ED8]"
                    />
                    <motion.img
                      src="/assets/aistudio/rk_logo_401ebb02.png"
                      alt="RK Corporation"
                      animate={{ scale: [1.68, 1.75, 1.68] }}
                      transition={{
                        duration: 3.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="w-full h-full object-contain drop-shadow-[0_2px_5px_rgba(29,78,216,0.22)]"
                    />
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation drawer"
                  className="w-11 h-11 flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-5 py-6 space-y-1">
                <Link
                  to="/"
                  className={`block px-3 py-3 rounded-lg text-base font-semibold ${
                    pathname === "/"
                      ? "bg-[#EFF6FF] text-[#1D4ED8]"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  Home
                </Link>

                <div>
                  <button
                    type="button"
                    onClick={() => setMobileCatOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between px-3 py-3 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <span>Products</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileCatOpen ? "rotate-180 text-[#1D4ED8]" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileCatOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden pl-4 pr-2 space-y-1"
                      >
                        <Link
                          to="/productmain"
                          className="block py-2 text-sm font-semibold text-[#1D4ED8]"
                        >
                          All Machines ({allProducts.length})
                        </Link>
                        {categories.map((cat) => (
                          <Link
                            key={cat.id}
                            to={`/productmain?category=${encodeURIComponent(cat.name)}`}
                            className="block py-2 text-sm text-slate-600 hover:text-[#1D4ED8]"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {[
                  { label: "About", to: "/about" },
                  { label: "Gallery", to: "/gallery" },
                  { label: "Blog", to: "/blog" },
                  { label: "Careers", to: "/career" },
                  { label: "Contact", to: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`block px-3 py-3 rounded-lg text-base font-semibold ${
                      isActive(item.to)
                        ? "bg-[#EFF6FF] text-[#1D4ED8]"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="p-5 border-t border-slate-200 space-y-3 bg-slate-50">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openQuote();
                  }}
                  className="w-full py-3 px-4 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#DC2626] transition-colors"
                >
                  Request Quote
                </button>
                <div className="text-center space-y-1 text-xs text-slate-600">
                  <a
                    href="tel:+919872563981"
                    className="block font-mono font-semibold text-[#0B1528] tabular-nums"
                  >
                    +91 98725 63981 / +91 99885 58289
                  </a>
                  <a
                    href="mailto:rkgroupcnc@gmail.com"
                    className="block text-[#1D4ED8]"
                  >
                    rkgroupcnc@gmail.com
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
