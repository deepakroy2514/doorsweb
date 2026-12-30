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
  Maximize2,
  Lock,
  DoorClosed
} from "lucide-react";

export default function FireDoorsPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    companyName: "",
    emailAddress: "",
    doorType: "Single Leaf Fire Door",
    fireRating: "120 min (Stability, Integrity & Insulation)",
    glassType: "Solid Core (Optional Vision Panel)",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeConfigTab, setActiveConfigTab] = useState<"single" | "double">("single");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const performancePills = [
    { label: "120 Min Fire Resistance", icon: Flame },
    { label: "High-Grade 1.6mm GI Steel", icon: ShieldCheck },
    { label: "IS 3614:2021 & BS 476", icon: Award },
    { label: "Integrity & Thermal Insulation", icon: Layers },
    { label: "Perimeter Intumescent Seals", icon: ShieldCheck },
    { label: "Pure Polyester Powder Coat", icon: Wrench },
  ];

  const keyFeatures = [
    {
      number: "01",
      title: "Certified Fire Endurance",
      desc: "Engineered and certified for up to 120 minutes of fire resistance, delivering impenetrable containment against smoke, flashovers, and radiant heat.",
    },
    {
      number: "02",
      title: "Intumescent Smoke Barriers",
      desc: "Continuous perimeter intumescent seals expand under heat to hermetically close perimeter gaps, cutting off toxic combustion gases and drafts.",
    },
    {
      number: "03",
      title: "Reinforced Structural Core",
      desc: "High-density mineral wool or honeycomb core sandwiched between 1.6mm heavy-gauge galvanized steel sheets for maximum structural rigidity.",
    },
    {
      number: "04",
      title: "Life-Safety Exit Hardware",
      desc: "Fully compatible with heavy-duty UL-listed panic crash bars, automatic hydraulic door closers, and magnetic hold-open integrated systems.",
    },
  ];

  const doorTypes = [
    {
      id: "single-leaf",
      title: "Single Leaf Fire Door",
      badge: "Corridors, Stairwells & Electrical Rooms",
      image: "/images/fire-door.jpg",
      desc: "Slim-profile single swing fire barrier door engineered for emergency stairwells, utility rooms, corporate corridors, server rooms, and lift lobbies.",
      specs: [
        "Leaf Thickness: 46mm - 60mm",
        "Sheet: 1.6mm Galvanized Steel (GI)",
        "Fire Rating: 60 / 120 Minutes",
        "Standards: IS 3614:2021 / BS 476 Part 20 & 22",
      ],
    },
    {
      id: "double-leaf",
      title: "Double Leaf Fire Door",
      badge: "High-Traffic Public Atriums & Corridors",
      image: "/images/fire-door.jpg",
      desc: "Expansive double swing fire door assembly designed for commercial complexes, hospitals, malls, basements, and auditoriums requiring wide egress.",
      specs: [
        "Leaf Thickness: 46mm - 60mm",
        "Sheet: 1.6mm Heavy Zinc-Coated GI",
        "Hardware: Dual Panic Exit Bars + Door Coordinator",
        "Compliance: NBC 2016 Part 4 & IS 3614",
      ],
    },
  ];

  const singleSpecs = [
    { label: "Fire Resistance Rating", value: "60 / 90 / 120 Minutes Tested & Certified" },
    { label: "Performance Criteria", value: "Stability, Integrity & Thermal Insulation (EI Rating)" },
    { label: "Door Leaf Thickness", value: "46mm / 50mm / 60mm Heavy-Duty Double Skin Profile" },
    { label: "Steel Sheet Thickness", value: "1.6mm Galvanized Iron (GI) / 1.5mm SS 304" },
    { label: "Internal Infill Insulation", value: "High-Density Mineral Wool / Honeycomb Core" },
    { label: "Frame Section Dimensions", value: "100mm X 57mm / 143mm X 57mm Roll-Formed Profiles" },
    { label: "Surface Finish Options", value: "Pure Polyester Powder Coated (RAL Shades) / Wood Grain Finish" },
    { label: "Perimeter Smoke Gasket", value: "Intumescent Heat-Activated Fire Seals (150°C+)" },
    { label: "Testing & Compliance Standards", value: "IS 3614:2021, BS 476 Part 20 & 22, NBC 2016 Part 4" },
  ];

  const doubleSpecs = [
    { label: "Fire Resistance Rating", value: "120 Minutes Dual Leaf Tested" },
    { label: "Performance Criteria", value: "Integrity, Insulation (EI 120) & Smoke Retardation" },
    { label: "Door Leaf Thickness", value: "50mm / 60mm Reinforced Metal Fire Door Construction" },
    { label: "Sheet Gauge", value: "1.6mm Heavy Zinc-Coated Galvanized Steel" },
    { label: "Meeting Stile Detail", value: "Rebated Meeting Stile with Dual Intumescent Fire Seals" },
    { label: "Core Construction", value: "Non-Combustible Mineral Fiber Core with Stiffeners" },
    { label: "Frame Section", value: "100mm X 57mm Heavy Structural Channel Frame" },
    { label: "Recommended Hardware", value: "Dual UL-Listed Panic Exit Devices, Heavy Closers & Door Coordinator" },
    { label: "Testing & Compliance Standards", value: "IS 3614:2021, BS 476 Part 20 & 22, NBC 2016 Part 4" },
  ];

  const advantages = [
    {
      title: "Restricts Spread of Fire, Heat & Smoke",
      desc: "Fire doors form an impenetrable barrier that stops flames, lethal toxic gases, and radiant heat transfer between compartmentalized zones, minimizing property damage.",
      icon: Flame,
    },
    {
      title: "Ensures Safe Occupant Evacuation Time",
      desc: "Maintains full structural integrity under thermal loads exceeding 1000°C for up to 120 minutes, ensuring building occupants have clear, safe egress passageways.",
      icon: Clock,
    },
    {
      title: "Elevates Life-Safety & Regulatory Compliance",
      desc: "Fully complies with National Building Code (NBC 2016) and State Fire Service guidelines, making occupancy certification and statutory audits completely smooth.",
      icon: ShieldCheck,
    },
    {
      title: "Engineered High-Duty Durability",
      desc: "Constructed with 1.6mm corrosion-resistant galvanized iron, precision mig-welded internal stiffeners, and heavy-duty ball bearing hinges for decades of service.",
      icon: Building2,
    },
    {
      title: "Acoustic & Environmental Insulation",
      desc: "High-density mineral fiber cores dampen building noise transmission and prevent drafts, improving climate control and HVAC efficiency.",
      icon: Layers,
    },
    {
      title: "Certified National & International Standards",
      desc: "Manufactured strictly to IS 3614:2021 and BS 476 test standards, backed by computerized CNC fabrication and third-party laboratory test reports.",
      icon: Award,
    },
  ];

  const applications = [
    { name: "Corporate IT Parks & High-Rise Offices", desc: "Emergency escape staircases, electrical meter rooms, and lift lobbies" },
    { name: "Hospitals & Healthcare Centers", desc: "ICU corridors, OT airlocks, patient lobbies, and pharmaceutical stores" },
    { name: "Shopping Malls & Entertainment Complexes", desc: "Atrium boundaries, cinema emergency exits, and service corridors" },
    { name: "Airports & Rail Transit Stations", desc: "Terminal concourses, baggage facilities, and technical utility rooms" },
    { name: "Industrial Plants & Warehouses", desc: "Flammable storage zones, electrical substations, and plant partitions" },
    { name: "Residential Towers & Hotels", desc: "Refuge areas, floor-to-floor stairwell fire doors, and basement exits" },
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
            <span className="text-[#FE5F01]">Fire Doors</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
                <Flame className="h-4 w-4 text-[#FE5F01]" />
                <span>Certified Up to 120 Min Fire Resistance</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Fire Doors — Certified Life Safety & Fire Containment
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Engineered to restrict the spread of fire, radiant heat, and lethal combustion gases. Certified in compliance with IS 3614:2021 and BS 476 standards, Dorprime fire doors protect building occupants and critical infrastructure across India.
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
                    src="/images/fire-door.jpg"
                    alt="Dorprime Fire Door Installation"
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001647]/90 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="bg-[#B00201] px-2.5 py-1 font-bold uppercase tracking-wider">
                      120 Min Stability & Integrity
                    </span>
                    <span className="bg-black/60 backdrop-blur-sm px-2.5 py-1 font-semibold">
                      IS 3614:2021 Certified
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
              Engineered Protection
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Key Features of Dorprime Fire Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Fabricated to precision engineering standards, delivering certified fire compartmentation and life-safety for modern commercial and industrial developments.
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
              Configurations Available
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Types of Fire Rated Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Custom-engineered in single and double leaf configurations with fire ratings from 60 to 120 minutes.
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
              Specifications of Fire Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Manufactured and tested to rigorous IS 3614:2021 and BS 476 standards for commercial and institutional projects.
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
                Single Leaf Fire Door
              </button>
              <button
                onClick={() => setActiveConfigTab("double")}
                className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-xs transition-all cursor-pointer ${
                  activeConfigTab === "double"
                    ? "bg-[#001647] text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Double Leaf Fire Door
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
              Engineered Benefits
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Advantages of Dorprime Fire Rated Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Engineered fire rated doors provide verified compartmentation against smoke and fire while ensuring seamless architectural integration into high-density developments.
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
              Deployments
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647] tracking-tight">
              Ideal Applications for Fire Doors
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Specified across premier infrastructure and residential developments across India.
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
                Manufacturing Excellence
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Why Leading Architects & Contractors Choose Dorprime
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Dorprime operates an advanced automated manufacturing facility equipped with CNC turret punching, robotic press braking, and automated powder coating plants to deliver certified zero-tolerance fire door assemblies.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "100% Certified Fire Door Manufacturing tested to IS 3614:2021 & BS 476",
                  "Heavy 1.6mm Galvanized Steel and SS 304/316 Architectural Grade Profiles",
                  "High-Density Fire Retardant Core with Expandable Intumescent Perimeter Gaskets",
                  "Complete Design, Shop Drawing, Delivery & On-Site Installation Support",
                  "Supplied to 5,00,000+ Opening Installations Across India and Overseas",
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
                <span className="block text-3xl sm:text-4xl font-black text-white mb-1">1.6mm</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">GI Steel Gauge</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded text-center">
                <span className="block text-3xl sm:text-4xl font-black text-white mb-1">IS 3614</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Testing Standard</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded text-center">
                <span className="block text-3xl sm:text-4xl font-black text-[#FE5F01] mb-1">100%</span>
                <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Quality Inspected</span>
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
                Technical Inquiries & Quotes
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#001647]">
                Request Technical Proposal for Fire Doors
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600">
                Submit your project specifications or bill of quantities (BOQ). Our structural fire safety team will provide shop drawings, test certificates, and competitive pricing within 24 hours.
              </p>
            </div>

            {isSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded p-6 text-center text-emerald-800 space-y-3">
                <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold">Inquiry Received Successfully!</h3>
                <p className="text-xs sm:text-sm text-emerald-700">
                  Thank you for reaching out. Our technical estimator has received your details and will contact you directly with product submittals and a commercial estimate.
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
                      placeholder="e.g. Vikram Malhotra"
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
                      Company / Organization Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Prime Buildtech Ltd"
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
                      placeholder="vikram@primebuildtech.com"
                      value={formData.emailAddress}
                      onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Door Configuration
                    </label>
                    <select
                      value={formData.doorType}
                      onChange={(e) => setFormData({ ...formData, doorType: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    >
                      <option>Single Leaf Fire Door</option>
                      <option>Double Leaf Fire Door</option>
                      <option>Fire Door with Vision Panel</option>
                      <option>Stainless Steel 304 Fire Door</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Required Fire Rating
                    </label>
                    <select
                      value={formData.fireRating}
                      onChange={(e) => setFormData({ ...formData, fireRating: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                    >
                      <option>60 Minutes (Stability, Integrity & Insulation)</option>
                      <option>90 Minutes (Stability, Integrity & Insulation)</option>
                      <option>120 Minutes (Stability, Integrity & Insulation)</option>
                      <option>Non-Insulated Integrity Only (E-Rating)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Project Location, Dimensions & Custom Specifications
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Provide opening sizes, rough quantities, wall construction type (drywall/masonry), hardware requirements (panic bars, magnetic hold-opens)..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#B00201]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <div className="text-xs text-slate-500">
                    Direct Sales Desk: <a href="tel:+911204015151" className="font-bold text-[#001647] whitespace-nowrap hover:text-[#B00201]">+91 1204015151</a> / <a href="tel:+919661228176" className="font-bold text-[#001647] whitespace-nowrap hover:text-[#B00201]">+91 9661228176</a>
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
