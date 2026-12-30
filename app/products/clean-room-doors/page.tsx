"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ShieldCheck, 
  Sparkles, 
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
  Wind,
  Droplets,
  Activity
} from "lucide-react";

export default function CleanRoomDoorsPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    companyName: "",
    emailAddress: "",
    doorType: "Single Leaf Clean Room Door",
    materialFinish: "Powder Coated Galvanized Iron (GI)",
    cleanroomClass: "ISO 7 / Class 10,000 (GMP Grade C)",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeConfigTab, setActiveConfigTab] = useState<"single" | "double">("single");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const performancePills = [
    { label: "Airtight Pressure Sealing", icon: Wind },
    { label: "High-Grade GI & SS 304", icon: ShieldCheck },
    { label: "Smooth Flush Finish", icon: Sparkles },
    { label: "Mineral Wool / Honeycomb Core", icon: Layers },
    { label: "Chemical Wash Resistant", icon: Droplets },
    { label: "GMP & ISO 14644 Compliant", icon: Award },
  ];

  const keyFeatures = [
    {
      number: "01",
      title: "Airtight Sealing System",
      desc: "Engineered with four-sided medical-grade EPDM and silicone compression gaskets to preserve positive or negative room differential pressures and eliminate air leakage.",
    },
    {
      number: "02",
      title: "Hygienic & Smooth Surface",
      desc: "Completely non-porous and ultra-smooth electrostatic coating prevents microbial growth, resists harsh cleaning disinfectants (chlorine/IPA), and allows effortless wipedown.",
    },
    {
      number: "03",
      title: "Durable Metal Construction",
      desc: "Fabricated with corrosion-resistant galvanized iron (GI) or surgical-grade SS 304 sheet steel, ensuring high structural integrity and longevity under constant hospital duty.",
    },
    {
      number: "04",
      title: "Flush & Seamless Design",
      desc: "Features coplanar door frame and leaf joints with flush-integrated double-glazed vision panels, eradicating dust-collecting ledges and particulate buildup.",
    },
  ];

  const doorTypes = [
    {
      id: "single-cleanroom",
      title: "Single Leaf Clean Room Door",
      badge: "Airlocks & Laboratory Entryways",
      image: "/images/clean-room-door.jpg",
      desc: "Precision airtight single swing door equipped with automatic drop seal, concealed heavy-duty hinges, and flush glass viewing panel. Ideal for personnel airlocks, gowning areas, and pharma packaging bays.",
      specs: [
        "Leaf Thickness: 46mm",
        "Sheet: 0.8mm Leaf / 1.2mm Frame",
        "Sealing: 4-Side Airtight Gaskets",
        "Compliance: ISO 14644 & cGMP",
      ],
    },
    {
      id: "double-cleanroom",
      title: "Double Leaf Clean Room Door",
      badge: "Material Airlocks & Equipment Corridors",
      image: "/images/clean-room-door.jpg",
      desc: "Wide-span double leaf airtight cleanroom door system designed for equipment movement, raw material transfer corridors, and large manufacturing processing halls.",
      specs: [
        "Leaf Thickness: 46mm",
        "Core: High-Density Rockwool / Honeycomb",
        "Hardware: Interlocking System Ready",
        "Standards: IS 3614:2021 & GMP Grade A-D",
      ],
    },
  ];

  const singleSpecs = [
    { label: "Door Leaf Thickness", value: "46mm Flush Double Skin Construction" },
    { label: "Metal Sheet Gauge", value: "0.8mm Galvanized Iron (GI) Leaf / 1.2mm Frame (or SS 304)" },
    { label: "Internal Core Material", value: "High-density Rockwool Infill / Aluminum Honeycomb" },
    { label: "Frame Section Dimensions", value: "100mm X 57mm / 60mm X 60mm / 50mm X 60mm Flush Rebate" },
    { label: "Vision Glass Specification", value: "Double Glazed Flush Vision Glass with Silica Gel Desiccant" },
    { label: "Perimeter Sealing", value: "Continuous EPDM Gasket + Heavy Automatic Bottom Drop Seal" },
    { label: "Surface Coating", value: "Pure Polyester Antimicrobial Powder Coating (RAL 9010 / 9002)" },
    { label: "Airlock Interlocking", value: "Compatible with Electronic Access Control & PLC Interlocks" },
    { label: "Regulatory Compliance", value: "IS 3614:2021, cGMP, FDA, ISO 14644-1 (Class 1 to 10,000)" },
  ];

  const doubleSpecs = [
    { label: "Door Leaf Thickness", value: "46mm Heavy Industrial Cleanroom Profile" },
    { label: "Frame & Sheet Construction", value: "1.2mm Frame / 0.8mm-1.0mm Leaf (GI or Surgical SS 304)" },
    { label: "Meeting Stile Detail", value: "Airtight Astragal with Dual Silicone Compression Seals" },
    { label: "Internal Insulation", value: "Bonded Fire-Retardant Honeycomb / Rockwool (96 kg/m³)" },
    { label: "Vision Panel", value: "Double-Glazed Toughened Flush Glass with Beveled Border" },
    { label: "Hinges & Hardware", value: "SS 304 Concealed Lift-Off Hinges / Heavy Ball Bearing Hinges" },
    { label: "Threshold Detail", value: "Flush Bottom with Heavy-Duty Automatic Drop Down Seal" },
    { label: "Finish Options", value: "Antibacterial Powder Coated (60-80 Microns) or SS 304 Hairline" },
    { label: "Testing & Standards", value: "IS 3614:2021, Schedule M, US FDA & EU cGMP Compliance" },
  ];

  const advantages = [
    {
      title: "Eliminates Contamination & Airborne Particles",
      desc: "Forms an airtight micro-barrier that prevents airborne particulate ingress, bacterial spores, and cross-contamination between controlled sterile zones.",
      icon: ShieldCheck,
    },
    {
      title: "Maintains Pressure Differentials",
      desc: "Engineered specifically to hold static and dynamic pressure cascades (15 Pa to 45 Pa) across airlocks and manufacturing suites without air leakage.",
      icon: Wind,
    },
    {
      title: "Superior Sterile Cleanability",
      desc: "Completely seamless flush surfaces eliminate dirt-trapping crevices, enabling fast wipe-downs and resisting alcohol, hydrogen peroxide, and disinfectant washes.",
      icon: Sparkles,
    },
    {
      title: "Corrosion & Chemical Resistant",
      desc: "Fabricated from electro-galvanized zinc steel or surgical grade SS 304, ensuring zero rust or degradation even in wet, high-humidity sterile areas.",
      icon: Droplets,
    },
    {
      title: "Supports Global GMP & ISO Compliance",
      desc: "Fully complies with ISO 14644, WHO-GMP, and US FDA requirements, simplifying regulatory audits and validation protocols for pharmaceutical plants.",
      icon: Award,
    },
    {
      title: "Low Maintenance & Operational Longevity",
      desc: "High-cycle concealed hardware and precision-balanced leaf construction withstand thousands of daily sterile room opening cycles with zero sagging.",
      icon: Wrench,
    },
  ];

  const applications = [
    { name: "Pharmaceutical Manufacturing Plants", desc: "Sterile filling suites, formulation halls, and API manufacturing areas" },
    { name: "Hospitals & Healthcare Facilities", desc: "Modular Operating Theaters (OTs), ICU isolation wards, and CSSD units" },
    { name: "Diagnostic & Bio-Safety Laboratories", desc: "BSL-2 / BSL-3 labs, microbiology suites, and pathology test areas" },
    { name: "Semiconductor & Microelectronics Fabs", desc: "Cleanroom Class 100 to Class 10,000 chip and circuit assembly rooms" },
    { name: "Food, Beverage & Dairy Processing", desc: "Aseptic packaging zones, brewing suites, and QA inspection labs" },
    { name: "Cosmetics & Medical Device Assembly", desc: "Controlled atmosphere packaging and sterile pouch sealing lines" },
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
            <span className="text-[#FE5F01]">Clean Room Doors</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
                <Activity className="h-4 w-4 text-[#FE5F01]" />
                <span>GMP Grade A-D & ISO 14644 Certified Engineering</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Airtight Clean Room Doors for Pharma, Hospitals & Labs
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Precision-engineered clean room doors manufactured to maintain controlled sterile environments by preventing cross-contamination, air leakage, and pressure differential drops. Constructed with seamless GI or SS 304 and antibacterial finishes.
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
                    src="/images/clean-room-door.jpg"
                    alt="Dorprime Clean Room Door Installation"
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001647]/90 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="bg-[#B00201] px-2.5 py-1 font-bold uppercase tracking-wider">
                      Flush Coplanar Finish
                    </span>
                    <span className="bg-black/60 backdrop-blur-sm px-2.5 py-1 font-semibold">
                      IS 3614:2021 & cGMP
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
              Controlled Environment Technology
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Key Features of Dorprime Clean Room Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Precision manufacturing protocols ensure zero particulate shed, seamless flush detailing, and airtight pressure containment for sterile operations.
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
              Engineered Models
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Types of Clean Room Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Configured for personnel gowning airlocks, sterile processing halls, and material pass-through corridors.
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
              Technical Specifications
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Engineering Data of Clean Room Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Manufactured as per IS 3614:2021 and international cGMP / ISO 14644 cleanroom engineering benchmarks.
            </p>

            <div className="flex justify-center gap-3 mt-6">
              <button
                onClick={() => setActiveConfigTab("single")}
                className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-xs transition-all cursor-pointer ${
                  activeConfigTab === "single"
                    ? "bg-[#001647] text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Single Leaf Cleanroom Door
              </button>
              <button
                onClick={() => setActiveConfigTab("double")}
                className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-xs transition-all cursor-pointer ${
                  activeConfigTab === "double"
                    ? "bg-[#001647] text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Double Leaf Cleanroom Door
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
                {(activeConfigTab === "single" ? singleSpecs : doubleSpecs).map((row, i) => (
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
              Hygiene & Containment
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Advantages of Dorprime Clean Room Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Clean room doors are designed to maintain controlled environments by preventing contamination, ensuring airtight performance, and supporting stringent hygiene standards across sensitive industries.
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
              Sterile Environments
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Ideal Applications for Clean Room Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Widely specified in pharmaceutical formulations, biotech clean suites, healthcare surgical wards, and high-precision electronics facilities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {applications.map((app, i) => (
              <div
                key={i}
                className="border border-slate-200 p-5 rounded hover:border-[#FE5F01] transition-all bg-slate-50"
              >
                <div className="flex items-center gap-2 mb-2 text-[#001647]">
                  <Building2 className="h-4 w-4 text-[#FE5F01]" />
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
                Manufacturing Precision
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Why Healthcare & Biotech Leaders Choose Dorprime
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Dorprime Clean Room Doors are manufactured for high-performance environments, ensuring hygiene, durability, airtight sealing, and long-term operational reliability in mission-critical facilities.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "100% Certified Cleanroom Fabrication compliant with IS 3614:2021 & cGMP",
                  "Over 2,64,000+ Engineered Doors Supplied across India and globally",
                  "Certified Rockwool & Honeycomb Infill for High Acoustic & Thermal Stability",
                  "Flush Double-Glazed View Panels with Anti-Fog Silica Gel Moisture Absorbers",
                  "Complete Airlock Interlock, Access Control & Panic Exit Hardware Integration",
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
                <span className="block text-3xl sm:text-4xl font-black text-[#FE5F01] mb-1">46mm</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Flush Leaf Profile</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded text-center">
                <span className="block text-3xl sm:text-4xl font-black text-white mb-1">ISO 14644</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Cleanroom Standard</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded text-center">
                <span className="block text-3xl sm:text-4xl font-black text-white mb-1">SS 304 / GI</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Material Options</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded text-center">
                <span className="block text-3xl sm:text-4xl font-black text-[#FE5F01] mb-1">0%</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Air Leakage Tolerance</span>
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
                Cleanroom Engineering Desk
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647]">
                Request Technical Proposal for Clean Room Doors
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600">
                Share your cleanroom layout, opening dimensions, or BOQ schedule. Our technical team will return submittals, interlocking logic diagrams, and quotation within 24 hours.
              </p>
            </div>

            {isSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded p-6 text-center text-emerald-800 space-y-3">
                <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold">Inquiry Received Successfully!</h3>
                <p className="text-xs sm:text-sm text-emerald-700">
                  Thank you for your cleanroom inquiry. A specialized biotech & healthcare doors engineer will contact you shortly with drawings and pricing.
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
                      placeholder="e.g. Dr. Ramesh Gupta"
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
                      Company / Facility Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. BioGen Pharma Ltd / Max Healthcare"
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
                      placeholder="ramesh@biogenpharma.com"
                      value={formData.emailAddress}
                      onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Cleanroom Door Type
                    </label>
                    <select
                      value={formData.doorType}
                      onChange={(e) => setFormData({ ...formData, doorType: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    >
                      <option>Single Leaf Clean Room Door</option>
                      <option>Double Leaf Clean Room Door</option>
                      <option>Sliding Hermetically Sealed Cleanroom Door</option>
                      <option>Modular OT Suite Door with Vision Panel</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Material & Finish
                    </label>
                    <select
                      value={formData.materialFinish}
                      onChange={(e) => setFormData({ ...formData, materialFinish: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    >
                      <option>Powder Coated Galvanized Iron (GI) - Antibacterial White</option>
                      <option>Stainless Steel 304 - Brushed Hairline Finish</option>
                      <option>Stainless Steel 316 - Surgical Grade</option>
                      <option>High Pressure Laminate (HPL) Finish</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Cleanroom Classification, Opening Dimensions & Hardware Needs
                  </label>
                  <textarea
                    rows={4}
                    placeholder="State cleanroom classification (ISO 5/7/8 or GMP Grade B/C/D), pressure differential (+/- Pa), interlock requirements, or door swing preferences..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <div className="text-xs text-slate-500">
                    Cleanroom Technical Desk: <a href="tel:+911204015151" className="font-bold text-[#001647] whitespace-nowrap hover:text-[#B00201]">+91 1204015151</a> / <a href="tel:+919661228176" className="font-bold text-[#001647] whitespace-nowrap hover:text-[#B00201]">+91 9661228176</a>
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
