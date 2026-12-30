"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ShieldCheck, 
  Flame, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  Mail, 
  Sparkles, 
  Check, 
  Clock, 
  Award, 
  Factory, 
  Wrench, 
  ChevronRight,
  Send,
  Building2,
  Box,
  Eye,
  Lock,
  Compass,
  SlidersHorizontal,
  HelpCircle
} from "lucide-react";

export default function FireHoseCabinetsPage() {
  // Form submission state
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    companyName: "",
    emailAddress: "",
    cabinetType: "Fire Hose Cabinet (Complete Unit)",
    mountingType: "Recessed / Flush Mount",
    material: "Galvanized Iron (GI) Sheet",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeSpecTab, setActiveSpecTab] = useState<"standard" | "heavyDuty">("standard");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  // 6 Quick Performance Highlights
  const performancePills = [
    { label: "Durable Steel Build", icon: ShieldCheck },
    { label: "Instant Emergency Access", icon: Flame },
    { label: "Glass Inspection Panel", icon: Eye },
    { label: "Secure Cam Locking", icon: Lock },
    { label: "Organized Equipment Storage", icon: Box },
    { label: "Rust & Corrosion Resistant", icon: Award },
  ];

  // 4 Key Features (From Pacific Fire Controls)
  const keyFeatures = [
    {
      number: "01",
      title: "Robust Construction",
      desc: "Manufactured using high-grade Mild Steel, Galvanized Iron (GI), or Stainless Steel (SS 304/316), providing immense structural rigidity, impact resistance, and extended service life.",
    },
    {
      number: "02",
      title: "Corrosion Resistant Finish",
      desc: "Finished with pure polyester powder coating in high-visibility Fire Red (RAL 3000) or brushed stainless steel, ensuring resistance against moisture, humidity, and aggressive ambient chemicals.",
    },
    {
      number: "03",
      title: "Easy Accessibility",
      desc: "Designed with user-friendly 180° swing doors and crystal-clear vision panels, allowing building occupants and fire responders quick, unobstructed access to hoses and nozzles during emergencies.",
    },
    {
      number: "04",
      title: "Multiple Mounting Options",
      desc: "Engineered in wall-mounted (surface), semi-recessed, and fully recessed configurations to seamlessly match architectural lobby layouts, stairwells, and industrial plant walls.",
    },
  ];

  // Types of FHC
  const fhcTypes = [
    {
      id: "single-door-fhc",
      title: "Single Door Fire Hose Cabinet",
      badge: "Standard Hose Reel Unit",
      image: "/products/fire-hose-cabinets/fire-hose-box.webp",
      desc: "Compact heavy-gauge steel cabinet engineered to accommodate standard swinging fire hose reels, branch pipes, and nozzles. Ideal for corridor walls, staircases, and residential towers.",
      specs: [
        "Sheet: 1.0mm – 1.6mm GI / MS / SS",
        "Mounting: Surface or Recessed",
        "Door: Single Leaf with Clear Inspection Glass",
        "Finish: Pure Polyester Signal Red (RAL 3000)",
      ],
    },
    {
      id: "double-door-fhc",
      title: "Double Door Fire Hose Cabinet",
      badge: "Dual Compartment Assembly",
      image: "/products/fire-hose-cabinets/fire-hose-box.webp",
      desc: "Heavy-duty dual-compartment enclosure engineered to house a swinging hose reel in the upper section and fire extinguishers / landing valves in the lower section for complete firefighting readiness.",
      specs: [
        "Compartments: Dual Independent Sections",
        "Capacity: Hose Reel + 2 Extinguishers + Valve",
        "Latching: Keyed Cam Lock or Break-Glass Latch",
        "Standards: Conforming to IS 3844 & NBC 2016",
      ],
    },
  ];

  // Specifications Data
  const standardSpecs = [
    { label: "Material Options", value: "Mild Steel (MS) / Galvanized Iron (GI) / Stainless Steel (SS 304 & 316)" },
    { label: "Body Sheet Thickness", value: "0.8mm / 1.0mm / 1.2mm" },
    { label: "Shutter Sheet Thickness", value: "0.8mm / 1.0mm / 1.2mm" },
    { label: "Core / Shutter Construction", value: "Single Sheet Reinforced / Double Skin Hollow Metal" },
    { label: "Frame Section", value: "90mm X 45mm precision roll-formed profile" },
    { label: "Protective Surface Finish", value: "Pure Polyester Powder Coated (RAL 3000 Signal Red) / SS Hairline" },
    { label: "Inspection Glass Panel", value: "4mm Clear Float Glass / 5mm Toughened Safety Glass" },
    { label: "Mounting Style", value: "Surface Wall Mounted / Semi-Recessed / Recessed into masonry" },
    { label: "Locking & Latching", value: "Cam key lock / Break glass emergency key box / Push knob" },
    { label: "Signage & Labeling", value: "Screen printed 'FIRE HOSE' in English & Hindi with reflective graphics" },
    { label: "Compliance Standards", value: "Conforming to IS 3844, NBC 2016 Part 4 & NFPA 14 standards" },
  ];

  const heavyDutySpecs = [
    { label: "Material Grade", value: "Stainless Steel 304 / 316 Marine Grade or 1.6mm Heavy GI" },
    { label: "Body Sheet Thickness", value: "1.6mm heavy-gauge industrial grade" },
    { label: "Shutter Construction", value: "1.6mm reinforced door leaf with internal box stiffeners" },
    { label: "Internal Compartments", value: "Separate dual compartments for Hose Reel + Extinguisher / Landing Valve" },
    { label: "Frame Section", value: "100mm X 50mm heavy channel structure" },
    { label: "Finish Coating", value: "80-100 microns oven-baked anti-corrosive polyurethane coating" },
    { label: "Glass & Beading", value: "6mm Wired Fire Glass or Toughened glass with fire-retardant gasket" },
    { label: "Hardware & Hinges", value: "Heavy-duty SS 304 continuous piano hinge welded securely" },
    { label: "Locking Mechanism", value: "Dual lever master keyed lock with stainless steel cam" },
    { label: "Ideal Installations", value: "Chemical refineries, offshore platforms, metro stations & IT parks" },
    { label: "Compliance Standards", value: "IS 3844, NBC 2016, ISO 9001:2015, CE certified fabrication" },
  ];

  // Advantages (from Pacific Fire Controls)
  const advantages = [
    {
      title: "Quick Access During Emergencies",
      desc: "Engineered for instantaneous opening, enabling first responders and security personnel to deploy hoses and valves within seconds without jamming or delay.",
      icon: Flame,
    },
    {
      title: "Protects Critical Fire Equipment",
      desc: "Safely encloses high-pressure hoses, swinging reels, branch nozzles, and landing valves from dust, vandalism, chemical vapours, and physical impacts.",
      icon: ShieldCheck,
    },
    {
      title: "Enhances Fire Safety Compliance",
      desc: "Fully complies with National Building Code (NBC 2016 Part 4) and IS 3844 requirements for commercial, industrial, and high-rise developments across India.",
      icon: Award,
    },
    {
      title: "Durable & Strong Build",
      desc: "Manufactured from prime tested steel sheets with welded seam construction, providing uncompromising durability and rigidity under tough conditions.",
      icon: Factory,
    },
    {
      title: "Organized Equipment Storage",
      desc: "Keeps hoses coiled properly, nozzles docked, and landing valves clear, preventing tangles and ensuring fast inspection during statutory audits.",
      icon: Box,
    },
    {
      title: "Low Maintenance & Long Life",
      desc: "High-grade 7-tank pre-treatment and electrostatic powder coating prevent rust formation, minimizing lifetime maintenance costs.",
      icon: Wrench,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* 1. HERO BANNER SECTION */}
      <section className="relative bg-[#001647] text-white pt-32 pb-20 overflow-hidden">
        {/* Background Subtle Gradient & Accents */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#001647] via-[#051c52] to-[#001647] opacity-95" />
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-[#FE5F01]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-[#B00201]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center space-x-2 text-xs text-slate-300 mb-6 uppercase tracking-wider font-semibold">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <Link href="/#products" className="hover:text-white transition-colors">Products</Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <span className="text-[#FE5F01]">Fire Hose Cabinets</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
                <Flame className="h-4 w-4 text-[#FE5F01]" />
                <span>IS 3844 & NBC 2016 Compliant Fabrication</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Engineered Fire Hose Cabinets
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Precision-manufactured fire hose cabinets designed for safe equipment storage, instantaneous emergency access, and robust physical protection in commercial offices, industrial plants, and high-rise towers.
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
                  <span>Technical Specs</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-lg overflow-hidden border-2 border-white/10 bg-gradient-to-b from-white/5 to-white/0 shadow-2xl p-3">
                <div className="relative aspect-[16/11] w-full rounded overflow-hidden bg-slate-900/50">
                  <Image
                    src="/products/fire-hose-cabinets/fhc-hero-banner.jpg"
                    alt="Dorprime Fire Hose Cabinets Production"
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001647]/80 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="bg-[#B00201] px-2.5 py-1 font-bold uppercase tracking-wider">
                      Heavy-Gauge GI / SS
                    </span>
                    <span className="bg-black/60 backdrop-blur-sm px-2.5 py-1 font-semibold">
                      Powder Coated RAL 3000
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4 KEY FEATURES SECTION (Pacific Fire Controls Core Features) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Architectural Fire Safety
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Key Features of Dorprime Fire Hose Cabinets
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Manufactured under strict ISO-certified engineering protocols to ensure immediate fire responsiveness, long-term durability, and structural elegance.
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
                <div className="mt-4 h-0.5 w-12 bg-[#FE5F01] group-hover:w-full transition-all duration-300" />
              </div>
            ))}
          </div>

          {/* Detailed Engineering Diagram Card */}
          <div className="mt-14 bg-slate-50 border border-slate-200 rounded-lg p-6 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-block bg-[#001647] text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1">
                  Dimensional Engineering
                </span>
                <h3 className="text-xl font-bold text-[#001647]">
                  Precision Fit for Every Wall Cavity
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Every cabinet is fabricated using CNC turret punching and automated press-brake bending to ensure seamless 90° corners, airtight perimeter rubber beading, and flawless latch engagement.
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#B00201] shrink-0" />
                    <span>Double fold safety edges preventing cuts during rapid deployment</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#B00201] shrink-0" />
                    <span>Concealed or piano-type hinges tested for 50,000 opening cycles</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#B00201] shrink-0" />
                    <span>Knockout conduit openings for electrical alarm sensor integration</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-7 relative h-72 sm:h-80 w-full rounded overflow-hidden bg-white border border-slate-200">
                <Image
                  src="/products/fire-hose-cabinets/fhc-features-diagram.png"
                  alt="Fire Hose Cabinet Engineering Features Diagram"
                  fill
                  className="object-contain p-4"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TYPES OF FHC (Interactive Showcase) */}
      <section className="py-20 bg-slate-100 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Product Configurations
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Types of Fire Hose Cabinets (FHC)
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Available in single-door swinging hose reel designs and heavy-duty double-door dual compartment enclosures.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {fhcTypes.map((type) => (
              <div
                key={type.id}
                className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Product Image Header */}
                <div className="relative aspect-[4/3] w-full bg-slate-50 border-b border-slate-100 flex items-center justify-center p-6">
                  <Image
                    src={type.image}
                    alt={type.title}
                    fill
                    className="object-contain p-4 transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-[#001647] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-xs">
                    {type.badge}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <h3 className="text-xl font-bold text-[#001647] mb-2">
                      {type.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                      {type.desc}
                    </p>

                    <div className="border-t border-slate-100 pt-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                        Key Specifications:
                      </span>
                      <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
                        {type.specs.map((spec, i) => (
                          <div key={i} className="flex items-center gap-1.5 bg-slate-50 p-2 rounded border border-slate-200/60">
                            <Check className="h-3.5 w-3.5 text-[#B00201] shrink-0" />
                            <span className="truncate">{spec}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <a
                      href="#quote-form"
                      onClick={() => setFormData({ ...formData, cabinetType: type.title })}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#001647] hover:bg-[#B00201] text-white py-2.5 px-4 text-xs font-bold uppercase tracking-wider transition-colors rounded-xs"
                    >
                      <span>Inquire About This Model</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Full-width Installation Showcase Strip */}
          <div className="mt-14 relative w-full h-40 sm:h-56 rounded-lg overflow-hidden border border-slate-300 shadow-md">
            <Image
              src="/products/fire-hose-cabinets/fhc-showcase-strip.png"
              alt="Fire Hose Cabinets Site Installations Showcase"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#001647]/90 via-[#001647]/50 to-transparent flex items-center px-6 sm:px-12">
              <div className="max-w-md text-white space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#FED3AD]">
                  Field Proven Protection
                </span>
                <h4 className="text-lg sm:text-xl font-extrabold tracking-tight">
                  Over 40,000+ FHC Units Installed Across India
                </h4>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Trusted by top tier IT parks, pharma plants, real-estate conglomerates, and hospital healthcare facilities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TECHNICAL SPECIFICATIONS TABLE */}
      <section id="specs" className="py-20 bg-white border-b border-slate-200 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Technical Compliance
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Specifications of Fire Hose Cabinets
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Engineered to meet and exceed national fire safety norms. Review complete dimensional and material parameters below.
            </p>
          </div>

          {/* Spec Tabs */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-slate-100 p-1 rounded-sm border border-slate-200">
              <button
                onClick={() => setActiveSpecTab("standard")}
                className={`px-5 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all rounded-xs ${
                  activeSpecTab === "standard"
                    ? "bg-[#001647] text-white shadow-sm"
                    : "text-slate-600 hover:text-[#001647]"
                }`}
              >
                Standard Commercial FHC (IS 3844)
              </button>
              <button
                onClick={() => setActiveSpecTab("heavyDuty")}
                className={`px-5 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all rounded-xs ${
                  activeSpecTab === "heavyDuty"
                    ? "bg-[#001647] text-white shadow-sm"
                    : "text-slate-600 hover:text-[#001647]"
                }`}
              >
                Heavy-Duty Industrial / SS 316
              </button>
            </div>
          </div>

          {/* Specifications Table */}
          <div className="max-w-4xl mx-auto overflow-hidden rounded-md border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#001647] text-white text-xs font-bold uppercase tracking-wider">
                  <th className="py-3.5 px-6 border-b border-[#001647] w-1/3">Specification Parameter</th>
                  <th className="py-3.5 px-6 border-b border-[#001647]">Technical Details & Options</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                {(activeSpecTab === "standard" ? standardSpecs : heavyDutySpecs).map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-white hover:bg-slate-50/80" : "bg-slate-50/60 hover:bg-slate-50"}>
                    <td className="py-3.5 px-6 font-bold text-[#001647]">{row.label}</td>
                    <td className="py-3.5 px-6 text-slate-700">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. 6 ADVANTAGES SECTION (Pacific Fire Controls Verified Content) */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B00201]">
              Operational Value
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Advantages of Dorprime Fire Hose Cabinets
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Fire hose cabinets are designed to ensure safe storage, quick accessibility, and protection of fire-fighting equipment. They play a crucial role in improving emergency response efficiency and maintaining organized fire safety systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((adv, idx) => {
              const IconComp = adv.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 p-6 rounded-md shadow-sm hover:border-[#B00201] transition-all hover:shadow-md space-y-3"
                >
                  <div className="h-10 w-10 rounded-sm bg-[#B00201]/10 text-[#B00201] flex items-center justify-center font-bold">
                    <IconComp className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#001647]">
                    {adv.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {adv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE DORPRIME / STATS */}
      <section className="py-16 bg-[#001647] text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FE5F01]">
                Plant Scale & Quality
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Why Choose Dorprime for Fire Hose Cabinets?
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                As a direct plant manufacturer, we fabricate custom dimensional enclosures matching exact wall niches, architectural finishes, and statutory project tenders with prompt pan-India dispatch.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              <div className="bg-white/5 border border-white/10 p-5 rounded-md">
                <span className="block text-2xl sm:text-3xl font-black text-[#FE5F01]">37+</span>
                <span className="text-[11px] font-medium text-slate-300 uppercase tracking-wider mt-1 block">Years Experience</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-5 rounded-md">
                <span className="block text-2xl sm:text-3xl font-black text-white">5,64,000+</span>
                <span className="text-[11px] font-medium text-slate-300 uppercase tracking-wider mt-1 block">Doors & Units</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-5 rounded-md">
                <span className="block text-2xl sm:text-3xl font-black text-[#FE5F01]">2,500+</span>
                <span className="text-[11px] font-medium text-slate-300 uppercase tracking-wider mt-1 block">Satisfied Clients</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-5 rounded-md">
                <span className="block text-2xl sm:text-3xl font-black text-white">100%</span>
                <span className="text-[11px] font-medium text-slate-300 uppercase tracking-wider mt-1 block">Tested Standards</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TALK TO OUR EXPERTS / INQUIRY FORM */}
      <section id="quote-form" className="py-20 bg-slate-100 scroll-mt-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="bg-white rounded-lg border border-slate-200 shadow-xl p-8 sm:p-12">
            <div className="text-center max-w-xl mx-auto mb-10">
              <div className="inline-flex items-center gap-1.5 bg-[#B00201]/10 text-[#B00201] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                <Flame className="h-3.5 w-3.5" />
                <span>Immediate Project Quotation</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#001647] tracking-tight">
                Talk to Our Fire Safety Experts
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600">
                Get technical consultation, shop drawings, custom sizing, and direct factory pricing for your project.
              </p>
            </div>

            {isSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-md p-8 text-center space-y-4">
                <div className="h-12 w-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-emerald-900">Inquiry Received Successfully!</h3>
                <p className="text-xs sm:text-sm text-emerald-700 max-w-md mx-auto">
                  Thank you, <span className="font-bold">{formData.fullName}</span>. Our engineering sales team will reach out within 2 business hours with technical data sheets and quote.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 inline-flex items-center text-xs font-bold text-[#001647] hover:underline"
                >
                  Submit Another Inquiry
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
                      placeholder="e.g. Rajesh Sharma"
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
                      Company / Contractor Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Apex Infra Pvt Ltd"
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
                      placeholder="rajesh@apexinfra.com"
                      value={formData.emailAddress}
                      onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Cabinet Type
                    </label>
                    <select
                      value={formData.cabinetType}
                      onChange={(e) => setFormData({ ...formData, cabinetType: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    >
                      <option>Single Door Fire Hose Cabinet</option>
                      <option>Double Door Fire Hose Cabinet (Hose Reel + Extinguisher)</option>
                      <option>Recessed / Flush Mount Fire Hose Cabinet</option>
                      <option>Custom Architectural Dimension FHC</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Material Option
                    </label>
                    <select
                      value={formData.material}
                      onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    >
                      <option>Galvanized Iron (GI) Sheet - Powder Coated</option>
                      <option>Mild Steel (MS) - Powder Coated RAL 3000</option>
                      <option>Stainless Steel 304 - Brushed Hairline</option>
                      <option>Stainless Steel 316 - Marine Grade</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Project Location, Quantity & Special Requirements
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Specify project site location, approximate number of cabinets, mounting style (surface / recessed), and dimensional preferences..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <div className="text-xs text-slate-500">
                    Direct Plant Line: <a href="tel:+911204015151" className="font-bold text-[#001647] whitespace-nowrap hover:text-[#B00201]">+91 1204015151</a> / <a href="tel:+919661228176" className="font-bold text-[#001647] whitespace-nowrap hover:text-[#B00201]">+91 9661228176</a>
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
