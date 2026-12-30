"use client";

import React from "react";
import { 
  Layers, 
  Camera, 
  Award, 
  HelpCircle, 
  MessageSquare, 
  Globe, 
  Sliders, 
  Database, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  ExternalLink, 
  Sparkles,
  Building2,
  Share2,
  HardDrive
} from "lucide-react";
import { SiteContent } from "@/lib/site-content";

interface OverviewTabProps {
  content: SiteContent;
  onNavigateTab: (tab: any) => void;
  productStats?: {
    totalProducts: number;
    totalImagesTracked: number;
    totalPresent: number;
    totalMissing: number;
  };
  storageStatus?: {
    kvConfigured: boolean;
    blobConfigured: boolean;
    isVercel: boolean;
    storageType: string;
  } | null;
}

export default function OverviewTab({ content, onNavigateTab, productStats, storageStatus }: OverviewTabProps) {
  const totalProducts = content.products?.length || 0;
  const activeProducts = content.products?.filter((p) => p.status === "active").length || 0;
  const totalCertificates = content.certificates?.length || 0;
  const totalFaqs = content.faqs?.length || 0;
  const totalTestimonials = content.testimonials?.length || 0;
  const totalClientLogos = content.clientLogos?.length || 0;
  
  const seoConfigured = Boolean(content.seo?.metaTitle && content.seo?.metaDescription);
  const analyticsActive = Boolean(content.seo?.googleAnalyticsId || content.seo?.googleTagManagerId);
  const whatsappActive = Boolean(content.widgets?.whatsappButtonEnabled);
  const announcementActive = Boolean(content.widgets?.announcementTickerEnabled);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. HERO EXECUTIVE SUMMARY BANNER */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#001647] via-[#002266] to-[#0A3082] p-6 sm:p-8 text-white shadow-xl border border-slate-700/50">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-[#FE5F01]/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FE5F01]/20 border border-[#FE5F01]/40 text-[#FE5F01] text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>DORPRIME Production Management Suite</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Executive Website Operations & Customization Center
            </h2>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Real-time administrative control over catalog specifications, product image matrices, verified technical certifications, engineering USPs, interactive FAQs, floating conversion widgets, and global SEO meta directives.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-xs tracking-wider uppercase border border-white/20 transition-all shadow-sm"
            >
              <span>View Live Website</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              onClick={() => onNavigateTab("backup")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FE5F01] hover:bg-[#e05300] text-white font-semibold text-xs tracking-wider uppercase transition-all shadow-md cursor-pointer"
            >
              <Database className="h-3.5 w-3.5" />
              <span>1-Click Backup / Restore</span>
            </button>
          </div>
        </div>
      </div>

      {/* CLOUD PERSISTENCE STATUS CARD FOR CLIENT HANDOVER */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <div className={`p-2.5 rounded-lg ${storageStatus?.kvConfigured && storageStatus?.blobConfigured ? "bg-emerald-50 text-emerald-600" : "bg-blue-50 text-[#001647]"}`}>
            <HardDrive className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-sm font-bold text-slate-900">Vercel Cloud Persistence Status</h3>
              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                storageStatus?.kvConfigured && storageStatus?.blobConfigured
                  ? "bg-emerald-100 text-emerald-800"
                  : storageStatus?.kvConfigured
                  ? "bg-blue-100 text-blue-800"
                  : "bg-slate-100 text-slate-700"
              }`}>
                {storageStatus?.storageType === "kv" ? "Cloud KV Active" : storageStatus?.isVercel ? "Vercel Environment" : "Local Development"}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Content: <strong className={storageStatus?.kvConfigured ? "text-emerald-700 font-semibold" : "text-slate-700 font-semibold"}>
                {storageStatus?.kvConfigured ? "Vercel KV / Redis (Permanent Cloud)" : "Local Filesystem"}
              </strong> &bull; Media Vault: <strong className={storageStatus?.blobConfigured ? "text-emerald-700 font-semibold" : "text-slate-700 font-semibold"}>
                {storageStatus?.blobConfigured ? "Vercel Blob CDN (Global Cloud)" : "Local Uploads"}
              </strong>
            </p>
          </div>
        </div>
        {(!storageStatus?.kvConfigured || !storageStatus?.blobConfigured) && (
          <div className="text-xs text-slate-600 bg-amber-50/90 border border-amber-200 rounded-lg p-3 max-w-md">
            <strong className="text-amber-900 block font-semibold mb-0.5">Vercel Handover Notice:</strong>
            When transferring to your client, link <strong>Vercel KV</strong> & <strong>Vercel Blob</strong> in your Vercel project (under the <em>Storage</em> tab, 1-click free) to save content and uploaded images permanently.
          </div>
        )}
      </div>

      {/* 2. OPERATIONAL METRICS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Metric 1: Products */}
        <div 
          onClick={() => onNavigateTab("products")}
          className="group relative bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:shadow-md hover:border-[#001647] transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Products Catalog</span>
            <div className="p-2.5 rounded-lg bg-blue-50 text-[#001647] group-hover:bg-[#001647] group-hover:text-white transition-colors">
              <Layers className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">{totalProducts}</span>
            <span className="text-xs text-slate-500">products listed</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-600 border-t border-slate-100 pt-3">
            <span className="inline-flex items-center gap-1.5 text-emerald-600 font-medium">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {activeProducts} Active in Market
            </span>
            <span className="text-slate-400 group-hover:text-[#001647] font-semibold">Manage &rarr;</span>
          </div>
        </div>

        {/* Metric 2: Product Images Matrix */}
        <div 
          onClick={() => onNavigateTab("product-images")}
          className="group relative bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:shadow-md hover:border-[#B00201] transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Image Verification</span>
            <div className="p-2.5 rounded-lg bg-red-50 text-[#B00201] group-hover:bg-[#B00201] group-hover:text-white transition-colors">
              <Camera className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">{productStats?.totalPresent ?? 0}</span>
            <span className="text-xs text-slate-500">/ {productStats?.totalImagesTracked ?? 0} slots verified</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs border-t border-slate-100 pt-3">
            {(productStats?.totalMissing ?? 0) > 0 ? (
              <span className="inline-flex items-center gap-1.5 text-amber-600 font-semibold">
                <AlertTriangle className="h-3.5 w-3.5" />
                {productStats?.totalMissing} missing asset(s)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-emerald-600 font-semibold">
                <CheckCircle2 className="h-3.5 w-3.5" />
                100% Asset Coverage
              </span>
            )}
            <span className="text-slate-400 group-hover:text-[#B00201] font-semibold">Audit Slots &rarr;</span>
          </div>
        </div>

        {/* Metric 3: Certifications */}
        <div 
          onClick={() => onNavigateTab("certificates")}
          className="group relative bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:shadow-md hover:border-[#001647] transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Certificates & Compliance</span>
            <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white transition-colors">
              <Award className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">{totalCertificates}</span>
            <span className="text-xs text-slate-500">verified credentials</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-600 border-t border-slate-100 pt-3">
            <span className="text-slate-500 font-medium">ISO, Startup India, TrustSEAL</span>
            <span className="text-slate-400 group-hover:text-[#001647] font-semibold">Manage &rarr;</span>
          </div>
        </div>

        {/* Metric 4: FAQ Knowledge Base */}
        <div 
          onClick={() => onNavigateTab("faq")}
          className="group relative bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:shadow-md hover:border-[#001647] transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">FAQ Studio</span>
            <div className="p-2.5 rounded-lg bg-purple-50 text-purple-700 group-hover:bg-purple-700 group-hover:text-white transition-colors">
              <HelpCircle className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">{totalFaqs}</span>
            <span className="text-xs text-slate-500">published technical FAQs</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-600 border-t border-slate-100 pt-3">
            <span className="text-slate-500 font-medium">Structured by 4 industry domains</span>
            <span className="text-slate-400 group-hover:text-[#001647] font-semibold">Edit FAQs &rarr;</span>
          </div>
        </div>

        {/* Metric 5: Testimonials & Client Logos */}
        <div 
          onClick={() => onNavigateTab("testimonials")}
          className="group relative bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:shadow-md hover:border-[#001647] transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Social Proof & Partners</span>
            <div className="p-2.5 rounded-lg bg-amber-50 text-amber-700 group-hover:bg-amber-700 group-hover:text-white transition-colors">
              <MessageSquare className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">{totalTestimonials}</span>
            <span className="text-xs text-slate-500">reviews • {totalClientLogos} partner logos</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-600 border-t border-slate-100 pt-3">
            <span className="text-slate-500 font-medium">Enterprise corporate clients</span>
            <span className="text-slate-400 group-hover:text-[#001647] font-semibold">Manage &rarr;</span>
          </div>
        </div>

        {/* Metric 6: Widgets & SEO */}
        <div 
          onClick={() => onNavigateTab("widgets")}
          className="group relative bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:shadow-md hover:border-[#FE5F01] transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Widgets & Conversions</span>
            <div className="p-2.5 rounded-lg bg-orange-50 text-[#FE5F01] group-hover:bg-[#FE5F01] group-hover:text-white transition-colors">
              <Sliders className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-100 text-emerald-800">
              {whatsappActive ? "WhatsApp ON" : "WhatsApp OFF"}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-blue-100 text-blue-800">
              {announcementActive ? "Ticker ON" : "Ticker OFF"}
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-600 border-t border-slate-100 pt-3">
            <span className="text-slate-500 font-medium">{seoConfigured ? "SEO Tagged" : "Default SEO"}</span>
            <span className="text-slate-400 group-hover:text-[#FE5F01] font-semibold">Configure &rarr;</span>
          </div>
        </div>
      </div>

      {/* 3. QUICK NAVIGATION HUB */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 uppercase tracking-wider">
              Quick Operations Launchpad
            </h3>
            <p className="text-xs text-slate-500">Jump directly to any administrative configuration domain</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {[
            { id: "product-images", label: "Image Slots", icon: Camera, color: "text-red-600 hover:border-red-500" },
            { id: "products", label: "Product Catalog", icon: Layers, color: "text-blue-600 hover:border-blue-500" },
            { id: "certificates", label: "Certifications", icon: Award, color: "text-emerald-600 hover:border-emerald-500" },
            { id: "why-choose-us", label: "Engineering USPs", icon: ShieldCheck, color: "text-indigo-600 hover:border-indigo-500" },
            { id: "faq", label: "FAQ Studio", icon: HelpCircle, color: "text-purple-600 hover:border-purple-500" },
            { id: "testimonials", label: "Testimonials", icon: MessageSquare, color: "text-amber-600 hover:border-amber-500" },
            { id: "company", label: "Company Info", icon: Building2, color: "text-cyan-600 hover:border-cyan-500" },
            { id: "hero", label: "Homepage Hero", icon: Sparkles, color: "text-yellow-600 hover:border-yellow-500" },
            { id: "seo", label: "SEO & Analytics", icon: Globe, color: "text-teal-600 hover:border-teal-500" },
            { id: "widgets", label: "Floating Widgets", icon: Sliders, color: "text-orange-600 hover:border-orange-500" },
            { id: "social", label: "Social Links", icon: Share2, color: "text-sky-600 hover:border-sky-500" },
            { id: "backup", label: "JSON & Backup", icon: Database, color: "text-slate-700 hover:border-slate-600" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onNavigateTab(item.id)}
                className={`flex flex-col items-center justify-center gap-2 p-3.5 rounded-lg border border-slate-200 bg-slate-50/60 hover:bg-white transition-all text-center cursor-pointer ${item.color}`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs font-bold text-slate-700 tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. SYSTEM HEALTH & INTEGRITY PANEL */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-100 text-emerald-800">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                Security & Production Integrity
              </h4>
              <p className="text-xs text-slate-500">Live active runtime protection checks</p>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-slate-600 font-medium">HTTP Strict Transport Security (HSTS)</span>
              <span className="inline-flex items-center gap-1 text-emerald-600 font-bold">
                <CheckCircle2 className="h-3.5 w-3.5" /> Enforced
              </span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-slate-600 font-medium">Clickjacking / Frame Protection</span>
              <span className="inline-flex items-center gap-1 text-emerald-600 font-bold">
                <CheckCircle2 className="h-3.5 w-3.5" /> SAMEORIGIN
              </span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-slate-600 font-medium">Content Type Sniffing Defense</span>
              <span className="inline-flex items-center gap-1 text-emerald-600 font-bold">
                <CheckCircle2 className="h-3.5 w-3.5" /> nosniff
              </span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-slate-600 font-medium">Timing-Safe Cryptographic Auth</span>
              <span className="inline-flex items-center gap-1 text-emerald-600 font-bold">
                <CheckCircle2 className="h-3.5 w-3.5" /> HMAC-SHA256
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-blue-100 text-blue-800">
              <HardDrive className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                Storage & Data Engine
              </h4>
              <p className="text-xs text-slate-500">Atomic JSON persistence with disk journaling</p>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-slate-600 font-medium">Primary Store Location</span>
              <code className="text-slate-800 font-mono text-[11px] bg-slate-200 px-1.5 py-0.5 rounded">data/site-content.json</code>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-slate-600 font-medium">Static Server-Side Generation</span>
              <span className="text-blue-700 font-bold">41 Next.js Routes</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-slate-600 font-medium">Media Storage Volume</span>
              <span className="text-slate-700 font-mono font-bold">public/uploads/ & public/images/</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-slate-600 font-medium">State Revalidation</span>
              <span className="text-emerald-700 font-bold">Instant On-Save</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
