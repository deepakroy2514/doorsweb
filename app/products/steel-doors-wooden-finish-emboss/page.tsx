"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ShieldCheck, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  ChevronRight, 
  Send, 
  Sparkles, 
  Home, 
  Award, 
  Lock, 
  Check 
} from "lucide-react";

export default function SteelDoorsWoodenFinishEmbossPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    companyName: "",
    emailAddress: "",
    embossModel: "DP-102 Classical 6-Panel Emboss",
    texture: "DPC-201 Golden Teak",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const keyFeatures = [
    {
      title: "Deep-Drawn Classical Embossing",
      desc: "Hydraulic cold-pressed steel sheets featuring crisp classical architectural reliefs, colonial paneling, and modern geometric grooves.",
    },
    {
      title: "Natural Wooden Grain Sublimation",
      desc: "Multi-stage heat-cured wood grain finishes that replicate authentic teak, walnut, and mahogany with natural tactile feel.",
    },
    {
      title: "Heavy GPSP Steel Integrity",
      desc: "Fabricated with lock-formed reinforced edges and internal box stiffeners, delivering supreme anti-burglary strength.",
    },
    {
      title: "Integrated Mesh Door Options",
      desc: "Available with matching secondary stainless steel 304 mosquito mesh doors (Model DP-108) for fresh air ventilation with complete security.",
    },
  ];

  const embossedModels = [
    { code: "DP-101", name: "Modern Linear Grid", desc: "Contemporary horizontal & vertical recessed geometry for modern apartments." },
    { code: "DP-102", name: "Colonial 6-Panel", desc: "Timeless traditional 6-panel deeply embossed architectural symmetry." },
    { code: "DP-103", name: "Arched Crown 4-Panel", desc: "Curved top arch with classic lower rectangular embossed panels." },
    { code: "DP-104", name: "Grand Arched Multi-Tier", desc: "Deep regal embossing designed for prestigious entrance doors." },
    { code: "DP-105", name: "Oval Center Medallion", desc: "Distinctive center oval panel motif with balanced corner paneling." },
    { code: "DP-106", name: "Minimalist Flush Groove", desc: "Subtle clean lines designed for understated luxury bedrooms and study rooms." },
    { code: "DP-107", name: "Dual Metallic Inlay", desc: "Twin vertical brushed metallic lines embedded into rich wood grain finish." },
    { code: "DP-108", name: "Double Leaf with Mesh Door", desc: "Main steel embossed door paired with an integrated SS 304 mosquito wire-mesh door." },
    { code: "DPD-301", name: "Grand Villa Unequal Double", desc: "Main active leaf + secondary unequal slave leaf for grand residential entrances." },
  ];

  const specs = [
    { label: "Base Steel Sheet", value: "Prime Galvanized Plain Skin Pass (GPSP) Sheet Steel" },
    { label: "Embossing Technique", value: "High-tonnage hydraulic deep-drawn die pressing with sharp contours" },
    { label: "Leaf Thickness", value: "46mm Double Skin Structural Metal Leaf" },
    { label: "Core Infill", value: "High-Strength Honeycomb Paper / Thermal Rockwool Core" },
    { label: "Frame Sections", value: "100mm X 57mm / 143mm X 57mm Double Rebate Matching Steel Frame" },
    { label: "Lock & Handles", value: "Multipoint Locking System / Mortise Deadlock with Luxury Handles" },
    { label: "Standards", value: "Termite Proof, Borer Proof, Warp Free, Weatherproof" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#001647] text-white pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#001647] via-[#051c52] to-[#001647] opacity-95" />
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-[#FE5F01]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs text-slate-300 mb-6 uppercase tracking-wider font-semibold">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <Link href="/products" className="hover:text-white transition-colors">Products</Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <span className="text-[#FE5F01]">Steel Doors Wooden Finish with Emboss</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
                <Home className="h-4 w-4 text-[#FE5F01]" />
                <span>Dorprime DP-101 to DP-108 Series</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Steel Doors with Wooden Finish & Architectural Emboss
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Combining deeply embossed classical wood panel profiles with the impenetrable strength and stability of steel. Finished in authentic wood grains with lock-formed edges, honeycomb core infill, and optional integrated mosquito mesh doors.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                {[
                  "Deep-Drawn Classical Emboss",
                  "Wood Grain Textures",
                  "High Security Steel Core",
                  "100% Termite Proof",
                  "Optional Mesh Wire Door",
                  "Grand Villa Double Doors",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-2 rounded-sm text-xs font-medium text-slate-200">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#FE5F01] shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href="#quote-form"
                  className="inline-flex items-center gap-2 bg-[#B00201] hover:bg-[#840000] text-white px-6 py-3 text-sm font-bold uppercase tracking-wider transition-all shadow-lg rounded-sm"
                >
                  <span>Request Custom Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#models"
                  className="inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/20 px-6 py-3 text-sm font-bold uppercase tracking-wider transition-colors rounded-sm"
                >
                  <span>Explore Embossed Models</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-lg overflow-hidden border-2 border-white/10 bg-slate-900 shadow-2xl p-3">
                <div className="relative aspect-[4/5] w-full rounded overflow-hidden bg-slate-800">
                  <Image
                    src="/images/steel-doors-wooden-finish-emboss.jpg"
                    alt="Dorprime Wood Finish Metal Doors with Emboss"
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY ATTRIBUTES */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Architectural Grandeur
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647]">
              Key Features of Embossed Wood Finish Doors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyFeatures.map((feat, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 p-6 rounded-md">
                <span className="text-2xl font-black text-[#B00201] block mb-2">0{idx + 1}</span>
                <h3 className="text-base font-bold text-[#001647] mb-2">{feat.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EMBOSSED DESIGNS FROM CATALOG */}
      <section id="models" className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Catalog Models
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647]">
              Embossed Design Models (DP-101 to DP-108 & DPD-301)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {embossedModels.map((m, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-lg p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <span className="inline-block bg-[#001647] text-white text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-xs mb-3">
                    Model: {m.code}
                  </span>
                  <h3 className="text-lg font-bold text-[#001647] mb-1">{m.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{m.desc}</p>
                </div>

                <a
                  href="#quote-form"
                  className="inline-flex items-center justify-between text-xs font-bold text-[#B00201] hover:text-[#001647] transition-colors pt-2 border-t border-slate-100"
                >
                  <span>Request Specs for {m.code}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TECHNICAL SPECIFICATIONS */}
      <section id="specs" className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Engineering Data
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647]">
              Embossed Metal Door Specifications
            </h2>
          </div>

          <div className="overflow-hidden border border-slate-200 rounded-lg shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-[#001647] text-white">
                  <th className="py-3 px-5 font-bold uppercase tracking-wider w-1/3">Parameter</th>
                  <th className="py-3 px-5 font-bold uppercase tracking-wider">Specification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {specs.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3 px-5 font-semibold text-[#001647]">{row.label}</td>
                    <td className="py-3 px-5 text-slate-700">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. QUOTE FORM */}
      <section id="quote-form" className="py-16 bg-slate-100">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="bg-white rounded-lg border border-slate-200 shadow-md p-8">
            <div className="text-center mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
                Quick RFQ
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#001647]">
                Request Quote for Embossed Steel Doors
              </h2>
            </div>

            {isSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded p-6 text-center text-emerald-800 space-y-2">
                <CheckCircle2 className="h-8 w-8 text-emerald-600 mx-auto" />
                <h3 className="text-base font-bold">Inquiry Sent Successfully!</h3>
                <p className="text-xs text-emerald-700">Our residential steel door consultant will share design catalogs and price estimates shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Meenakshi Verma"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#B00201] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#B00201] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Company / Homeowner</label>
                    <input
                      type="text"
                      placeholder="e.g. Individual Residence / Villa Project"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#B00201] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="meenakshi@gmail.com"
                      value={formData.emailAddress}
                      onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#B00201] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Embossed Design Model</label>
                    <select
                      value={formData.embossModel}
                      onChange={(e) => setFormData({ ...formData, embossModel: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#B00201] outline-none"
                    >
                      <option>DP-101 Modern Linear Grid</option>
                      <option>DP-102 Classical 6-Panel</option>
                      <option>DP-103 Arched Crown 4-Panel</option>
                      <option>DP-104 Grand Arched Multi-Tier</option>
                      <option>DP-105 Oval Center Medallion</option>
                      <option>DP-106 Minimalist Flush Groove</option>
                      <option>DP-107 Dual Metallic Inlay</option>
                      <option>DP-108 Double Leaf with Mesh Door</option>
                      <option>DPD-301 Grand Villa Unequal Double</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Wood Grain Texture</label>
                    <select
                      value={formData.texture}
                      onChange={(e) => setFormData({ ...formData, texture: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#B00201] outline-none"
                    >
                      <option>DPC-201 Golden Teak</option>
                      <option>DPC-202 Classic Walnut</option>
                      <option>DPC-203 Mahogany Dark</option>
                      <option>DPC-204 Natural Oak</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Opening Sizes, Quantities & Delivery Location</label>
                  <textarea
                    rows={3}
                    placeholder="Enter dimensions (e.g. 1000x2100mm), quantities, site city..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#B00201] outline-none"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-slate-500">Sales: +91 9467188176</span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#B00201] hover:bg-[#840000] text-white px-6 py-2.5 font-bold uppercase tracking-wider rounded-xs cursor-pointer"
                  >
                    <span>Submit</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}
