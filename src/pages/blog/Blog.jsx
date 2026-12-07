import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { EASE_SMOOTH, SafeImage } from "../../components/MotionPrimitives";
import { useSEO } from "../../hooks/useSEO";

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState("");

  useSEO({
    title: "CNC Engineering Blog & Guides | RK Corporation",
    description:
      "Read technical CNC guides on stone carving, wood ATC routing, door CNC manufacturing, and industrial metal machining by RK Corporation.",
  });

  useEffect(() => {
    fetch("/data/Blogdata.json")
      .then((res) => res.json())
      .then((data) => {
        setBlogs(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(blogs.map((b) => b.category)))],
    [blogs]
  );

  const filteredBlogs = useMemo(() => {
    if (activeCategory === "All") return blogs;
    return blogs.filter((b) => b.category === activeCategory);
  }, [blogs, activeCategory]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Band */}
      <section className="relative bg-[#0B1B3E] text-white border-b-2 border-[#1D4ED8] overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_SMOOTH }}
            className="max-w-2xl"
          >
            <p className="text-xs font-bold text-amber-400 tracking-wide mb-2">
              Technical Journal · RK Corporation
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              CNC Engineering Articles &amp; Guides
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Practical insights on stone engraving tooling, woodworking ATC efficiency, CAD/CAM workflows, and metal CNC maintenance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar */}
      {categories.length > 1 && (
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? "bg-navy-900 text-white"
                    : "text-slate-600 hover:text-navy-900 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-white rounded-2xl border border-slate-200 h-96 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredBlogs.map((blog, idx) => (
              <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: EASE_SMOOTH,
                }}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:border-brand-cobalt/40 hover:shadow-md"
              >
                <Link
                  to={`/blog/${blog.id}`}
                  className="block h-52 bg-slate-100 overflow-hidden"
                >
                  <SafeImage
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
                  />
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
                      <span className="font-medium text-brand-cobalt">
                        {blog.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{blog.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{blog.readTime}</span>
                    </div>

                    <Link to={`/blog/${blog.id}`}>
                      <h2 className="font-display text-lg sm:text-xl font-bold text-navy-900 group-hover:text-brand-cobalt transition-colors leading-snug">
                        {blog.title}
                      </h2>
                    </Link>

                    <p className="mt-3 text-sm text-slate-600 line-clamp-3 leading-relaxed">
                      {blog.description}
                    </p>
                  </div>

                  <Link
                    to={`/blog/${blog.id}`}
                    className="mt-6 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 group-hover:text-brand-cobalt transition-colors"
                  >
                    <span>Read full guide</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* Clean Industrial Newsletter Band */}
      <section className="bg-white border-t border-slate-200 py-14 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-medium text-brand-cobalt tracking-wide mb-2">
            Technical Updates
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
            Receive new CNC machine releases &amp; guides
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Occasional product bulletins and tooling tips from our Greater Noida engineering team.
          </p>

          {subscribed ? (
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Subscribed. Thank you for joining our engineering mailing list.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              noValidate
              className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                }}
                placeholder="name@company.com"
                className="flex-1 px-4 py-3 rounded-lg border border-slate-300 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-cobalt focus:ring-2 focus:ring-brand-cobalt/15"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-brand-cobalt transition-colors whitespace-nowrap shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
          {emailError && (
            <p className="text-xs text-red-600 mt-2">{emailError}</p>
          )}
        </div>
      </section>
    </div>
  );
}
