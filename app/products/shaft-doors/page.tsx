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
  Lock,
  Box,
  Key
} from "lucide-react";

export default function ShaftDoorsPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    companyName: "",
    emailAddress: "",
    doorType: "Single Leaf Shaft Access Door",
    mountingType: "Electrical Shaft / Riser Duct",
    sheetGauge: "1.0mm GI Sheet (Standard)",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeSpecTab, setActiveSpecTab] = useState<"standard" | "insulated">("standard");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const performancePills = [
    { label: "120 Min Fire Containment", icon: Flame },
    { label: "High-Grade Galvanized Steel", icon: ShieldCheck },
    { label: "Flush Cam & Keyed Lock", icon: Lock },
    { label: "Corrosion Resistant Finish", icon: Wrench },
    { label: "Low Maintenance Build", icon: Box },
    { label: "IS 3614 & NBC 2016 Part 4", icon: Award },
  ];

  const keyFeatures = [
    {
      number: "01",
      title: "Durable Steel Construction",
      desc: "Manufactured using prime high-grade galvanized steel sheets, delivering structural strength, impact resistance, and long-lasting performance in utility shafts.",
    },
    {
      number: "02",
      title: "Smooth & Reliable Operation",
      desc: "Engineered with precision flush hinges and secure cam latch / master keyed cylinder locks to provide effortless access for maintenance technicians.",
    },
    {
      number: "03",
      title: "Low Maintenance Design",
      desc: "Finished with pure polyester electrostatic powder coating that resists humidity, condensation, and mechanical wear in confined plumbing and riser areas.",
    },
    {
      number: "04",
      title: "Vertical Fire Compartmentalization",
      desc: "Stops vertical chimney-effect spread of fire, toxic fumes, and smoke through building utility risers, isolating electrical and plumbing accidents.",
    },
  ];

  const doorTypes = [
    {
      id: "single-shaft",
      title: "Single Leaf Shaft Access Door",
      badge: "Standard Electrical & Plumbing Risers",
      image: "/images/shaft-door.jpg",
      desc: "Compact, flush-mounting steel access door designed for electrical distribution boards, telecom shafts, plumbing risers, and meter cupboards in corridor walls.",
      specs: [
        "Sheet: 0.8mm – 1.2mm GI Sheet",
        "Lock: Cam Lock / Square Key / Cylinder",
        "Frame: 90mm X 45mm Rebated Profile",
        "Rating: Up to 120 Min Fire Rating",
      ],
    },
    {
      id: "double-shaft",
      title: "Double Leaf Shaft Access Door",
      badge: "Large Utility & HVAC Risers",
      image: "/images/shaft-door.jpg",
      desc: "Wide-access double leaf steel door assembly engineered for heavy mechanical risers, multi-cable trays, chilled water pipeline shafts, and industrial maintenance ducts.",
      specs: [
        "Construction: Double Skin Reinforced Leaf",
        "Infill: Fire-Resistant Rockwool",
        "Latching: Two-Point Master Lock System",
        "Standards: IS 3614 & NBC 2016 Compliant",
      ],
    },
  ];

  const standardSpecs = [
    { label: "Material Specification", value: "Galvanized Iron (GI) / Mild Steel (MS) / Stainless Steel 304" },
    { label: "Body Sheet Thickness", value: "0.8mm / 1.0mm / 1.2mm High-Yield Steel" },
    { label: "Leaf Construction", value: "Single Sheet Folded Box Profile with Internal Stiffeners" },
    { label: "Frame Section Dimensions", value: "90mm X 45mm / 100mm X 50mm with Wall Fixing Anchors" },
    { label: "Protective Surface Coating", value: "Pure Polyester Powder Coated (RAL 7035 Grey, RAL 9010 White, Custom)" },
    { label: "Locking & Latching", value: "Quarter-turn cam lock with coin slot / square key / master cylinder lock" },
    { label: "Hinges", value: "Concealed stainless steel pivot hinges / SS butt hinges" },
    { label: "Optional Vision / Vent Lite", value: "4mm Float Glass with fire gasket / Louvered ventilation slots" },
    { label: "Testing & Certification", value: "IS 3614:2021, NBC 2016 Part 4 Life Safety Norms" },
  ];

  const insulatedSpecs = [
    { label: "Material Grade", value: "1.2mm Galvanized Steel (GI) Double Skin Assembly" },
    { label: "Fire Resistance Rating", value: "Up to 120 Minutes Fire Integrity & Insulation (EI 120)" },
    { label: "Internal Core Insulation", value: "High-density Rockwool Infill (96 kg/m³) - Non-combustible" },
    { label: "Frame Section", value: "100mm X 50mm Heavy Channel Frame with Built-in Intumescent Seals" },
    { label: "Perimeter Smoke Gaskets", value: "Fire-activated intumescent strip + acoustic smoke rubber seal" },
    { label: "Locking Mechanism", value: "Heavy-duty 3-point espagnolette locking system with key" },
    { label: "Finish Quality", value: "7-tank treated anti-rust primer + 80 micron outdoor polyurethane" },
    { label: "Target Applications", value: "High-rise commercial towers, metro rail shafts & hospital risers" },
    { label: "Compliance Benchmark", value: "IS 3614:2021, EN 1634-1, ISO 9001:2015 Fabrication" },
  ];

  const advantages = [
    {
      title: "Stops Vertical Smoke & Fire Spread",
      desc: "Service shafts act as natural flues in a building fire. Dorprime shaft doors seal off these channels, preventing flashovers from spreading vertically between floors.",
      icon: Flame,
    },
    {
      title: "Secures High-Voltage Utility Assets",
      desc: "Protects critical electrical busducts, server cables, and plumbing valves against unauthorized interference, accidental vandalism, and rodent damage.",
      icon: Lock,
    },
    {
      title: "Flush Aesthetic Corridor Integration",
      desc: "Engineered with ultra-slim outer frame flanges that blend seamlessly into plaster, drywall, or tiled corridor surfaces with zero unsightly protrusions.",
      icon: Building2,
    },
    {
      title: "Rust & Moisture Resistant",
      desc: "Hot-dip galvanized zinc coating combined with electrostatic powder coating protects the steel even in damp plumbing shafts and basement riser environments.",
      icon: ShieldCheck,
    },
    {
      title: "Zero-Hassle Routine Maintenance Access",
      desc: "Technicians can unlock and swing the doors open 180° for fast inspection of electrical meters, circuit breakers, and water shutoff valves without tools.",
      icon: Key,
    },
    {
      title: "Complete National Building Code Compliance",
      desc: "Mandatory for high-rise commercial and residential projects under NBC 2016 Part 4 to secure statutory Fire Safety No-Objection Certificates (NOC).",
      icon: Award,
    },
  ];

  const applications = [
    { name: "Electrical Distribution Shafts", desc: "Main LT risers, busduct chases, floor electrical panels, and meter cupboards" },
    { name: "Plumbing & Drainage Risers", desc: "Water supply risers, drainage piping, pressure reducing stations, and valves" },
    { name: "HVAC & Mechanical Ducts", desc: "Air conditioning riser inspection openings, damper access, and smoke extract shafts" },
    { name: "Telecom & Fiber Optic Risers", desc: "Structured cabling shafts, internet distribution points, and CCTV wiring risers" },
    { name: "Lift & Elevator Hoistways", desc: "Emergency rescue access hatches and hoistway service doors" },
    { name: "Basement & Podium Service Corridors", desc: "Fire hydrant risers, gas piping inspection doors, and pump room access" },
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
            <span className="text-[#FE5F01]">Shaft Doors</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
                <Flame className="h-4 w-4 text-[#FE5F01]" />
                <span>NBC 2016 Part 4 & IS 3614:2021 Compliant</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Fire-Rated Shaft Doors & Utility Riser Access Panels
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Heavy-duty galvanized steel shaft access doors designed for electrical ducts, plumbing risers, and utility shafts. Engineered to provide secure access, vertical fire compartmentalization, and clean architectural corridor integration.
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
                    src="/images/shaft-door.jpg"
                    alt="Dorprime Fire Rated Shaft Door Installation"
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001647]/90 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="bg-[#B00201] px-2.5 py-1 font-bold uppercase tracking-wider">
                      Up to 120 Min Fire Rating
                    </span>
                    <span className="bg-black/60 backdrop-blur-sm px-2.5 py-1 font-semibold">
                      Galvanized Steel GI / SS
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
              Riser & Duct Safety
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Key Features of Dorprime Shaft Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Manufactured using high-grade GI steel and premium hardware to deliver secure access, long life, and zero maintenance in high-rise buildings.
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
              Available Configurations
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Types of Steel Shaft Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Fabricated in standard modular dimensions as well as custom architectural sizes for all utility openings.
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
              Engineering Data of Shaft Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Conforming to IS 3614:2021, National Building Code (NBC 2016 Part 4), and CPWD standards.
            </p>

            <div className="flex justify-center gap-3 mt-6">
              <button
                onClick={() => setActiveSpecTab("standard")}
                className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-xs transition-all cursor-pointer ${
                  activeSpecTab === "standard"
                    ? "bg-[#001647] text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Standard Steel Shaft Door
              </button>
              <button
                onClick={() => setActiveSpecTab("insulated")}
                className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-xs transition-all cursor-pointer ${
                  activeSpecTab === "insulated"
                    ? "bg-[#001647] text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Heavy-Duty Insulated Fire Shaft Door (120 Min)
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
                {(activeSpecTab === "standard" ? standardSpecs : insulatedSpecs).map((row, i) => (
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
              Engineered Advantages
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Advantages of Dorprime Shaft Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Shaft doors are designed to provide secure access, durability, and fire containment for utility and service areas in commercial, residential, and industrial buildings.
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
              Installation Locations
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Ideal Applications for Shaft Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Widely specified in electrical risers, plumbing chases, fire damper locations, and telecommunication shafts.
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
                Fabrication Quality
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Why Contractors & MEP Consultants Choose Dorprime
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Dorprime manufactures precision-formed steel shaft doors in customized dimensions to fit exact masonry and drywall openings, cutting on-site installation time and ensuring flawless fire compartmentalization.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "100% Certified Fire & Shaft Door Fabrication to IS 3614:2021 & NBC 2016",
                  "2,64,000+ Precision Architectural Openings Delivered Across India",
                  "Pure Polyester 7-Tank Pre-Treated Powder Coating in Any RAL Color",
                  "Heavy-Duty Cam Locks, Cylinder Locks & Architectural Piano Hinges",
                  "Rapid Project Delivery for Bulk Residential & Commercial Tower Orders",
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
                <span className="block text-3xl sm:text-4xl font-black text-[#FE5F01] mb-1">120 Min</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Fire Rating</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded text-center">
                <span className="block text-3xl sm:text-4xl font-black text-white mb-1">1.2mm</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Max GI Gauge</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded text-center">
                <span className="block text-3xl sm:text-4xl font-black text-white mb-1">NBC 2016</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Life Safety Code</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded text-center">
                <span className="block text-3xl sm:text-4xl font-black text-[#FE5F01] mb-1">100%</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Custom Sized</span>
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
                Contractor & MEP Inquiries
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647]">
                Request Technical Proposal for Shaft Doors
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600">
                Send us your shaft schedule, opening sizes, or project BOQ. Our engineering estimating team will supply dimensional submittals, test certificates, and volume discount pricing within 24 hours.
              </p>
            </div>

            {isSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded p-6 text-center text-emerald-800 space-y-3">
                <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold">Inquiry Received Successfully!</h3>
                <p className="text-xs sm:text-sm text-emerald-700">
                  Thank you for your shaft door inquiry. Our MEP doors estimator will review your schedule and contact you directly.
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
                      placeholder="e.g. Sunil Deshmukh"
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
                      Company / MEP Contractor Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Sterling & Wilson / Blue Star"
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
                      placeholder="sunil@mepcontractors.in"
                      value={formData.emailAddress}
                      onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Shaft Door Configuration
                    </label>
                    <select
                      value={formData.doorType}
                      onChange={(e) => setFormData({ ...formData, doorType: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    >
                      <option>Single Leaf Shaft Access Door</option>
                      <option>Double Leaf Riser Duct Door</option>
                      <option>Insulated 120 Min Fire Rated Shaft Door</option>
                      <option>Louvered Ventilation Shaft Door</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Sheet Thickness
                    </label>
                    <select
                      value={formData.sheetGauge}
                      onChange={(e) => setFormData({ ...formData, sheetGauge: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    >
                      <option>0.8mm Galvanized Iron (Standard Commercial)</option>
                      <option>1.0mm Galvanized Iron (Heavy-Duty)</option>
                      <option>1.2mm Galvanized Iron (Industrial Grade)</option>
                      <option>Stainless Steel 304 (Corrosion Proof)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Dimensions (Width x Height), Quantities & Lock Type
                  </label>
                  <textarea
                    rows={4}
                    placeholder="e.g. 600x1200mm (25 units), 900x2100mm (15 units), cam lock with master key, powder coat RAL 7035..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <div className="text-xs text-slate-500">
                    Direct MEP Sales Desk: <a href="tel:+911204015151" className="font-bold text-[#001647] whitespace-nowrap hover:text-[#B00201]">+91 1204015151</a> / <a href="tel:+919661228176" className="font-bold text-[#001647] whitespace-nowrap hover:text-[#B00201]">+91 9661228176</a>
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
