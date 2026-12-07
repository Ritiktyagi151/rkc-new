import React, { useEffect, useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EASE_SMOOTH, SafeImage } from "../../components/MotionPrimitives";
import { useQuoteModal } from "../../components/QuoteModal";
import { useSEO } from "../../hooks/useSEO";

export default function BlogDetail() {
  const { id } = useParams();
  const { openQuote } = useQuoteModal();
  const [blog, setBlog] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("/data/Blogdata.json")
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        const found = list.find((b) => b.id === parseInt(id, 10));
        setBlog(found || null);
        setRelated(list.filter((b) => b.id !== parseInt(id, 10)).slice(0, 3));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const articleSchema = useMemo(() => {
    if (!blog) return null;
    return {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: blog.title,
      description: blog.description,
      image: blog.image?.trim(),
      datePublished: blog.date,
      publisher: {
        "@type": "Organization",
        name: "RK Corporation",
      },
    };
  }, [blog]);

  useSEO({
    title: blog ? `${blog.title} | RK Corporation` : "Technical Article | RK Corporation",
    description: blog?.description?.slice(0, 160),
    image: blog?.image?.trim(),
    jsonLd: articleSchema,
  });

  if (loading) {
    return (
      <div className="min-h-[60vh] bg-slate-50 flex items-center justify-center px-4">
        <p className="text-sm text-slate-500">Loading article...</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-[65vh] bg-slate-50 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 text-center">
          <h1 className="font-display text-2xl font-bold text-navy-900">
            Article Not Found
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            The technical guide you requested is unavailable.
          </p>
          <Link
            to="/blog"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-medium hover:bg-brand-cobalt transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>
        </div>
      </div>
    );
  }

  const paragraphs = (blog.content || "")
    .split(/(?<=[.!?])\s+(?=[A-Z])/)
    .reduce((acc, sentence, index) => {
      const bucket = Math.floor(index / 3);
      acc[bucket] = acc[bucket] ? `${acc[bucket]} ${sentence}` : sentence;
      return acc;
    }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-10 lg:py-14">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy-900 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Engineering Journal</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_SMOOTH }}
          className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
        >
          <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
            <SafeImage
              src={blog.image}
              alt={blog.title}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-10 lg:p-12">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 mb-4">
              <span className="font-medium text-brand-cobalt">
                {blog.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{blog.date}</span>
              <span aria-hidden="true">·</span>
              <span>{blog.readTime}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900 leading-tight">
              {blog.title}
            </h1>

            <div className="mt-8 space-y-5 text-slate-700 text-base leading-[1.75] max-w-[70ch]">
              {paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Contextual CTA */}
            <div className="mt-10 pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-navy-900">
                  Interested in {blog.category} equipment?
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  Request machine specifications and factory pricing directly from RK Corporation.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openQuote(blog.category)}
                className="px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-medium hover:bg-brand-cobalt transition-colors whitespace-nowrap shrink-0"
              >
                Request Quote
              </button>
            </div>
          </div>
        </motion.div>

        {/* Related Guides */}
        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="font-display text-xl font-bold text-navy-900 mb-5">
              More Technical Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/blog/${item.id}`}
                  className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col hover:border-brand-cobalt/40 transition-colors"
                >
                  <div className="h-36 bg-slate-100 overflow-hidden">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-brand-cobalt font-medium mb-1">
                        {item.category}
                      </p>
                      <h3 className="font-display text-sm font-semibold text-navy-900 group-hover:text-brand-cobalt line-clamp-2">
                        {item.title}
                      </h3>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-slate-600 group-hover:text-brand-cobalt">
                      <span>Read</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
