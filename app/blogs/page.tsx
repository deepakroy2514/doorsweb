"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Search, 
  ChevronRight, 
  Calendar, 
  Clock, 
  ArrowRight, 
  BookOpen, 
  HelpCircle,
  Tag,
  DoorOpen
} from "lucide-react";
import { initialBlogPosts, BlogPost } from "@/lib/blogs";

export default function BlogsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Fire Safety & Codes",
    "Cleanroom & Healthcare",
    "Acoustic Engineering",
    "Manufacturing & QA",
    "Industrial Infrastructure",
  ];

  const filteredPosts = useMemo(() => {
    return initialBlogPosts.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Featured post
  const featuredPost = useMemo(() => {
    return initialBlogPosts.find((p) => p.featured) || initialBlogPosts[0];
  }, []);

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative border-b border-slate-200 bg-[#001647] py-16 text-white lg:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <span className="text-[#FE5F01]">Blogs</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
              <span>Technical Knowledge & Standards</span>
              <span className="text-white/40">•</span>
              <span className="text-white">DORPRIME™</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Engineering & Life Safety Articles
            </h1>

            <p className="mt-3 text-sm font-bold uppercase tracking-[0.15em] text-[#FED3AD]">
              BUILT FOR SAFETY. MADE FOR DURABILITY.
            </p>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
              Technical guides, fire-safety compliance updates (IS 3614 / BS 476), cleanroom standards, 
              and precision manufacturing insights from our engineering plant desk.
            </p>
          </div>

          {/* Search Box */}
          <div className="mt-8 max-w-2xl">
            <div className="relative flex items-center">
              <Search className="absolute left-4 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles by topic, standard (e.g. IS 3614, cleanroom, STC, laser)..."
                className="w-full bg-white pl-11 pr-4 py-3.5 text-xs text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FE5F01]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 text-xs font-bold text-slate-400 hover:text-slate-600 px-2 py-1"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY TABS */}
      <section className="bg-slate-50 border-b border-slate-200 py-6">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors border ${
                    isActive
                      ? "bg-[#001647] text-white border-[#001647]"
                      : "bg-white text-slate-700 border-slate-200 hover:border-[#001647]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED POST (SHOWS WHEN ON ALL CATEGORIES AND NO ACTIVE SEARCH) */}
      {activeCategory === "All" && !searchQuery && featuredPost && (
        <section className="py-12 bg-white border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-xs font-bold uppercase tracking-wider text-[#FE5F01] mb-4">
              Featured Technical Guide
            </div>

            <Link
              href={`/blogs/${featuredPost.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 border-2 border-[#001647] bg-slate-50 overflow-hidden shadow-xs hover:shadow-md transition-all"
            >
              {/* Left Image */}
              <div className="relative lg:col-span-6 min-h-[280px] lg:min-h-[380px] bg-slate-200">
                {featuredPost.image ? (
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-slate-100">
                    <DoorOpen className="h-16 w-16 text-slate-300" />
                  </div>
                )}
                <div className="absolute top-4 left-4 bg-[#B00201] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  {featuredPost.category}
                </div>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 text-xs text-slate-500 font-semibold">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#FE5F01]" />
                      <span>{featuredPost.date}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      <span>{featuredPost.readTime}</span>
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#001647] group-hover:text-[#FE5F01] transition-colors">
                    {featuredPost.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {featuredPost.excerpt}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {featuredPost.tags.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-600"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#001647]">
                  <span>{featuredPost.author}</span>
                  <span className="inline-flex items-center gap-1 text-[#FE5F01] group-hover:translate-x-1 transition-transform">
                    <span>Read Guide</span>
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* 4. ARTICLES GRID */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-8">
            <h2 className="text-xl font-extrabold uppercase tracking-tight text-[#001647]">
              {activeCategory === "All" ? "All Technical Articles" : activeCategory}
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              Showing {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
            </span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="bg-white border-2 border-slate-200 p-12 text-center space-y-3">
              <HelpCircle className="mx-auto h-10 w-10 text-slate-400" />
              <h3 className="text-base font-bold text-slate-800">
                No matching articles found
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                No articles matched your filter &ldquo;{searchQuery}&rdquo;. Try another term or reset your search.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="mt-2 text-xs font-bold text-[#FE5F01] hover:underline"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blogs/${post.slug}`}
                  className="group bg-white border border-slate-200 shadow-xs hover:border-[#001647] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Card Image */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                      {post.image ? (
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-slate-50">
                          <BookOpen className="h-10 w-10 text-slate-300" />
                        </div>
                      )}

                      <div className="absolute top-3 left-3 bg-[#001647] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        {post.category}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-[11px] text-slate-400 font-semibold">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h3 className="mt-3 text-base font-extrabold uppercase tracking-tight text-[#001647] group-hover:text-[#FE5F01] transition-colors line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Card Bottom */}
                  <div className="p-6 pt-0 border-t border-slate-100 mt-4 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#001647]">
                    <span className="text-[11px] text-slate-400 font-medium">BSS Engineering</span>
                    <span className="inline-flex items-center gap-1 text-[#FE5F01] group-hover:translate-x-1 transition-transform">
                      <span>Read</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="bg-[#001647] text-white p-8 sm:p-12 border-2 border-[#FE5F01] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
                Technical Inquiries & Door Schedules
              </span>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white">
                Have Project Questions Not Covered Here?
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-xl">
                Our plant engineers in Madhubani and Noida review custom opening sizes, hardware schedules, and fire endurance requirements.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#FE5F01] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#E34D00] transition-colors shrink-0"
            >
              <span>Speak With Our Engineers</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
