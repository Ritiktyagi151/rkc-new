import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal, StaggerGrid, StaggerItem, SafeImage } from "../../components/MotionPrimitives";

const FEATURED_ARTICLE = {
  id: 7,
  image: "/assets/image/Blog/Precision CNC Door Design_simple.png",
  category: "Door CNC Router",
  date: "Feb 07, 2025",
  readTime: "9 min read",
  title: "Door CNC Routers: Precision in Designing Modern Wooden Doors",
  description:
    "How computerized multi-axis routing automates floral engravings, geometric door panels, and uniform batch production while minimizing timber wastage.",
};

const ARTICLES = [
  {
    id: 1,
    image: "/assets/image/Blog/High Precision Woodwork.png",
    category: "Wood CNC Router",
    date: "Jan 05, 2025",
    readTime: "8 min read",
    title: "High Precision Wood CNC Routers for Furniture & Interiors",
    description:
      "Combining CAD/CAM workflows with automatic tool changers for repeatable cabinet, panel, and furniture production.",
  },
  {
    id: 2,
    image: "/assets/image/Blog/Stone CNC Innovation.png",
    category: "Stone CNC Router",
    date: "Jan 12, 2025",
    readTime: "6 min read",
    title: "Stone CNC Routers: Redefining Marble & Granite Engraving",
    description:
      "Water-cooled diamond tooling and high-rigidity gantries engineered for temple reliefs, monuments, and stone facades.",
  },
  {
    id: 3,
    image: "/assets/image/Blog/Industrial Metal CNC Routers.png",
    category: "Metal CNC Router",
    date: "Jan 18, 2025",
    readTime: "7 min read",
    title: "Metal CNC Routers for Industrial Fabrication Applications",
    description:
      "Tight-tolerance milling and sheet engraving for steel, aluminum, brass, and industrial mold prototypes.",
  },
];

export default function BlogSection() {
  return (
    <section className="bg-[#F8FAFC] py-16 lg:py-20 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold text-[#1D4ED8] tracking-wide mb-2">
              Technical Journal
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900">
              CNC Engineering Insights &amp; Guides
            </h2>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Read all articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured Article (Left 5 cols) */}
          <Reveal className="lg:col-span-5 flex flex-col">
            <Link
              to={`/blog/${FEATURED_ARTICLE.id}`}
              className="group bg-white rounded-2xl border border-blue-100 overflow-hidden flex flex-col h-full transition-all duration-200 hover:-translate-y-1 hover:border-[#1D4ED8]/50 hover:shadow-lg hover:shadow-blue-900/10"
            >
              <div className="h-60 sm:h-64 overflow-hidden bg-slate-100">
                <SafeImage
                  src={FEATURED_ARTICLE.image}
                  alt={FEATURED_ARTICLE.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
                    <span className="font-semibold text-[#DC2626]">
                      {FEATURED_ARTICLE.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{FEATURED_ARTICLE.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{FEATURED_ARTICLE.readTime}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-navy-900 leading-snug group-hover:text-[#1D4ED8] transition-colors">
                    {FEATURED_ARTICLE.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {FEATURED_ARTICLE.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] group-hover:text-[#DC2626] transition-colors">
                  <span>Read technical guide</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          </Reveal>

          {/* 3 Compact Editorial Rows (Right 7 cols) */}
          <StaggerGrid className="lg:col-span-7 flex flex-col gap-5">
            {ARTICLES.map((post) => (
              <StaggerItem key={post.id} className="flex-1">
                <Link
                  to={`/blog/${post.id}`}
                  className="group bg-white rounded-2xl border border-blue-100 overflow-hidden flex flex-col sm:flex-row h-full transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/50 hover:shadow-md"
                >
                  <div className="sm:w-52 h-44 sm:h-auto shrink-0 overflow-hidden bg-slate-100">
                    <SafeImage
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                        <span className="font-semibold text-[#1D4ED8]">
                          {post.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{post.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-navy-900 leading-snug group-hover:text-[#1D4ED8] transition-colors">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {post.description}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626] group-hover:text-[#1D4ED8]">
                      <span>Read article</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
