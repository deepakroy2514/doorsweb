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

export default function SteelDoorsWoodenFinishPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    companyName: "",
    emailAddress: "",
    texture: "DPC-201 Teakwood Finish",
    coreInfill: "Honeycomb Core",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const keyFeatures = [
    {
      title: "Elegance of Wood, Strength of Steel",
      desc: "Authentic heat-transfer wood grain textures applied over heavy GPSP steel sheets, combining timber aesthetics with metal security.",
    },
    {
      title: "100% Termite & Warp Proof",
      desc: "Impervious to termite infestation, borer attacks, seasonal moisture swelling, and warping that plague real timber doors.",
    },
    {
      title: "Reinforced Lock-Formed Edges",
      desc: "Engineered with seamless lock-formed edge seams and internal stiffeners, preventing leaf de-lamination and forced prying.",
    },
    {
      title: "High Fire & Impact Resistance",
      desc: "Galvanized steel construction provides fire retardancy and superior burglary protection compared to traditional wooden doors.",
    },
  ];

  const woodTextures = [
    { code: "DPC-201", name: "Royal Golden Teak", desc: "Warm golden timber grain suitable for modern luxury apartments and bungalows." },
    { code: "DPC-202", name: "Classic Walnut", desc: "Deep rich brown timber texture ideal for executive villas and bedroom suites." },
    { code: "DPC-203", name: "Mahogany Dark", desc: "Distinguished reddish-brown tone offering stately entrance appeal." },
    { code: "DPC-204", name: "Natural Oak / Ash", desc: "Light Scandinavian modern wood grain for contemporary interior spaces." },
  ];

  const specs = [
    { label: "Base Metal", value: "High-Yield Galvanized Plain Skin Pass (GPSP) Steel Sheets" },
    { label: "Door Leaf Thickness", value: "46mm Heavy Double Skin Construction" },
    { label: "Sheet Thickness", value: "0.8mm / 1.0mm / 1.2mm High-Grade Steel" },
    { label: "Internal Core Infill", value: "Resin-Bonded Aluminum Honeycomb / High-Density Rockwool" },
    { label: "Surface Coating", value: "Heat-Sublimated Natural Wood Finish + UV-Resistant Polyurethane Clear Coat" },
    { label: "Frame Dimensions", value: "100mm X 57mm / 143mm X 57mm Steel Rebate Frame" },
    { label: "Locking Hardware", value: "Euro Profile Cylinder Mortise Lock with Brass Latches" },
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
            <span className="text-[#FE5F01]">Steel Doors with Wooden Finish</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
                <Sparkles className="h-4 w-4 text-[#FE5F01]" />
                <span>Dorprime Wood Finish Metal Doors</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Steel Doors with Authentic Wooden Finish
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Manufactured from high-grade GPSP steel that exudes the warmth and elegance of natural wood, without any of wood’s vulnerabilities. 100% termite proof, warp-free, water-resistant, and engineered with lock-formed edges.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                {[
                  "Wood Grain Elegance",
                  "Steel Security & Rigidity",
                  "100% Termite Proof",
                  "Zero Warping or Swelling",
                  "GPSP Lock-Formed Edges",
                  "Honeycomb / Rockwool Core",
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
                  href="#specs"
                  className="inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/20 px-6 py-3 text-sm font-bold uppercase tracking-wider transition-colors rounded-sm"
                >
                  <span>Technical Specs</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-lg overflow-hidden border-2 border-white/10 bg-slate-900 shadow-2xl p-3">
                <div className="relative aspect-[4/5] w-full rounded overflow-hidden bg-slate-800">
                  <Image
                    src="/images/steel-doors-wooden-finish.jpg"
                    alt="Dorprime Steel Doors with Wooden Finish"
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
              Engineered Security
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647]">
              Why Choose Wood Finish Steel Doors?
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

      {/* 3. TEXTURE SAMPLES */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Catalog Textures
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647]">
              Available Wood Textures (DPC Series)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {woodTextures.map((tex, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-lg p-5 shadow-xs">
                <span className="inline-block bg-[#001647] text-white text-xs font-bold px-2.5 py-1 rounded-xs mb-2">
                  {tex.code}
                </span>
                <h3 className="text-base font-bold text-[#001647] mb-1">{tex.name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{tex.desc}</p>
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
              Wood Finish Metal Door Specifications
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
                Request Quote for Wood Finish Steel Doors
              </h2>
            </div>

            {isSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded p-6 text-center text-emerald-800 space-y-2">
                <CheckCircle2 className="h-8 w-8 text-emerald-600 mx-auto" />
                <h3 className="text-base font-bold">Inquiry Sent Successfully!</h3>
                <p className="text-xs text-emerald-700">Our architectural door specialist will reach out with sample swatches and quotes.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajiv Kapoor"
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
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Company / Builder / Architect</label>
                    <input
                      type="text"
                      placeholder="e.g. DLF / Godrej Properties"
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
                      placeholder="rajiv@properties.com"
                      value={formData.emailAddress}
                      onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#B00201] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Wood Grain Texture</label>
                    <select
                      value={formData.texture}
                      onChange={(e) => setFormData({ ...formData, texture: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#B00201] outline-none"
                    >
                      <option>DPC-201 Golden Teakwood</option>
                      <option>DPC-202 Classic Walnut</option>
                      <option>DPC-203 Mahogany Dark</option>
                      <option>DPC-204 Natural Oak / Ash</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Core Infill</label>
                    <select
                      value={formData.coreInfill}
                      onChange={(e) => setFormData({ ...formData, coreInfill: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#B00201] outline-none"
                    >
                      <option>Honeycomb Core (Standard)</option>
                      <option>Rockwool Infill (Fire & Thermal Insulation)</option>
                      <option>PUF Insulation Core</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Dimensions, Quantities & Project City</label>
                  <textarea
                    rows={3}
                    placeholder="Enter opening sizes, quantities, site location..."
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
