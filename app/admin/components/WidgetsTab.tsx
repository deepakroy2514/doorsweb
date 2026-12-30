"use client";

import React, { useState } from "react";
import { 
  Sliders, 
  Save, 
  MessageCircle, 
  Bell, 
  PhoneCall, 
  CheckCircle2, 
  ExternalLink 
} from "lucide-react";
import { WidgetSettings, SiteContent } from "@/lib/site-content";

interface WidgetsTabProps {
  content: SiteContent;
  onUpdateWidgets: (widgets: WidgetSettings) => void;
  isSaving: boolean;
}

export default function WidgetsTab({
  content,
  onUpdateWidgets,
  isSaving,
}: WidgetsTabProps) {
  const currentWidgets = content.widgets || {
    whatsappButtonEnabled: true,
    whatsappNumber: "+91 9661228176",
    whatsappGreetingText: "Connect with DORPRIME Engineering Team on WhatsApp for instant quote & drawings",
    whatsappPrefilledMessage: "Hello DORPRIME! I would like to inquire about certified fire doors and custom specifications.",
    announcementTickerEnabled: true,
    announcementTickerText: "Zero-Tolerance Engineered Steel Openings & Fire Doors — Fabricated to Strict National Standards.",
    announcementLink: "/contact",
    emergencyPhoneBannerEnabled: true,
    emergencyPhoneNumber: "+91 1204015151, +91 9661228176",
  };

  const [formData, setFormData] = useState<WidgetSettings>({ ...currentWidgets });
  const [hasChanges, setHasChanges] = useState(false);

  const handleChange = <K extends keyof WidgetSettings>(field: K, value: WidgetSettings[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateWidgets(formData);
    setHasChanges(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-fadeIn">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-[#001647]">
            <Sliders className="h-5 w-5 text-[#FE5F01]" />
            <h3 className="text-lg font-black uppercase tracking-wider">
              Floating Widgets, Marquee Ticker & Conversions Studio
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            Control dynamic on-page conversion triggers: WhatsApp floating action buttons, top announcement ribbons, and direct engineering hotlines.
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
          <span>{isSaving ? "Saving..." : "Save Widget Directives"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 1. WHATSAPP FLOATING BUTTON */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5 text-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-emerald-700">
              <MessageCircle className="h-5 w-5 text-emerald-600" />
              <h4 className="font-extrabold uppercase tracking-wider text-sm">
                Floating WhatsApp Direct Chat Widget
              </h4>
            </div>

            {/* Toggle Switch */}
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.whatsappButtonEnabled}
                onChange={(e) => handleChange("whatsappButtonEnabled", e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
            </label>
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
              WhatsApp Phone Number (with Country Code)
            </label>
            <input
              type="text"
              placeholder="+91 9661228176"
              value={formData.whatsappNumber}
              onChange={(e) => handleChange("whatsappNumber", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
              Invitation / Tooltip Text
            </label>
            <input
              type="text"
              placeholder="Connect with DORPRIME Engineering Team..."
              value={formData.whatsappGreetingText}
              onChange={(e) => handleChange("whatsappGreetingText", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
              Default Prefilled Inquiry Message
            </label>
            <textarea
              rows={3}
              placeholder="Hello DORPRIME! I would like to inquire about..."
              value={formData.whatsappPrefilledMessage}
              onChange={(e) => handleChange("whatsappPrefilledMessage", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
            />
          </div>

          {/* Live Mock Preview */}
          <div className="pt-3 border-t border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
              Live Widget Interactive Simulation
            </span>
            <div className="relative h-28 bg-slate-100 rounded-lg overflow-hidden border border-slate-200 flex items-center justify-end p-4">
              {formData.whatsappButtonEnabled ? (
                <div className="flex items-center gap-2 animate-bounce">
                  <div className="bg-white px-3 py-1.5 rounded-lg shadow-md border border-slate-200 text-[11px] font-semibold text-slate-800 max-w-[200px] truncate">
                    {formData.whatsappGreetingText || "Chat with us on WhatsApp"}
                  </div>
                  <div className="h-12 w-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                </div>
              ) : (
                <span className="text-slate-400 text-xs italic mr-auto pl-4">Widget is disabled</span>
              )}
            </div>
          </div>
        </div>

        {/* 2. TOP ANNOUNCEMENT TICKER & HOTLINE */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5 text-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-[#001647]">
              <Bell className="h-5 w-5 text-[#FE5F01]" />
              <h4 className="font-extrabold uppercase tracking-wider text-sm">
                Top Announcement Banner & Ticker
              </h4>
            </div>

            {/* Toggle Switch */}
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.announcementTickerEnabled}
                onChange={(e) => handleChange("announcementTickerEnabled", e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#001647]"></div>
            </label>
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
              Announcement Message
            </label>
            <textarea
              rows={2}
              value={formData.announcementTickerText}
              onChange={(e) => handleChange("announcementTickerText", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
              placeholder="Important notice, certifications, or factory updates..."
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
              Target Link URL
            </label>
            <input
              type="text"
              value={formData.announcementLink}
              onChange={(e) => handleChange("announcementLink", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 font-mono text-xs focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
              placeholder="/contact or /products"
            />
          </div>

          {/* Hotline Ribbon */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <PhoneCall className="h-4 w-4 text-[#FE5F01]" />
                <span>Emergency Factory Hotline Ribbon</span>
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.emergencyPhoneBannerEnabled}
                  onChange={(e) => handleChange("emergencyPhoneBannerEnabled", e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#FE5F01]"></div>
              </label>
            </div>

            <input
              type="text"
              value={formData.emergencyPhoneNumber}
              onChange={(e) => handleChange("emergencyPhoneNumber", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-slate-900 focus:ring-2 focus:ring-[#FE5F01] focus:outline-hidden"
              placeholder="+91 9661228176"
            />
          </div>

          {/* Banner Live Mock Preview */}
          <div className="pt-3 border-t border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
              Banner Header Live Mock
            </span>
            <div className="rounded-lg overflow-hidden border border-slate-200">
              {formData.announcementTickerEnabled ? (
                <div className="bg-[#B00201] text-white px-4 py-2 text-center text-xs font-semibold flex items-center justify-center gap-2">
                  <span>{formData.announcementTickerText}</span>
                  <ExternalLink className="h-3 w-3" />
                </div>
              ) : (
                <div className="bg-slate-100 p-2 text-center text-slate-400 text-xs italic">
                  Announcement ticker banner is turned off
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
