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
  Lock, 
  Home, 
  Building2, 
  Box, 
  Sparkles, 
  Wrench, 
  Check 
} from "lucide-react";

export default function SteelAlmirahPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    companyName: "",
    emailAddress: "",
    modelType: "Executive Double Door Steel Almirah",
    finish: "Dual Tone Powder Coated Grey & White",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const keyFeatures = [
    {
      title: "Sturdy Steel Construction",
      desc: "Built with high-grade CRCA steel sheets for long-lasting structural strength, resistance against forced entry, and lifetime durability.",
    },
    {
      title: "Spacious & Organised Storage",
      desc: "Thoughtfully configured internal layouts with adjustable storage shelves, hanging wardrobe rails, secret lockers, and drawer units.",
    },
    {
      title: "Anti-Rust Powder Coated Finish",
      desc: "7-tank phosphating and electrostatic pure polyester powder coating protects against corrosion, scratches, and peeling.",
    },
    {
      title: "Multi-Lever Security Locking",
      desc: "Equipped with precision brass multi-lever locks, reinforced door bolt mechanisms, and duplicate high-security keys.",
    },
  ];

  const models = [
    {
      name: "Classic Home Steel Almirah",
      badge: "Residential Wardrobe",
      desc: "Full-height steel wardrobe with internal hanging rod, full-length mirror, secret jewel locker, and deep clothes storage shelves.",
      specs: ["Height: 78 Inches (6.5 ft)", "Width: 36 - 40 Inches", "Depth: 19 - 21 Inches", "Internal Security Locker"],
    },
    {
      name: "Office & Institutional Cupboard",
      badge: "Offices & Universities",
      desc: "Heavy-duty 4-shelf file storage almirah engineered for binders, legal document archives, office equipment, and tool storage.",
      specs: ["4 Adjustable Heavy Shelves", "Load: 70kg per shelf", "Reinforced Locking Bars", "Dual Tone Finish"],
    },
    {
      name: "Industrial Locker & Angle Storage",
      badge: "Factories & Staff Quarters",
      desc: "Multi-compartment personal lockers and heavy angle racks for staff rooms, changing rooms, and industrial workshop tools.",
      specs: ["Individual Cam Lockers", "Ventilation Louvers", "Name Plate Holders", "Master Key System"],
    },
  ];

  const specs = [
    { label: "Material Grade", value: "Prime Cold Rolled Close Annealed (CRCA) / Galvanized Iron Steel" },
    { label: "Sheet Thickness", value: "0.8mm / 1.0mm / 1.2mm Heavy-Gauge Body & Doors" },
    { label: "Locking System", value: "Multi-lever Deadlock with 3-Way Shooting Bolts & Brass Keys" },
    { label: "Surface Finish", value: "Oven-Baked Electrostatic Powder Coating (Texture Grey, Dual Tone, Beige)" },
    { label: "Internal Components", value: "Adjustable Shelves, Internal Safety Locker, Mirror Panel, Tie Bar, Secret Compartment" },
    { label: "Target Applications", value: "Homes, Executive Offices, Hospitals, Universities, Hotels, Industrial Plants" },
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
            <span className="text-[#FE5F01]">Steel Almirah</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
                <ShieldCheck className="h-4 w-4 text-[#FE5F01]" />
                <span>Stronger Storage for a Better Tomorrow</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Premium Steel Almirahs & Secure Storage Cabinets
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Secure Spaces. Organised Lives. Built with high-grade steel sheets and precision locking mechanisms, Dorprime steel almirahs provide unmatched strength, spacious internal organisation, and elegant powder-coated finishes for homes, offices, and institutions.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                {[
                  "Sturdy Steel Construction",
                  "Spacious Organized Storage",
                  "Rust-Proof Powder Finish",
                  "Multi-Lever Deadlocks",
                  "Modern Color Options",
                  "Internal Safety Locker",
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
                    src="/images/almirah.jpg"
                    alt="Dorprime Premium Steel Almirah"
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
              Engineered Storage
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647]">
              Key Features of Dorprime Steel Almirahs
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

      {/* 3. PRODUCT MODELS */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Configurations
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647]">
              Available Storage Models
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {models.map((mod, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between shadow-xs">
                <div>
                  <span className="inline-block bg-[#001647] text-white text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider rounded-xs mb-3">
                    {mod.badge}
                  </span>
                  <h3 className="text-lg font-bold text-[#001647] mb-2">{mod.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{mod.desc}</p>
                  
                  <div className="bg-slate-50 p-3 rounded border border-slate-100 mb-6">
                    <ul className="space-y-1 text-xs text-slate-700">
                      {mod.specs.map((s, i) => (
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

      {/* 4. TECHNICAL SPECIFICATIONS */}
      <section id="specs" className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Technical Specifications
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647]">
              Steel Almirah Engineering Data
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
                Order Inquiries
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#001647]">
                Request Steel Almirah Quote & Catalog
              </h2>
            </div>

            {isSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded p-6 text-center text-emerald-800 space-y-2">
                <CheckCircle2 className="h-8 w-8 text-emerald-600 mx-auto" />
                <h3 className="text-base font-bold">Inquiry Sent Successfully!</h3>
                <p className="text-xs text-emerald-700">Our storage solutions consultant will share the complete price list and color options shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anjali Sharma"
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
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Organization / Home</label>
                    <input
                      type="text"
                      placeholder="e.g. Residential / Corporate Office"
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
                      placeholder="anjali@gmail.com"
                      value={formData.emailAddress}
                      onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#B00201] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Almirah Model</label>
                    <select
                      value={formData.modelType}
                      onChange={(e) => setFormData({ ...formData, modelType: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#B00201] outline-none"
                    >
                      <option>Classic Home Wardrobe (with Mirror & Locker)</option>
                      <option>Office 4-Shelf Document Almirah</option>
                      <option>Multi-Locker Staff Storage Unit</option>
                      <option>Custom Industrial Storage Cabinet</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Preferred Finish</label>
                    <select
                      value={formData.finish}
                      onChange={(e) => setFormData({ ...formData, finish: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#B00201] outline-none"
                    >
                      <option>Dual Tone Powder Coated (Grey & White)</option>
                      <option>Classic Texture Olive / Grey</option>
                      <option>Premium Royal Walnut Wooden Grain</option>
                      <option>Matte Jet Black</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">Quantity, Delivery Location & Specific Requirements</label>
                  <textarea
                    rows={3}
                    placeholder="State number of units, dimensions required, delivery city..."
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
