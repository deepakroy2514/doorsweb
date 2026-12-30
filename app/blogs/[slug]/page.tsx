import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { 
  ChevronRight, 
  Calendar, 
  Clock, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Phone, 
  Mail,
  Building2
} from "lucide-react";
import { 
  initialBlogPosts, 
  getBlogPostBySlug, 
  getRelatedBlogPosts 
} from "@/lib/blogs";

export function generateStaticParams() {
  return initialBlogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedBlogPosts(slug, 3);

  return (
    <div className="bg-white">
      {/* 1. ARTICLE HEADER SECTION */}
      <section className="relative border-b border-slate-200 bg-[#001647] py-14 text-white lg:py-18">
        <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <Link href="/blogs" className="hover:text-white transition-colors">
              Blogs
            </Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <span className="text-[#FE5F01] truncate max-w-[200px] sm:max-w-none">
              {post.title}
            </span>
          </nav>

          {/* Category & Metadata */}
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
            <span className="bg-[#B00201] px-3 py-1 font-bold uppercase tracking-wider text-white">
              {post.category}
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <Calendar className="h-3.5 w-3.5 text-[#FE5F01]" />
              <span>{post.date}</span>
            </span>
            <span className="text-slate-500">•</span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              <span>{post.readTime}</span>
            </span>
          </div>

          {/* Article Title */}
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
            {post.title}
          </h1>

          {/* Lead Excerpt */}
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300 border-l-2 border-[#FE5F01] pl-4">
            {post.excerpt}
          </p>

          <div className="mt-6 pt-4 border-t border-white/10 text-xs font-semibold text-slate-400">
            Published by <span className="text-white font-bold">{post.author}</span> • Bihari Steel Solutions Pvt. Ltd.
          </div>
        </div>
      </section>

      {/* 2. MAIN ARTICLE BODY */}
      <article className="py-14 lg:py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          
          {/* Featured Image if present */}
          {post.image && (
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 border border-slate-200 mb-12">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
              />
            </div>
          )}

          {/* Structured Content Sections */}
          <div className="space-y-12">
            {post.content.map((sec, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#001647] border-b border-slate-100 pb-2">
                  {sec.heading}
                </h2>

                {sec.body.map((p, pIdx) => (
                  <p key={pIdx} className="text-sm sm:text-base leading-relaxed text-slate-700">
                    {p}
                  </p>
                ))}

                {sec.keyTakeaway && (
                  <div className="mt-4 border-l-4 border-[#FE5F01] bg-slate-50 p-4 text-xs sm:text-sm text-slate-800 font-medium">
                    <strong className="block font-bold uppercase tracking-wider text-[#001647] text-[11px] mb-1">
                      Key Technical Takeaway
                    </strong>
                    {sec.keyTakeaway}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Tags */}
          <div className="mt-12 pt-6 border-t border-slate-200">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Related Topics
            </span>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-slate-100 border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Engineering Assistance Callout */}
          <div className="mt-12 bg-slate-50 border-2 border-[#001647] p-8 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#FE5F01]">
                  Project Specifications
                </span>
                <h3 className="mt-1 text-xl font-extrabold uppercase tracking-tight text-[#001647]">
                  Need Technical Schedules for This Standard?
                </h3>
                <p className="mt-1 text-xs text-slate-600 max-w-xl">
                  Connect directly with our estimating engineers to verify opening tolerances, 
                  test certificates, and certified door schedules for your site.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#001647] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#FE5F01] transition-colors shrink-0"
              >
                <span>Request Quotation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Back to blogs navigation */}
          <div className="mt-10 flex items-center justify-between border-t border-slate-200 pt-6">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#001647] hover:text-[#FE5F01] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to All Articles</span>
            </Link>
          </div>

        </div>
      </article>

      {/* 3. RELATED ARTICLES SECTION */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-8">
              <h2 className="text-xl font-extrabold uppercase tracking-tight text-[#001647]">
                Related Engineering Guides
              </h2>
              <Link
                href="/blogs"
                className="text-xs font-bold uppercase tracking-wider text-[#001647] hover:text-[#FE5F01]"
              >
                View All
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rPost) => (
                <Link
                  key={rPost.id}
                  href={`/blogs/${rPost.slug}`}
                  className="group bg-white border border-slate-200 p-6 shadow-xs hover:border-[#001647] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#FE5F01]">
                      {rPost.category}
                    </span>
                    <h3 className="mt-2 text-sm font-extrabold uppercase tracking-tight text-[#001647] group-hover:text-[#FE5F01] transition-colors line-clamp-2">
                      {rPost.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 line-clamp-2">
                      {rPost.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400">
                    <span>{rPost.readTime}</span>
                    <span className="text-[#001647] font-bold group-hover:text-[#FE5F01] flex items-center gap-1">
                      <span>Read</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
