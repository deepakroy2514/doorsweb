"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ShieldCheck, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  Building2, 
  Award, 
  Factory, 
  Wrench, 
  ChevronRight,
  Send,
  Sparkles,
  Droplets,
  Home,
  Check,
  Phone,
  Mail,
  Box
} from "lucide-react";

export default function FlushDoorPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    companyName: "",
    emailAddress: "",
    doorType: "Solid Core Flush Door (Laminate Finish)",
    thickness: "35mm Standard Thickness",
    coreType: "Solid Timber Blockboard Core (BWP Grade)",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeFinishTab, setActiveFinishTab] = useState<"laminate" | "veneer">("laminate");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const performancePills = [
    { label: "Solid & Tubular Core", icon: Layers },
    { label: "Premium Laminate & Veneer", icon: Sparkles },
    { label: "Moisture Resistant (IS 2202)", icon: Droplets },
    { label: "High Dimensional Stability", icon: ShieldCheck },
    { label: "Aesthetic Planar Design", icon: Home },
    { label: "Low Lifetime Maintenance", icon: Wrench },
  ];

  const keyFeatures = [
    {
      number: "01",
      title: "Premium Core Construction",
      desc: "Manufactured using kiln-seasoned hardwood timber stiles and rails with solid blockboard or engineered core, providing exceptional screw holding strength and durability.",
    },
    {
      number: "02",
      title: "Architectural & Elegant Finishes",
      desc: "Available in premium high-pressure laminates, natural decorative wood veneers, and smooth prep-coat painted surfaces that blend with contemporary luxury interiors.",
    },
    {
      number: "03",
      title: "Strong & Warp-Resistant Core",
      desc: "Built with balanced cross-band veneers and pressurized hot bonding that eliminate bowing, twisting, and seasonal shrinkage in varying Indian climates.",
    },
    {
      number: "04",
      title: "Moisture & Termite Resistant",
      desc: "Vacuum-pressure impregnated with chemical preservatives against borer/termite attacks and bonded with Boiling Water Proof (BWP) synthetic resin adhesives.",
    },
  ];

  const doorTypes = [
    {
      id: "solid-core",
      title: "Solid Core Flush Door",
      badge: "Commercial Buildings & Hotels",
      image: "/images/flush-door.jpg",
      desc: "Heavy, solid wood blockboard core flush door offering superior acoustic deadening, impact strength, and security for hotel guest rooms, offices, and luxury apartments.",
      specs: [
        "Thickness: 35mm / 40mm / 45mm",
        "Core: Solid Hardwood Blockboard",
        "Bonding: BWP Synthetic Resin (IS 848)",
        "Standards: Conforming to IS 2202 Part 1",
      ],
    },
    {
      id: "decorative-flush",
      title: "Decorative Laminate & Veneer Flush Door",
      badge: "Luxury Residential & Suites",
      image: "/images/flush-door.jpg",
      desc: "Factory-pressed with 1.0mm decorative laminates or exotic natural wood veneers with matching solid wood edge lipping, delivering a ready-to-hang designer entrance.",
      specs: [
        "Finishes: High-Pressure Laminate / Veneer",
        "Edge: Hardwood Concealed Lipping",
        "Maintenance: Scratch & Stain Resistant",
        "Warranty: Termite & Delamination Proof",
      ],
    },
  ];

  const laminateSpecs = [
    { label: "Door Classification", value: "Decorative High-Pressure Laminated Flush Door" },
    { label: "Available Thicknesses", value: "30mm / 35mm / 40mm / 45mm" },
    { label: "Internal Core Structure", value: "Kiln-Dried Hardwood Battens / Solid Blockboard Core" },
    { label: "Face Material", value: "1.0mm High-Pressure Decorative Laminate on both sides" },
    { label: "Frame Material & Size", value: "Seasoned Hardwood / Red Meranti Frame (120mm X 70mm)" },
    { label: "Adhesive & Bonding", value: "Phenol Formaldehyde (BWP Grade) under high hydraulic pressure" },
    { label: "Edge Lipping Detail", value: "Concealed matching PVC / solid hardwood perimeter lipping" },
    { label: "Hardware Compatibility", value: "Mortise lock, magnetic latch, concealed hinges & door closers" },
    { label: "Standard Certification", value: "IS 2202 (Part 1): 1999 & IS 1659 Standards" },
  ];

  const veneerSpecs = [
    { label: "Door Classification", value: "Natural Architectural Wood Veneered Flush Door" },
    { label: "Thickness Options", value: "35mm / 40mm / 45mm / 50mm" },
    { label: "Internal Core Structure", value: "Selected Seasoned Timber Core with Zero Internal Voids" },
    { label: "Surface Veneer Species", value: "Teak, American Walnut, Oak, Ash or Smoked Eucalyptus" },
    { label: "Surface Finish Polish", value: "Polyurethane (PU) Matte / Satin Polish / Polyester High-Gloss" },
    { label: "Frame Construction", value: "120mm X 70mm First-Class Teakwood / Engineered Wood Frame" },
    { label: "Treatment", value: "Vacuum Pressure Chemical Impregnation (anti-termite & anti-borer)" },
    { label: "Recommended Use", value: "Executive suites, high-end residential villas & 5-star hospitality" },
    { label: "Standard Certification", value: "IS 2202 (Part 2) & ISO 9001:2015 Precision Standards" },
  ];

  const advantages = [
    {
      title: "Contemporary Minimalist Aesthetics",
      desc: "Smooth, perfectly planar surface provides a sleek, uninterrupted architectural look that complements both minimalist modern interiors and traditional decor.",
      icon: Home,
    },
    {
      title: "Exceptional Structural Stability",
      desc: "Engineered solid core construction prevents warping, bowing, or seasonal twisting, ensuring flawless door swing and latch alignment over decades.",
      icon: ShieldCheck,
    },
    {
      title: "Low Maintenance & Stain Resistant",
      desc: "Factory-cured laminate and veneer protective coatings resist scratches, fingerprints, and domestic cleaning agents, requiring only a simple damp wipe.",
      icon: Wrench,
    },
    {
      title: "Boiling Water Proof (BWP) Bonding",
      desc: "Manufactured with high-grade synthetic phenol adhesives that prevent delamination, bubble formation, or swelling even in high-humidity coastal zones.",
      icon: Droplets,
    },
    {
      title: "Superior Sound Dampening",
      desc: "The dense solid core naturally insulates against airborne room chatter and hallway noise, creating quiet, private bedrooms and executive offices.",
      icon: Layers,
    },
    {
      title: "High Hardware Retention",
      desc: "Solid timber perimeter stiles and reinforced lock rail blocks provide secure anchoring for heavy mortise handles, security locks, and door closers.",
      icon: Award,
    },
  ];

  const applications = [
    { name: "Luxury High-Rise Apartments", desc: "Internal bedroom doors, study rooms, and utility spaces" },
    { name: "5-Star Hotels & Hospitality Suites", desc: "Guest room entrances, connecting suite doors, and bathroom vestibules" },
    { name: "Commercial Office Interiors", desc: "Executive cabins, conference rooms, and private telephone booths" },
    { name: "Educational Institutions & Dorms", desc: "Classroom doors, faculty offices, and hostel accommodation" },
    { name: "Healthcare & Clinic Consultation Rooms", desc: "Doctor consulting rooms, examination suites, and private cabins" },
    { name: "Bespoke Residential Villas", desc: "Custom height grand internal entrance doors and dressing room suites" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* 1. HERO BANNER SECTION */}
      <section className="relative bg-[#001647] text-white pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#001647] via-[#051c52] to-[#001647] opacity-95" />
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-[#FE5F01]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-[#B00201]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center space-x-2 text-xs text-slate-300 mb-6 uppercase tracking-wider font-semibold">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <Link href="/products" className="hover:text-white transition-colors">Products</Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <span className="text-[#FE5F01]">Flush Door</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
                <Layers className="h-4 w-4 text-[#FE5F01]" />
                <span>IS 2202 Certified Precision Engineered Timber</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Architectural Flush Doors — Solid Core & Designer Finishes
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Versatile, premium-engineered flush doors crafted for residential, commercial, and hospitality interiors. Manufactured using kiln-seasoned hardwood timber cores with premium decorative laminates or natural veneers for long-term dimensional stability.
              </p>

              {/* Performance Badges Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                {performancePills.map((pill, idx) => {
                  const IconComp = pill.icon;
                  return (
                    <div key={idx} className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-2 rounded-sm text-xs font-medium text-slate-200">
                      <IconComp className="h-3.5 w-3.5 text-[#FE5F01] shrink-0" />
                      <span className="truncate">{pill.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href="#quote-form"
                  className="inline-flex items-center gap-2 bg-[#B00201] hover:bg-[#840000] text-white px-6 py-3 text-sm font-bold uppercase tracking-wider transition-all shadow-lg hover:shadow-[#B00201]/30 rounded-sm"
                >
                  <span>Request Custom Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#specs"
                  className="inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/20 px-6 py-3 text-sm font-bold uppercase tracking-wider transition-colors rounded-sm"
                >
                  <span>Technical Specifications</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-lg overflow-hidden border-2 border-white/10 bg-gradient-to-b from-white/5 to-white/0 shadow-2xl p-3">
                <div className="relative aspect-[4/5] w-full rounded overflow-hidden bg-slate-900/50">
                  <Image
                    src="/images/flush-door.jpg"
                    alt="Dorprime Premium Flush Door"
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001647]/90 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="bg-[#B00201] px-2.5 py-1 font-bold uppercase tracking-wider">
                      BWP Grade Resin
                    </span>
                    <span className="bg-black/60 backdrop-blur-sm px-2.5 py-1 font-semibold">
                      IS 2202 Certified
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY FEATURES SECTION */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Engineered Wood Technology
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Key Features of Dorprime Flush Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Crafted to deliver exceptional dimensional stability, high-end surface finishes, and dependable performance for modern interior architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {keyFeatures.map((feat) => (
              <div
                key={feat.number}
                className="relative bg-slate-50 border border-slate-200/80 p-6 rounded-md hover:border-[#FE5F01] transition-all hover:shadow-lg group"
              >
                <span className="text-3xl font-black text-[#B00201]/25 group-hover:text-[#B00201] transition-colors block mb-4">
                  {feat.number}
                </span>
                <h3 className="text-lg font-bold text-[#001647] mb-2 group-hover:text-[#B00201] transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRODUCT TYPES SHOWCASE */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Architectural Variants
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Types of Architectural Flush Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Supplied in single and double leaf configurations with customizable veneers, laminates, and vision lites.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {doorTypes.map((door) => (
              <div
                key={door.id}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative h-64 sm:h-72 w-full bg-slate-100">
                  <Image
                    src={door.image}
                    alt={door.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-[#001647] text-white text-[11px] font-bold px-3 py-1 uppercase tracking-wider rounded-xs">
                    {door.badge}
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#001647] mb-2">
                      {door.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                      {door.desc}
                    </p>

                    <div className="bg-slate-50 p-4 rounded border border-slate-200 mb-6">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                        Technical Highlights:
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 font-medium">
                        {door.specs.map((spec, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#B00201] shrink-0" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <a
                    href="#quote-form"
                    className="inline-flex items-center justify-center gap-2 bg-[#001647] hover:bg-[#FE5F01] text-white py-2.5 px-4 text-xs font-bold uppercase tracking-wider transition-colors rounded-xs"
                  >
                    <span>Inquire for This Model</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TECHNICAL SPECIFICATIONS TABLE */}
      <section id="specs" className="py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Technical Data
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Specifications of Flush Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Conforming to IS 2202 (Part 1 & 2) Wooden Flush Door Shutters standards.
            </p>

            <div className="flex justify-center gap-3 mt-6">
              <button
                onClick={() => setActiveFinishTab("laminate")}
                className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-xs transition-all cursor-pointer ${
                  activeFinishTab === "laminate"
                    ? "bg-[#001647] text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                High-Pressure Laminate Finish
              </button>
              <button
                onClick={() => setActiveFinishTab("veneer")}
                className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-xs transition-all cursor-pointer ${
                  activeFinishTab === "veneer"
                    ? "bg-[#001647] text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Natural Wood Veneer Finish
              </button>
            </div>
          </div>

          <div className="max-w-4xl mx-auto overflow-hidden border border-slate-200 rounded-lg shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#001647] text-white">
                  <th className="py-3.5 px-6 font-bold uppercase tracking-wider w-1/3">
                    Parameter / Component
                  </th>
                  <th className="py-3.5 px-6 font-bold uppercase tracking-wider">
                    Engineering Specification
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {(activeFinishTab === "laminate" ? laminateSpecs : veneerSpecs).map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-6 font-semibold text-[#001647]">
                      {row.label}
                    </td>
                    <td className="py-3.5 px-6 text-slate-700">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. ADVANTAGES SECTION */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Architectural Advantages
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Advantages of Dorprime Flush Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Flush doors offer the perfect balance of durability, aesthetics, and everyday functionality. Designed for modern residential, hospitality, and corporate spaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((adv, idx) => {
              const IconComp = adv.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 p-6 rounded-md hover:border-[#B00201] transition-all hover:shadow-md flex flex-col justify-between"
                >
                  <div>
                    <div className="h-10 w-10 bg-red-50 text-[#B00201] rounded flex items-center justify-center mb-4">
                      <IconComp className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#001647] mb-2">
                      {adv.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {adv.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. APPLICATIONS & ENVIRONMENTS */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Interior Deployments
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Ideal Applications for Flush Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Specified across luxury residences, multi-tower apartment complexes, commercial offices, and hotel suites.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {applications.map((app, i) => (
              <div
                key={i}
                className="border border-slate-200 p-5 rounded hover:border-[#FE5F01] transition-all bg-slate-50"
              >
                <div className="flex items-center gap-2 mb-2 text-[#001647]">
                  <Home className="h-4 w-4 text-[#FE5F01]" />
                  <h3 className="text-sm font-bold">{app.name}</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {app.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE DORPRIME SECTION */}
      <section className="py-20 bg-[#001647] text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FE5F01]">
                Woodcraft Excellence
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Why Developers & Interior Designers Choose Dorprime
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Dorprime utilizes computerized calibration sanding, computerized hot press bonding, and automated edge-banding to produce flush doors with zero telegraphing and lifelong planar flatness.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "Manufactured strictly conforming to IS 2202 (Part 1 & 2) standards",
                  "100% Kiln-Seasoned Hardwood with vacuum preservative chemical treatment",
                  "Over 2,64,000+ Precision Architectural Doors Supplied across India",
                  "Custom Finishes including Decorative Laminates, Natural Veneers & PU Polish",
                  "Turnkey Solutions with matching wooden/steel frames and architectural hardware",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#FE5F01] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 p-6 rounded text-center">
                <span className="block text-3xl sm:text-4xl font-black text-[#FE5F01] mb-1">IS 2202</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Quality Mark</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded text-center">
                <span className="block text-3xl sm:text-4xl font-black text-white mb-1">BWP</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Resin Grade</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded text-center">
                <span className="block text-3xl sm:text-4xl font-black text-white mb-1">45mm</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Max Thickness</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded text-center">
                <span className="block text-3xl sm:text-4xl font-black text-[#FE5F01] mb-1">100%</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Termite Proof</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. INTERACTIVE QUOTE REQUEST FORM */}
      <section id="quote-form" className="py-20 bg-slate-100">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="bg-white rounded-lg border border-slate-200 shadow-xl p-8 sm:p-12">
            <div className="text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
                Interior Project Estimates
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647]">
                Request Technical Proposal for Flush Doors
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600">
                Submit your door schedule, quantities, and preferred finishes. Our architectural estimator will provide complete rate analysis, material samples, and delivery timelines within 24 hours.
              </p>
            </div>

            {isSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded p-6 text-center text-emerald-800 space-y-3">
                <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold">Inquiry Received Successfully!</h3>
                <p className="text-xs sm:text-sm text-emerald-700">
                  Thank you for your inquiry. Our interior wood doors estimator will review your schedule and reach out directly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 inline-flex items-center text-xs font-bold text-emerald-900 underline hover:no-underline cursor-pointer"
                >
                  Submit another project request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Neha Singhania"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Company / Architect / Builder Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Studio Vista Architecture / Oberoi Realty"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="neha@studiovista.com"
                      value={formData.emailAddress}
                      onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Flush Door Type & Finish
                    </label>
                    <select
                      value={formData.doorType}
                      onChange={(e) => setFormData({ ...formData, doorType: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    >
                      <option>Solid Core Flush Door (Laminate Finish)</option>
                      <option>Solid Core Flush Door (Natural Wood Veneer)</option>
                      <option>Commercial Grade Painted Flush Door</option>
                      <option>Tubular Core Flush Door (Lightweight)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Door Thickness
                    </label>
                    <select
                      value={formData.thickness}
                      onChange={(e) => setFormData({ ...formData, thickness: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    >
                      <option>30mm (Light Residential)</option>
                      <option>35mm (Standard Residential & Office)</option>
                      <option>40mm (Heavy-Duty Commercial / Hospitality)</option>
                      <option>45mm (Grand Architectural Entrance)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Door Quantities, Custom Dimensions & Hardware Requirements
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Enter opening sizes (e.g. 900x2100mm, 1000x2400mm), approximate quantity, veneer shade/laminate code, and project delivery city..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <div className="text-xs text-slate-500">
                    Wood Doors Desk: <a href="tel:+911204015151" className="font-bold text-[#001647] whitespace-nowrap hover:text-[#B00201]">+91 1204015151</a> / <a href="tel:+919661228176" className="font-bold text-[#001647] whitespace-nowrap hover:text-[#B00201]">+91 9661228176</a>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#B00201] hover:bg-[#840000] text-white px-8 py-3 text-xs font-bold uppercase tracking-wider transition-all shadow-md rounded-xs cursor-pointer"
                  >
                    <span>Submit Inquiry</span>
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
