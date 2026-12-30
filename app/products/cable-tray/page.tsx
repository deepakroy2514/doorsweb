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
  Factory, 
  Wrench, 
  Building2, 
  Box, 
  Phone, 
  Check
} from "lucide-react";

export default function CableTrayPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    companyName: "",
    emailAddress: "",
    trayType: "Perforated Cable Tray",
    finish: "Hot Dip Galvanized (GI)",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const keyFeatures = [
    {
      title: "High Strength & Durability",
      desc: "Manufactured from precision heavy-gauge steel sheets capable of supporting high cable loads without deflecting.",
    },
    {
      title: "Corrosion Resistant Finish",
      desc: "Treated with hot-dip galvanizing, pre-galvanizing, or epoxy powder coating for indoor and outdoor environments.",
    },
    {
      title: "Versatile Sizes & Thicknesses",
      desc: "Available in widths from 50mm to 1000mm and sheet thicknesses from 1.2mm to 3.0mm to meet exact electrical BOQs.",
    },
    {
      title: "Easy Installation & Routing",
      desc: "Modular design with matching bends, tees, cross junctions, reducers, and coupler plates for rapid assembly.",
    },
  ];

  const trayTypes = [
    {
      name: "Perforated Cable Trays",
      badge: "Standard Commercial & Industrial",
      desc: "Uniform perforated pattern provides continuous ventilation, efficient heat dissipation, and versatile fastening slots for cable ties.",
      specs: ["Width: 50mm - 900mm", "Depth: 25mm - 100mm", "Thickness: 1.2mm - 2.5mm", "Finish: Pre-GI / Hot Dip GI"],
    },
    {
      name: "Ladder Type Cable Trays",
      badge: "Heavy Power & Utility Cables",
      desc: "Built with two longitudinal side channels connected by individual rungs for high-capacity heavy power feeder cables.",
      specs: ["Width: 150mm - 1000mm", "Rung Spacing: 250mm - 300mm", "Load: Extra Heavy Duty", "Finish: Hot Dip Galvanized"],
    },
    {
      name: "Slotted Angle Storage Racks",
      badge: "Industrial & Warehouse Storage",
      desc: "Manufactured with precision high-grade steel angles for warehouses, records rooms, and spare parts storage.",
      specs: ["Capacity: Up to 200kg per shelf", "Customizable Shelves", "Boltless or Bolted Assembly", "Powder Coated Finish"],
    },
  ];

  const specs = [
    { label: "Material Options", value: "Mild Steel (MS) / Pre-Galvanized (GI) / Stainless Steel (SS 304/316)" },
    { label: "Sheet Thickness", value: "1.2mm, 1.6mm, 2.0mm, 2.5mm, 3.0mm" },
    { label: "Standard Length", value: "2.5 Meters / 3.0 Meters per section" },
    { label: "Protective Finishes", value: "Hot-Dip Galvanized to IS 2629 / Pre-GI / Epoxy Polyester Powder Coated" },
    { label: "Accessories Available", value: "Horizontal Bends (90°/45°), Vertical Inside/Outside Bends, Tees, Reducers, Couplers" },
    { label: "Standards & Compliance", value: "IS 1079 / IS 2062 / IS 277 & NEMA Standards" },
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
            <span className="text-[#FE5F01]">Cable Trays & Angle Racks</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
                <Layers className="h-4 w-4 text-[#FE5F01]" />
                <span>Heavy-Duty Electrical Cable Management</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                High-Strength Cable Trays & Industrial Storage Racks
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Our high-quality cable trays are manufactured using advanced CNC punching and bending machinery, ensuring exceptional strength, durability, and precise dimensions. Designed to provide safe, organized cable management for industrial, commercial, and infrastructure projects.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                {[
                  "High Strength & Durability",
                  "Corrosion Resistant Finish",
                  "Various Sizes & Gauges",
                  "Easy Installation",
                  "Perforated & Ladder Types",
                  "Industrial Angle Racks",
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
                <div className="relative aspect-[4/3] w-full rounded overflow-hidden bg-slate-800">
                  <Image
                    src="/images/cable-tray.jpg"
                    alt="Dorprime Cable Tray and Angle Racks"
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

      {/* 2. KEY FEATURES & ADVANTAGES */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Engineered Quality
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647]">
              Key Features of Dorprime Cable Trays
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

      {/* 3. PRODUCT TYPES */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Configurations
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647]">
              Types of Cable Trays & Racks
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trayTypes.map((type, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between shadow-xs">
                <div>
                  <span className="inline-block bg-[#001647] text-white text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider rounded-xs mb-3">
                    {type.badge}
                  </span>
                  <h3 className="text-lg font-bold text-[#001647] mb-2">{type.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{type.desc}</p>
                  
                  <div className="bg-slate-50 p-3 rounded border border-slate-100 mb-6">
                    <ul className="space-y-1 text-xs text-slate-700">
                      {type.specs.map((s, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <Check className="h-3 w-3 text-[#FE5F01]" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <a
                  href="#quote-form"
                  className="inline-flex items-center justify-center gap-2 bg-[#001647] hover:bg-[#FE5F01] text-white py-2 px-4 text-xs font-bold uppercase tracking-wider rounded-xs transition-colors"
                >
                  <span>Inquire Now</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SPECIFICATIONS TABLE */}
      <section id="specs" className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Technical Specifications
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647]">
              Cable Tray Manufacturing Specifications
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
                Request Cable Tray & Angle Rack Quote
              </h2>
            </div>

            {isSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded p-6 text-center text-emerald-800 space-y-2">
                <CheckCircle2 className="h-8 w-8 text-emerald-600 mx-auto" />
                <h3 className="text-base font-bold">Inquiry Sent Successfully!</h3>
                <p className="text-xs text-emerald-700">Our electrical cable tray sales desk will share product specs and bulk price lists shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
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
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Company / Contractor Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Sterling Electricals"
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
                      placeholder="ramesh@sterling.com"
                      value={formData.emailAddress}
                      onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#B00201] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Product Type</label>
                    <select
                      value={formData.trayType}
                      onChange={(e) => setFormData({ ...formData, trayType: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#B00201] outline-none"
                    >
                      <option>Perforated Cable Tray</option>
                      <option>Ladder Type Cable Tray</option>
                      <option>Slotted Angle Storage Rack</option>
                      <option>Cable Tray Bends & Accessories</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Finish / Material</label>
                    <select
                      value={formData.finish}
                      onChange={(e) => setFormData({ ...formData, finish: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#B00201] outline-none"
                    >
                      <option>Hot Dip Galvanized (GI)</option>
                      <option>Pre-Galvanized (Pre-GI)</option>
                      <option>Powder Coated Finish</option>
                      <option>Stainless Steel 304</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Sizes (Width x Depth), Quantities & Site City</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. 300x50mm Perforated (500 meters), 600x100mm Ladder (200 meters), project in Noida..."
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
