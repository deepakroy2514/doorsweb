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
  Clock,
  Check,
  Phone,
  Mail,
  Zap,
  Activity,
  Maximize2
} from "lucide-react";

export default function LeadLinedDoorsPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    companyName: "",
    emailAddress: "",
    doorType: "Metal Lead Lined Door (Single Leaf)",
    leadThickness: "2.0 mm Lead Equivalency (Pb)",
    applicationType: "Hospital X-Ray / CT Scan Suite",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeMaterialTab, setActiveMaterialTab] = useState<"metal" | "wooden">("metal");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const performancePills = [
    { label: "1.0mm - 3.0mm+ Lead Sheet", icon: Zap },
    { label: "High-Grade GI & Hardwood", icon: ShieldCheck },
    { label: "Effective Radiation Shielding", icon: Activity },
    { label: "AERB & Safety Compliant", icon: Award },
    { label: "Overlap Joint Protection", icon: Layers },
    { label: "Lead Glass Vision Panel", icon: Maximize2 },
  ];

  const keyFeatures = [
    {
      number: "01",
      title: "Certified Radiation Protection",
      desc: "Lined with high-purity chemical lead sheeting (conforming to IS 7312) to attenuate scatter radiation, gamma rays, and high-energy X-rays in diagnostic and therapy rooms.",
    },
    {
      number: "02",
      title: "Heavy-Duty Reinforced Structure",
      desc: "Because lead adds substantial weight (up to 150kg+ per leaf), our doors feature internally gusseted steel skeletons or solid hardwood cores with heavy pivots to eliminate leaf sag.",
    },
    {
      number: "03",
      title: "Uniform Lead Lining",
      desc: "Lead sheets are cold-rolled and hydraulic-pressed continuously across the entire door leaf, eliminating voids, air bubbles, or seam thinnings where radiation could escape.",
    },
    {
      number: "04",
      title: "Leak-Proof Overlap Joints",
      desc: "Features precision lead-lined door frames and interlocking lead astragals that overlap the frame and wall joints, ensuring zero radiation leakage through gaps or latch cutouts.",
    },
  ];

  const doorTypes = [
    {
      id: "metal-lead-lined",
      title: "Metal Lead Lined Door",
      badge: "Hospitals & High-Duty Radiology",
      image: "/images/lead-lined-door.jpg",
      desc: "Constructed with 1.6mm heavy galvanized steel skin enclosing bonded 1.5mm–3mm pure lead sheeting and rigid mineral wool core. Designed for intense hospital traffic, CT suites, and linear accelerators.",
      specs: [
        "Leaf Thickness: 45mm – 55mm",
        "Lead Shielding: 1mm to 3mm+ Pb",
        "Material: Heavy GI / SS 304",
        "Hardware: Heavy SS Pivots / Continuous Hinge",
      ],
    },
    {
      id: "wooden-lead-lined",
      title: "Wooden Lead Lined Door",
      badge: "Clinics & Diagnostic Centres",
      image: "/images/lead-lined-door.jpg",
      desc: "Engineered solid core timber leaf with internal lead sheet core sandwiched between solid hardwood stiles and decorative architectural laminates or natural wood veneers.",
      specs: [
        "Leaf Thickness: 40mm – 50mm",
        "Wood Type: Kiln-Seasoned Hardwood",
        "Finish: High-Pressure Laminate / Veneer",
        "Standards: AERB & IS 2202 Compliance",
      ],
    },
  ];

  const metalSpecs = [
    { label: "Door Leaf Thickness", value: "45mm / 50mm / 55mm Heavy-Duty Profile" },
    { label: "Lead Shielding Thickness", value: "1.0mm / 1.5mm / 2.0mm / 2.5mm / 3.0mm Lead Equivalency (Pb)" },
    { label: "Skin Sheet Thickness", value: "1.6mm Galvanized Steel (GI) / 1.5mm Stainless Steel 304" },
    { label: "Frame Section & Rebate", value: "100mm X 65mm / 125mm X 65mm with internal lead lining" },
    { label: "Core Construction", value: "Pure Chemical Lead Sheet + High-Density Rockwool (96 kg/m³)" },
    { label: "Overlap & Astragals", value: "Full-height lead-lined overlapping astragal on double doors" },
    { label: "Vision Glass Option", value: "Shielded Radiation Lead Glass (equiv. 2.0mm Pb) with lead frame" },
    { label: "Hinges & Hanging Hardware", value: "Heavy-Duty Ball Bearing SS Hinges or Continuous Gear Hinges" },
    { label: "Statutory Standards", value: "Atomic Energy Regulatory Board (AERB), BARC & NBC Guidelines" },
  ];

  const woodenSpecs = [
    { label: "Door Leaf Thickness", value: "40mm / 45mm / 50mm Solid Core Timber" },
    { label: "Core Shielding", value: "Continuous 99.9% pure rolled lead sheet bonded inside wood core" },
    { label: "Timber Species", value: "Seasoned Hardwood Red Meranti / 2nd Class Ivory Teakwood" },
    { label: "Frame Section", value: "100mm X 50mm / 110mm X 65mm lead-lined wooden/steel frame" },
    { label: "Decorative Finish", value: "1.0mm High-Pressure Laminate / Natural Architectural Wood Veneer" },
    { label: "Edge Banding Detail", value: "Hardwood lipping around all four edges concealing lead sheet" },
    { label: "Radiation Vision Window", value: "Lead glass vision lite with lead-lined hardwood glazing beads" },
    { label: "Recommended Hardware", value: "Heavy-duty offset pivots or 4-knuckle architectural SS hinges" },
    { label: "Compliance & Approvals", value: "AERB Diagnostic Radiology Safety Codes & IS 2202" },
  ];

  const advantages = [
    {
      title: "Uncompromising Radiation Protection",
      desc: "Employs high-density chemical lead sheets that effectively stop ionizing radiation (X-rays, gamma rays, fluoroscopy scatter), safeguarding medical personnel and visitors.",
      icon: Zap,
    },
    {
      title: "Creates a Secure Working Environment",
      desc: "Allows radiology suites, mammography rooms, and CT scan rooms to operate without concern of ambient radiation escaping into adjacent waiting lobbies or corridors.",
      icon: ShieldCheck,
    },
    {
      title: "Mandatory Regulatory Compliance",
      desc: "Fabricated to satisfy Atomic Energy Regulatory Board (AERB) and BARC radiation safety norms, guaranteeing approval during diagnostic center licensing audits.",
      icon: Award,
    },
    {
      title: "Extreme Structural Rigidity",
      desc: "Designed with heavy-gauge steel framework and specialized load-bearing hardware that support high lead weights without racking, sagging, or jamming over time.",
      icon: Factory,
    },
    {
      title: "Customizable Shielding Gauges",
      desc: "Lead thicknesses are customized from 1.0mm to 3.5mm+ based on your medical physicist's room shielding calculations and specific radiology equipment output.",
      icon: Activity,
    },
    {
      title: "Low Maintenance & Smooth Duty Cycles",
      desc: "Equipped with precision roller latches, heavy door closers, and high-load pivots for effortless push/pull operation by healthcare staff with minimal lifetime servicing.",
      icon: Wrench,
    },
  ];

  const applications = [
    { name: "Hospital Radiology & Imaging Suites", desc: "X-ray rooms, CT scan suites, OPG dental imaging, and fluoroscopy rooms" },
    { name: "Cath Labs & Angiography Rooms", desc: "Interventional cardiology procedure rooms with continuous radiation output" },
    { name: "Oncology & Radiotherapy Centers", desc: "Brachytherapy suites, linear accelerator control rooms, and PET-CT corridors" },
    { name: "Nuclear Medicine Facilities", desc: "Radioisotope storage vaults, hot labs, and radiopharmaceutical preparation rooms" },
    { name: "Industrial Non-Destructive Testing (NDT)", desc: "Radiographic inspection bays in aerospace, defense, and welding testing labs" },
    { name: "Veterinary Diagnostic Clinics", desc: "Small and large animal digital radiography examination enclosures" },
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
            <span className="text-[#FE5F01]">Lead Lined Doors</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
                <Zap className="h-4 w-4 text-[#FE5F01]" />
                <span>AERB & BARC Compliant Radiation Shielding</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Lead Lined Doors — Radiation Shielding for X-Ray, CT & Cath Labs
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Precision-manufactured radiation shielding doors engineered with pure chemical lead sheet cores. Designed to block X-rays and gamma radiation in hospitals, diagnostic centers, and industrial testing facilities while maintaining fire integrity.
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
                    src="/images/lead-lined-door.jpg"
                    alt="Dorprime Lead Lined Door Radiation Shielding"
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001647]/90 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="bg-[#B00201] px-2.5 py-1 font-bold uppercase tracking-wider">
                      Up to 3.5mm Pb Shielding
                    </span>
                    <span className="bg-black/60 backdrop-blur-sm px-2.5 py-1 font-semibold">
                      AERB Safety Certified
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
              Radiation Protection Technology
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Key Features of Dorprime Lead Lined Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Engineered with unbroken high-density lead lining to deliver complete radiation protection without compromising durability or smooth architectural finishes.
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
              Material Variants
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Types of Lead Lined Radiation Shielding Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Available in both heavy-duty metal steel and architectural wooden configurations for hospitals, private clinics, and industrial facilities.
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
              Engineering Specifications
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Specifications of Lead Lined Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Configured strictly according to medical physicist recommendations and Atomic Energy Regulatory Board shielding formulas.
            </p>

            <div className="flex justify-center gap-3 mt-6">
              <button
                onClick={() => setActiveMaterialTab("metal")}
                className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-xs transition-all cursor-pointer ${
                  activeMaterialTab === "metal"
                    ? "bg-[#001647] text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Metal Lead Lined Door (GI / SS)
              </button>
              <button
                onClick={() => setActiveMaterialTab("wooden")}
                className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-xs transition-all cursor-pointer ${
                  activeMaterialTab === "wooden"
                    ? "bg-[#001647] text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Wooden Lead Lined Door (Timber / Laminate)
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
                {(activeMaterialTab === "metal" ? metalSpecs : woodenSpecs).map((row, i) => (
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
              Radiation Safety Benefits
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Advantages of Dorprime Lead Lined Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Lead lined doors are essential for environments where radiation protection is critical, such as hospitals, diagnostic centers, and industrial radiology facilities. Built with continuous lead lining and leak-proof overlapping joints.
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
              Medical & Nuclear Installations
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Applications of Radiation Shielding Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Engineered for oncology wards, radiology departments, catheterization laboratories, and non-destructive testing bunkers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {applications.map((app, i) => (
              <div
                key={i}
                className="border border-slate-200 p-5 rounded hover:border-[#FE5F01] transition-all bg-slate-50"
              >
                <div className="flex items-center gap-2 mb-2 text-[#001647]">
                  <Activity className="h-4 w-4 text-[#FE5F01]" />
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
                Specialized Engineering
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Why Healthcare Systems Trust Dorprime Lead Lined Doors
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Dorprime precision-engineers lead lined doors with hydraulic vacuum bonding to ensure absolute uniform lead density with zero radiation pinholes or sagging under continuous hospital duty.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "100% Certified Radiation Shielding conforming to AERB Safety Guidelines",
                  "99.9% Pure Cold-Rolled Lead Sheet (IS 7312 / ASTM B749 Standard)",
                  "Over 2,64,000+ Precision Architectural Doors Supplied Nationwide",
                  "Overlapping Lead Joint Details for Frame Jambs, Vision Panels & Keyholes",
                  "Both Steel GI/SS and Kiln-Seasoned Hardwood Architectural Configurations",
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
                <span className="block text-3xl sm:text-4xl font-black text-[#FE5F01] mb-1">3.0mm+</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Max Lead Gauge</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded text-center">
                <span className="block text-3xl sm:text-4xl font-black text-white mb-1">AERB</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Radiation Norms</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded text-center">
                <span className="block text-3xl sm:text-4xl font-black text-white mb-1">Zero</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Radiation Leakage</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded text-center">
                <span className="block text-3xl sm:text-4xl font-black text-[#FE5F01] mb-1">100%</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">X-Ray Tested</span>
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
                Radiation Protection Desk
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647]">
                Request Technical Proposal for Lead Lined Doors
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600">
                Provide your lead thickness requirements, opening dimensions, or floor plans. Our radiation engineering team will deliver shop drawings, lead glass specs, and pricing within 24 hours.
              </p>
            </div>

            {isSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded p-6 text-center text-emerald-800 space-y-3">
                <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold">Inquiry Received Successfully!</h3>
                <p className="text-xs sm:text-sm text-emerald-700">
                  Thank you for your lead-lined door inquiry. A specialized medical shielding engineer will reach out to you with submittals and quote details.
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
                      placeholder="e.g. Dr. Alok Mathur"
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
                      Hospital / Clinic / Contractor Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Fortis Hospital / Medanta Diagnostics"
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
                      placeholder="alok@fortishealthcare.com"
                      value={formData.emailAddress}
                      onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Door Construction
                    </label>
                    <select
                      value={formData.doorType}
                      onChange={(e) => setFormData({ ...formData, doorType: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    >
                      <option>Metal Lead Lined Door (Single Leaf)</option>
                      <option>Metal Lead Lined Door (Double Leaf)</option>
                      <option>Wooden Lead Lined Door (Laminate Finish)</option>
                      <option>Wooden Lead Lined Door (Natural Veneer)</option>
                      <option>Sliding Automatic Hermetic Lead Lined Door</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Required Lead Thickness (Pb)
                    </label>
                    <select
                      value={formData.leadThickness}
                      onChange={(e) => setFormData({ ...formData, leadThickness: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    >
                      <option>1.0 mm Lead Equivalency (General Dental / OPG)</option>
                      <option>1.5 mm Lead Equivalency (Standard X-Ray Room)</option>
                      <option>2.0 mm Lead Equivalency (Standard CT Scan / Cath Lab)</option>
                      <option>2.5 mm Lead Equivalency (High-kVp CT / Fluoroscopy)</option>
                      <option>3.0 mm+ Lead Equivalency (Heavy Radiotherapy / Oncology)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Opening Dimensions, Lead Glass Requirements & Site Location
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Specify masonry opening width x height, wall thickness, lead glass vision window size, handle/lock preferences, and project site city..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <div className="text-xs text-slate-500">
                    Radiation Engineering Desk: <a href="tel:+911204015151" className="font-bold text-[#001647] whitespace-nowrap hover:text-[#B00201]">+91 1204015151</a> / <a href="tel:+919661228176" className="font-bold text-[#001647] whitespace-nowrap hover:text-[#B00201]">+91 9661228176</a>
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
