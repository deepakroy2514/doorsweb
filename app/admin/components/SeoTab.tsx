"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Globe, 
  Save, 
  Search, 
  Share2, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink,
  Sliders,
  Image as ImageIcon
} from "lucide-react";
import { SEOSettings, SiteContent } from "@/lib/site-content";

interface SeoTabProps {
  content: SiteContent;
  onUpdateSeo: (seo: SEOSettings) => void;
  isSaving: boolean;
  onOpenMediaPicker?: (callback: (url: string) => void) => void;
}

export default function SeoTab({
  content,
  onUpdateSeo,
  isSaving,
  onOpenMediaPicker,
}: SeoTabProps) {
  const currentSeo = content.seo || {
    metaTitle: "DORPRIME | Certified Fire Rated Steel Doors & Architectural Openings",
    metaDescription: "India's leading manufacturer of 60, 120, and 240-minute fire-rated steel doors, acoustic soundproof assemblies, cleanroom doors, and fire hose cabinets.",
    ogImage: "/images/dorprime-logo-v2.png",
    keywords: "fire doors, steel doors, fire rated doors India, acoustic doors, shaft doors, UPVC doors, clean room doors",
    googleAnalyticsId: "",
    googleTagManagerId: "",
    canonicalUrl: "https://dorprime.com",
  };

  const [formData, setFormData] = useState<SEOSettings>({ ...currentSeo });
  const [hasChanges, setHasChanges] = useState(false);

  const handleChange = (field: keyof SEOSettings, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSeo(formData);
    setHasChanges(false);
  };

  const titleLength = formData.metaTitle?.length || 0;
  const descLength = formData.metaDescription?.length || 0;

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-fadeIn">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-[#001647]">
            <Globe className="h-5 w-5 text-[#FE5F01]" />
            <h3 className="text-lg font-black uppercase tracking-wider">
              Search Engine Optimization (SEO) & Analytics Studio
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            Control search engine rankings, Google SERP snippets, OpenGraph social sharing previews, and tracking telemetry.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSaving || !hasChanges}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm ${
            hasChanges
              ? "bg-[#FE5F01] hover:bg-[#e05300] cursor-pointer"
              : "bg-slate-400 cursor-not-allowed opacity-70"
          }`}
        >
          <Save className="h-4 w-4" />
          <span>{isSaving ? "Saving Directives..." : "Save SEO Settings"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* LEFT COLUMN: EDITABLE DIRECTIVES */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5 text-xs">
          <h4 className="font-extrabold text-[#001647] uppercase tracking-wider text-sm border-b border-slate-100 pb-3 flex items-center gap-2">
            <Sliders className="h-4 w-4 text-[#FE5F01]" />
            <span>Search Engine Meta Tags</span>
          </h4>

          {/* Meta Title */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-bold text-slate-700 uppercase tracking-wider">
                Default Meta Title
              </label>
              <span className={`text-[11px] font-mono ${titleLength > 60 ? "text-amber-600 font-bold" : "text-slate-400"}`}>
                {titleLength} / 60 chars
              </span>
            </div>
            <input
              type="text"
              value={formData.metaTitle}
              onChange={(e) => handleChange("metaTitle", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden font-medium"
              placeholder="Brand | Primary Keyword Slogan"
              required
            />
            <p className="text-[11px] text-slate-400 mt-1">Recommended length: 50–60 characters.</p>
          </div>

          {/* Meta Description */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-bold text-slate-700 uppercase tracking-wider">
                Meta Description Tag
              </label>
              <span className={`text-[11px] font-mono ${descLength > 160 ? "text-amber-600 font-bold" : "text-slate-400"}`}>
                {descLength} / 160 chars
              </span>
            </div>
            <textarea
              rows={4}
              value={formData.metaDescription}
              onChange={(e) => handleChange("metaDescription", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden leading-relaxed"
              placeholder="Concise overview explaining your engineering capabilities and offerings..."
              required
            />
            <p className="text-[11px] text-slate-400 mt-1">Recommended length: 140–160 characters.</p>
          </div>

          {/* Keywords */}
          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
              Target Meta Keywords (Comma Separated)
            </label>
            <input
              type="text"
              value={formData.keywords}
              onChange={(e) => handleChange("keywords", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
              placeholder="fire doors, steel doors, fire rated doors India"
            />
          </div>

          {/* Canonical URL */}
          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
              Canonical Base Domain URL
            </label>
            <input
              type="url"
              value={formData.canonicalUrl || ""}
              onChange={(e) => handleChange("canonicalUrl", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 font-mono text-xs focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
              placeholder="https://dorprime.com"
            />
          </div>

          {/* OpenGraph Share Image */}
          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
              Social OpenGraph Share Image (1200x630px recommended)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={formData.ogImage}
                onChange={(e) => handleChange("ogImage", e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-slate-900 font-mono text-xs focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                placeholder="/images/dorprime-og.jpg"
              />
              {onOpenMediaPicker && (
                <button
                  type="button"
                  onClick={() => onOpenMediaPicker((url) => handleChange("ogImage", url))}
                  className="px-3 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs flex items-center gap-1 cursor-pointer"
                >
                  <ImageIcon className="h-4 w-4" />
                  <span>Picker</span>
                </button>
              )}
            </div>
          </div>

          {/* Analytics IDs */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <h5 className="font-bold text-slate-900 uppercase tracking-wider text-xs">
              Web Analytics & Tracking IDs
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Google Analytics 4 (GA4) ID
                </label>
                <input
                  type="text"
                  placeholder="G-XXXXXXXXXX"
                  value={formData.googleAnalyticsId}
                  onChange={(e) => handleChange("googleAnalyticsId", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-xs text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Google Tag Manager (GTM) ID
                </label>
                <input
                  type="text"
                  placeholder="GTM-XXXXXXX"
                  value={formData.googleTagManagerId}
                  onChange={(e) => handleChange("googleTagManagerId", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-xs text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: REAL-TIME SERP & SOCIAL PREVIEWS */}
        <div className="space-y-6">
          {/* 1. Google Search Result Snippet Preview */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#001647] flex items-center gap-1.5">
                <Search className="h-4 w-4 text-blue-600" />
                <span>Google Search SERP Preview</span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Desktop Result Mock</span>
            </div>

            <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-200 space-y-1.5 font-sans">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <div className="h-4 w-4 rounded-full bg-slate-300 flex items-center justify-center text-[10px] font-bold">D</div>
                <span className="text-slate-800 font-medium">dorprime.com</span>
                <span className="text-slate-400">&rsaquo;</span>
              </div>
              <h3 className="text-blue-800 hover:underline text-base font-medium cursor-pointer line-clamp-1 leading-snug">
                {formData.metaTitle || "DORPRIME | Certified Fire Rated Steel Doors"}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                {formData.metaDescription || "India's leading manufacturer of certified fire rated steel doors and architectural assemblies."}
              </p>
            </div>
          </div>

          {/* 2. OpenGraph Social Share Card Preview */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#001647] flex items-center gap-1.5">
                <Share2 className="h-4 w-4 text-[#FE5F01]" />
                <span>Social Share (OpenGraph / LinkedIn / WhatsApp)</span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Card Preview</span>
            </div>

            <div className="rounded-xl border border-slate-200 overflow-hidden bg-white shadow-xs">
              <div className="relative h-44 w-full bg-slate-100 flex items-center justify-center">
                {formData.ogImage ? (
                  <Image
                    src={formData.ogImage}
                    alt="OG Preview"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="text-slate-400 text-center">
                    <ImageIcon className="h-8 w-8 mx-auto mb-1 opacity-50" />
                    <span className="text-xs">No share image specified</span>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 space-y-1">
                <span className="text-[10px] font-mono uppercase text-slate-400">dorprime.com</span>
                <h4 className="text-xs font-bold text-slate-900 line-clamp-1 leading-snug">
                  {formData.metaTitle}
                </h4>
                <p className="text-[11px] text-slate-500 line-clamp-2">
                  {formData.metaDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
