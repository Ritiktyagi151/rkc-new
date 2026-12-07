import React, { useState, useMemo, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import data from "./Productdata.json";
import { useQuoteModal } from "../../components/QuoteModal";
import { EASE_SMOOTH, SafeImage } from "../../components/MotionPrimitives";
import { useSEO } from "../../hooks/useSEO";

export default function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { openQuote } = useQuoteModal();

  const initialCategory = searchParams.get("category") || "All";
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const paramCat = searchParams.get("category") || "All";
    setSelectedCategory(paramCat);
  }, [searchParams]);

  useSEO({
    title: "CNC Machine Catalog – Stone, Wood & Metal | RK Corporation",
    description:
      "Browse 50+ industrial Stone CNC Routers, Wood ATC Routers, Door CNC Routers, and Metal CNC Engraving machines manufactured by RK Corporation.",
  });

  const categories = useMemo(
    () => ["All", ...data.map((cat) => cat.categoryName)],
    []
  );

  const allProducts = useMemo(
    () =>
      data.flatMap((category) =>
        (category.products || []).map((product) => ({
          ...product,
          categoryName: category.categoryName,
        }))
      ),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.categoryName.toLowerCase() === selectedCategory.toLowerCase();

      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        product.name.toLowerCase().includes(q) ||
        (product.categoryName &&
          product.categoryName.toLowerCase().includes(q)) ||
        (product.generalUse && product.generalUse.toLowerCase().includes(q)) ||
        (product.productType && product.productType.toLowerCase().includes(q))
      );
    });
  }, [allProducts, selectedCategory, searchQuery]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === "All") {
      searchParams.delete("category");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Hero Band */}
      <section className="relative bg-[#0B1B3E] text-white border-b-2 border-[#1D4ED8] overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_SMOOTH }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-amber-400 tracking-wide mb-2">
                Industrial CNC Lineup · Greater Noida Plant
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                CNC Machinery Catalog
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                Explore heavy-duty stone engraving routers, woodworking ATC machines, door routers, metal CNC systems, and laser cutters built for industrial output.
              </p>
            </div>

            {/* Search Box */}
            <div className="w-full lg:w-96 shrink-0">
              <label htmlFor="catalog-search" className="sr-only">
                Search CNC machines
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="catalog-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by model, material, or type..."
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-navy-900 border border-slate-700 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="bg-white border-b border-slate-200 md:sticky md:top-[127px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide py-0.5">
            {categories.map((cat) => {
              const active =
                selectedCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-navy-900 text-white"
                      : "text-slate-600 hover:text-navy-900 hover:bg-slate-100"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <span className="hidden sm:inline-block font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
            {filteredProducts.length} {filteredProducts.length === 1 ? "model" : "models"}
          </span>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, index) => {
              const keySpecs = [
                product.powerSource,
                product.motor,
                product.voltage,
                product.maxJobSize,
              ]
                .filter(Boolean)
                .slice(0, 2)
                .join(" · ");

              return (
                <motion.article
                  key={`${product.id}-${index}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.03, 0.25),
                    ease: EASE_SMOOTH,
                  }}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:border-brand-cobalt/40 hover:shadow-md"
                >
                  <Link
                    to={`/product/${product.id}`}
                    className="block bg-slate-50 border-b border-slate-100 h-56 p-5 overflow-hidden"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain transition-transform duration-300 ease-smooth group-hover:scale-105"
                    />
                  </Link>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                        <span className="font-medium text-brand-cobalt truncate">
                          {product.categoryName}
                        </span>
                        {product.warranty && (
                          <span className="font-mono text-[11px] tabular-nums shrink-0">
                            {product.warranty} Warranty
                          </span>
                        )}
                      </div>

                      <Link to={`/product/${product.id}`}>
                        <h2 className="font-display text-lg font-semibold text-navy-900 group-hover:text-brand-cobalt transition-colors leading-snug line-clamp-2">
                          {product.name}
                        </h2>
                      </Link>

                      <p className="mt-2.5 text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {product.generalUse ||
                          "Industrial CNC machining system engineered for high rigidity and consistent production accuracy."}
                      </p>

                      {keySpecs && (
                        <p className="mt-3 font-mono text-xs text-slate-500 truncate">
                          {keySpecs}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                      <Link
                        to={`/product/${product.id}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-navy-900 text-white text-xs sm:text-sm font-medium hover:bg-brand-cobalt transition-colors whitespace-nowrap"
                      >
                        <span>View Specs</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openQuote(product.name)}
                        className="px-4 py-2.5 rounded-lg border border-slate-300 text-navy-900 text-xs sm:text-sm font-medium hover:border-navy-900 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                      >
                        Quote
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-lg mx-auto">
            <h2 className="font-display text-xl font-semibold text-navy-900">
              No matching machines found
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Try clearing your search query or switching back to all CNC categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                handleCategoryChange("All");
              }}
              className="mt-5 px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-medium hover:bg-brand-cobalt transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
