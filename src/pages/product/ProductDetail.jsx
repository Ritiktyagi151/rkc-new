import React, { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, FileDown, Phone } from "lucide-react";
import data from "./Productdata.json";
import { useQuoteModal } from "../../components/QuoteModal";
import { EASE_SMOOTH, SafeImage } from "../../components/MotionPrimitives";
import { useSEO } from "../../hooks/useSEO";

const EXCLUDED_KEYS = new Set([
  "id",
  "name",
  "image",
  "brochurePdf",
  "catalogueSheet",
  "generalUse",
  "productType",
  "categoryId",
  "categoryName",
  "about",
]);

function cleanValue(value) {
  if (typeof value === "string") {
    return value
      .replace(/High Power/gi, "Reliable Industrial Performance")
      .replace(/Secure Power/gi, "Reliable Industrial Performance");
  }
  return value;
}

function formatSpecLabel(key) {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

function renderSpecValue(value) {
  const cleaned = cleanValue(value);
  if (Array.isArray(cleaned)) {
    if (typeof cleaned[0] === "object" && cleaned[0] !== null) {
      return cleaned.map((item) => Object.values(item).join(": ")).join(", ");
    }
    return cleaned.join(", ");
  }
  if (typeof cleaned === "object" && cleaned !== null) {
    return (
      <div className="space-y-1">
        {Object.entries(cleaned).map(([k, v]) => (
          <div key={k} className="flex flex-wrap justify-between gap-2">
            <span className="text-xs text-slate-500">{formatSpecLabel(k)}:</span>
            <span className="text-sm text-navy-900 font-medium">
              {renderSpecValue(v)}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return String(cleaned);
}

export default function ProductDetail() {
  const { id } = useParams();
  const { openQuote } = useQuoteModal();

  const { product, relatedProducts } = useMemo(() => {
    const flattened = data.flatMap((category) =>
      (category.products || []).map((p) => ({
        ...p,
        categoryName: category.categoryName,
      }))
    );

    const found = flattened.find(
      (p) => p.id.toLowerCase() === (id || "").toLowerCase()
    );

    const related = found
      ? flattened
          .filter(
            (p) =>
              p.id !== found.id && p.categoryName === found.categoryName
          )
          .slice(0, 4)
      : [];

    return { product: found, relatedProducts: related };
  }, [id]);

  const productSchema = useMemo(() => {
    if (!product) return null;
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: cleanValue(product.name),
      image: product.image,
      description: cleanValue(
        product.generalUse ||
          product.about ||
          `${product.name} manufactured by RK Corporation in Greater Noida, India.`
      ),
      category: product.categoryName,
      brand: {
        "@type": "Brand",
        name: "RK Corporation",
      },
      manufacturer: {
        "@type": "Organization",
        name: "RK Corporation",
      },
    };
  }, [product]);

  useSEO({
    title: product
      ? `${cleanValue(product.name)} | RK Corporation`
      : "Machine Not Found | RK Corporation",
    description: product
      ? cleanValue(
          product.generalUse ||
            `Inspect specifications and request factory pricing for ${product.name} from RK Corporation, Greater Noida.`
        ).slice(0, 160)
      : "Explore industrial CNC machines manufactured by RK Corporation.",
    image: product?.image,
    jsonLd: productSchema,
  });

  if (!product) {
    return (
      <div className="min-h-[70vh] bg-slate-50 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 text-center">
          <h1 className="font-display text-2xl font-bold text-navy-900">
            Machine Not Found
          </h1>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            The CNC model you requested may have been renamed or moved within our catalog.
          </p>
          <Link
            to="/productmain"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-medium hover:bg-brand-cobalt transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Catalog</span>
          </Link>
        </div>
      </div>
    );
  }

  const specifications = Object.entries(product).filter(
    ([key, value]) =>
      !EXCLUDED_KEYS.has(key) &&
      value !== null &&
      value !== undefined &&
      value !== ""
  );

  return (
    <div className="min-h-screen bg-slate-50 py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6"
        >
          <Link to="/" className="hover:text-navy-900 transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to="/productmain"
            className="hover:text-navy-900 transition-colors"
          >
            Products
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/productmain?category=${encodeURIComponent(
              product.categoryName
            )}`}
            className="hover:text-navy-900 transition-colors"
          >
            {product.categoryName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-navy-900 font-medium truncate">
            {cleanValue(product.name)}
          </span>
        </nav>

        {/* Main 2-Column Technical Sheet */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Sticky Media Column */}
            <div className="lg:col-span-5 bg-slate-50/90 border-b lg:border-b-0 lg:border-r border-slate-200 p-6 sm:p-8 lg:p-10">
              <div className="lg:sticky lg:top-28">
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: EASE_SMOOTH }}
                  className="bg-white rounded-xl border border-slate-200 p-6 flex items-center justify-center min-h-[280px] sm:min-h-[360px]"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    loading="eager"
                    className="w-full max-h-[380px] object-contain"
                  />
                </motion.div>

                <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-white rounded-xl border border-slate-200 p-3.5">
                    <span className="text-slate-500 block">Manufacturing Unit</span>
                    <span className="font-medium text-navy-900 mt-0.5 block">
                      Greater Noida, India
                    </span>
                  </div>
                  <div className="bg-white rounded-xl border border-slate-200 p-3.5">
                    <span className="text-slate-500 block">After-Sales Support</span>
                    <span className="font-medium text-navy-900 mt-0.5 block">
                      On-site Setup &amp; Training
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Specification & Action Column */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_SMOOTH }}
              className="lg:col-span-7 p-6 sm:p-8 lg:p-10"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
                <span className="font-medium text-brand-cobalt">
                  {product.categoryName}
                </span>
                {product.productType && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{product.productType.trim()}</span>
                  </>
                )}
              </div>

              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900 leading-tight">
                {cleanValue(product.name)}
              </h1>

              {(product.generalUse || product.about) && (
                <div className="mt-5 space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {product.generalUse && <p>{cleanValue(product.generalUse)}</p>}
                  {product.about && <p>{cleanValue(product.about)}</p>}
                </div>
              )}

              {/* Primary CTA Row */}
              <div className="mt-7 pb-7 border-b border-slate-200 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => openQuote(cleanValue(product.name))}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-brand-cobalt text-white text-sm font-semibold hover:bg-navy-900 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Request Machine Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="tel:+919872563981"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-slate-300 text-navy-900 text-sm font-medium hover:border-navy-900 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 font-mono tabular-nums"
                >
                  <Phone className="w-4 h-4 text-brand-cobalt" />
                  <span>+91 98725 63981</span>
                </a>

                {product.brochurePdf && (
                  <a
                    href={product.brochurePdf}
                    download
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#1D4ED8]/30 bg-[#EFF6FF] text-[#1D4ED8] text-sm font-semibold hover:bg-[#1D4ED8] hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>Download Brochure (PDF)</span>
                  </a>
                )}
              </div>

              {/* Technical Specifications Table */}
              {specifications.length > 0 && (
                <div className="mt-7">
                  <h2 className="font-display text-lg sm:text-xl font-semibold text-navy-900 mb-4">
                    Technical Specifications
                  </h2>

                  <div className="rounded-xl border border-slate-200 overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <tbody className="divide-y divide-slate-200">
                        {specifications.map(([key, value]) => (
                          <tr
                            key={key}
                            className="hover:bg-slate-50/70 transition-colors"
                          >
                            <th
                              scope="row"
                              className="w-2/5 sm:w-1/3 px-3 sm:px-4 py-3 bg-slate-50 text-xs sm:text-sm font-medium text-slate-600 align-top break-words"
                            >
                              {formatSpecLabel(key)}
                            </th>
                            <td className="px-3 sm:px-4 py-3 text-xs sm:text-sm text-navy-900 font-medium tabular-nums break-words">
                              {renderSpecValue(value)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between">
                <Link
                  to="/productmain"
                  className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-navy-900 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Full Catalog</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {product.catalogueSheet && (
          <section className="mt-12 mx-auto max-w-4xl">
            <h2 className="text-xl font-bold text-slate-900">Samples, features and technical specifications</h2>
            <a href={product.catalogueSheet} target="_blank" rel="noopener noreferrer"
              className="block mt-3 text-sm font-semibold text-blue-700 hover:underline">
              Open full-size catalogue sheet
              <img src={product.catalogueSheet} loading="lazy" width="1786" height="2526"
                className="mt-4 w-full border border-slate-200 rounded-lg cursor-zoom-in"
                alt={`${product.name} - samples and specifications for ${product.models}`} />
            </a>
          </section>
        )}

        {/* Related Machines */}
        {relatedProducts.length > 0 && (
          <section className="mt-14">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-medium text-brand-cobalt mb-1">
                  Compare Similar Models
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                  More in {product.categoryName}
                </h2>
              </div>
              <Link
                to={`/productmain?category=${encodeURIComponent(
                  product.categoryName
                )}`}
                className="text-sm font-semibold text-brand-cobalt hover:text-navy-900 transition-colors whitespace-nowrap shrink-0"
              >
                View all
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/product/${rel.id}`}
                  className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:border-brand-cobalt/40 hover:shadow-md"
                >
                  <div className="h-44 bg-slate-50 border-b border-slate-100 p-4 flex items-center justify-center overflow-hidden">
                    <SafeImage
                      src={rel.image}
                      alt={rel.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <h3 className="font-display text-sm font-semibold text-navy-900 group-hover:text-brand-cobalt transition-colors line-clamp-2">
                      {rel.name}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-brand-cobalt">
                      <span>Inspect Specs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
