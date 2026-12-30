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
  FileText, 
  Sparkles, 
  ShieldAlert, 
  Building2, 
  Sliders, 
  DoorClosed, 
  Maximize2, 
  Check, 
  Clock, 
  Award, 
  Factory, 
  Wrench, 
  ChevronRight,
  Send,
  HelpCircle
} from "lucide-react";

export default function MetalFireDoorsPage() {
  // Form submission state
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    companyName: "",
    emailAddress: "",
    fireRating: "120 min",
    doorType: "Single Leaf Fire Door",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeSpecTab, setActiveSpecTab] = useState<"insulated" | "uninsulated">("insulated");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  // 4 Key Features
  const keyFeatures = [
    {
      number: "01",
      title: "Fire Resistance Ratings",
      desc: "Available in 60, 90 & 120 minute fire resistance ratings tested for continuous stability and integrity under extreme thermal loads.",
    },
    {
      number: "02",
      title: "Heavy Duty Steel Construction",
      desc: "Manufactured using high-grade galvanized steel sheets (1.2mm – 1.6mm thickness), ensuring exceptional structural rigidity, durability, and impact resistance.",
    },
    {
      number: "03",
      title: "Fire Resistant Core",
      desc: "Infilled with certified high-density mineral rock wool or structural fire-retardant honeycomb core for maximized thermal shielding and containment.",
    },
    {
      number: "04",
      title: "Smoke & Heat Sealing",
      desc: "Heavy-duty perimeter intumescent seals expand up to 25x under heat to create an airtight thermal barrier, preventing toxic gas and smoke spread.",
    },
  ];

  // Types of Metal Fire Doors
  const doorTypes = [
    {
      id: "single-leaf",
      title: "Single Leaf Fire Doors",
      badge: "Standard Egress",
      image: "/images/metal-fire-door.jpg",
      desc: "Ideal for individual fire exit stairwells, lift lobbies, electrical transformer rooms, and utility service ducts. Engineered with reinforced panic bar anchor plates.",
      specs: ["Width: Up to 1200mm", "Height: Up to 2400mm", "Rating: 60 / 120 min"],
    },
    {
      id: "double-leaf",
      title: "Double Leaf Fire Doors",
      badge: "High-Traffic Corridors",
      image: "/images/double-leaf-fire-door.jpg",
      desc: "Engineered for wide evacuation passages in shopping malls, hospitals, corporate towers, and manufacturing bays with rebated astragal and door coordinators.",
      specs: ["Width: Up to 2400mm", "Height: Up to 2400mm", "Rating: 60 / 120 min"],
    },
    {
      id: "vision-panel",
      title: "Metal Fire Doors with Vision Panel",
      badge: "Clear Vision Barrier",
      image: "/images/fire-door.jpg",
      desc: "Fitted with fire-rated clear ceramic vision glass panels (wired or clear fire glass). Offers natural daylight transmission without compromising fire integrity.",
      specs: ["Vision: Up to 2 hours rated glass", "Beading: Steel channel", "Rating: 60 / 120 min"],
    },
    {
      id: "acoustic",
      title: "Metal Acoustic Fire Doors",
      badge: "Dual Protection",
      image: "/images/acoustic-door.jpg",
      desc: "Dual-engineered assemblies providing both certified fire protection and high acoustic sound attenuation (STC 35 to STC 48) for plant rooms and auditoriums.",
      specs: ["Acoustic: STC 35-48 dB", "Drop Seals: Mechanical", "Rating: 60 / 120 min"],
    },
    {
      id: "lead-lined",
      title: "Lead Lined Fire Doors",
      badge: "Radiation Shielding",
      image: "/images/lead-lined-door.jpg",
      desc: "Continuous internal sheet lead lining engineered for medical diagnostic rooms, CT scan suites, and hospital radiology departments requiring both X-ray shielding and fire safety.",
      specs: ["Lead Core: 1mm to 3mm", "Hospital Grade", "Rating: 60 / 120 min"],
    },
  ];

  // Advantages
  const advantages = [
    {
      title: "Prevents Spread of Fire and Smoke",
      desc: "Metal fire rated doors act as a high-integrity barrier that slows down the spread of active flames, heat, and toxic smoke between compartment zones.",
      icon: Flame,
    },
    {
      title: "Ensures Safe Evacuation Time",
      desc: "These doors contain catastrophic fire for 60 to 120 minutes, granting occupants adequate time to safely evacuate corridors and stairwells.",
      icon: Clock,
    },
    {
      title: "Enhances Building Fire Safety Compliance",
      desc: "Installing certified fire doors guarantees strict compliance with National Building Code (NBC India), local fire safety bylaws, and IS 3614:2021 standards.",
      icon: Award,
    },
    {
      title: "High Structural Strength",
      desc: "Manufactured from high-grade galvanized steel, these assemblies provide unyielding strength and resistance to mechanical impact, abuse, and thermal distortion.",
      icon: ShieldCheck,
    },
    {
      title: "High-Quality Spares & Hardware",
      desc: "We integrate heavy-duty UL-listed panic exit devices, ball-bearing stainless steel hinges, overhead hydraulic closers, and mortise panic locksets for seamless operation.",
      icon: Wrench,
    },
    {
      title: "Honest & Transparent Pricing",
      desc: "Direct factory pricing with complete transparency, zero hidden surcharges, and comprehensive certification documentation for every project scale.",
      icon: CheckCircle2,
    },
  ];

  // Why Choose Us
  const whyChooseStats = [
    "100% Certified Fire Door Manufacturing",
    "5,00,000+ Fire Doors & Frames Supplied",
    "Widest Architectural Range Under One Roof",
    "Certified Rock Wool & Honeycomb Fire Resistant Core",
    "Decades of Precision Engineering Experience",
    "2,500+ Prestigious Infrastructure Projects",
    "Premium Quality Galvanized Iron (GI) Steel",
    "Complete Turnkey Support: Design to Site Installation",
  ];

  return (
    <div className="bg-white text-[#0F172A]">
      {/* 1. HERO & BREADCRUMB SECTION */}
      <section className="relative border-b border-slate-200 bg-[#001647] py-14 text-white lg:py-20">
        {/* Architectural grid background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <Link href="/" className="hover:text-white transition-colors">
              Products
            </Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <span className="text-[#FE5F01]">Metal Fire Doors</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
              <span>Bihari Steel Solutions Pvt. Ltd.</span>
              <span className="text-white/40">•</span>
              <span className="text-white">DORPRIME™</span>
            </div>

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
              Metal Fire Doors
            </h1>

            <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-[#FED3AD]">
              STRONG DOORS. SAFE SPACES.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Engineered hollow metal fire-rated doors manufactured using premium galvanized iron (GI) steel and certified thermal core insulation. Tested to IS 3614:2021 & BS 476 standards.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#specifications"
                className="inline-flex items-center justify-center border border-[#FE5F01] bg-[#FE5F01] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#E34D00]"
              >
                View Specifications
              </a>
              <a
                href="#inquire"
                className="inline-flex items-center justify-center border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#001647]"
              >
                Request Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HERO IMAGE (Full Width Architectural Corridor) */}
      <section className="border-b border-slate-200 bg-slate-100 py-6">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative overflow-hidden border border-slate-200 bg-white shadow-xs">
            <Image
              src="/images/metal-fire-banner.jpg"
              alt="High-performance industrial red and charcoal hollow metal fire-rated doors in commercial facility corridor"
              width={1600}
              height={520}
              priority
              className="h-[300px] sm:h-[400px] lg:h-[460px] w-full object-cover"
            />
            <div className="absolute bottom-3 left-3 bg-[#001647]/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
              Factory Egress Corridor Installation • IS 3614:2021 Certified
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT OVERVIEW & INTRODUCTION */}
      <section className="border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="border-l-2 border-[#B00201] pl-3 text-xs font-bold uppercase tracking-wider text-[#B00201]">
                Certified Passive Fire Protection
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
                Metal Fire Rated Doors
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  Metal fire rated doors are engineered to prevent the rapid spread of fire, heat, and toxic smoke during structural emergencies. Manufactured using prime high-grade galvanized iron (GI) steel and advanced fire-resistant core materials, these doors provide dependable physical containment for commercial, industrial, healthcare, and high-rise residential buildings.
                </p>
                <p>
                  Every assembly is fabricated with rigid internal stiffeners, reinforced hardware anchoring points, and perimeter smoke-expansion seals to comply with certified national and international life-safety standards.
                </p>
              </div>

              {/* Quick Spec Matrix */}
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 border-t border-slate-200 pt-6">
                <div className="border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Fire Rating</div>
                  <div className="mt-1 text-xl font-extrabold text-[#B00201]">Up to 120 Min</div>
                  <div className="text-[11px] text-slate-500">Stability & Integrity</div>
                </div>
                <div className="border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Sheet Steel</div>
                  <div className="mt-1 text-xl font-extrabold text-[#001647]">1.2 - 1.6 mm</div>
                  <div className="text-[11px] text-slate-500">Galvanized GI Steel</div>
                </div>
                <div className="border border-slate-200 bg-slate-50 p-4 col-span-2 sm:col-span-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Standards</div>
                  <div className="mt-1 text-xl font-extrabold text-[#FE5F01]">IS 3614:2021</div>
                  <div className="text-[11px] text-slate-500">BS 476 Part 20 & 22</div>
                </div>
              </div>
            </div>

            {/* Side Image Showcase */}
            <div className="lg:col-span-5">
              <div className="border border-slate-200 bg-white p-2 shadow-xs">
                <div className="relative overflow-hidden bg-slate-50">
                  <Image
                    src="/images/metal-fire-showcase.jpg"
                    alt="DORPRIME Heavy-Duty Metal Fire Rated Door with UL-Listed Panic Hardware"
                    width={600}
                    height={520}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div className="mt-2 text-center text-xs font-semibold text-slate-600">
                  DORPRIME™ Heavy-Duty Crimson Metal Fire Door Assembly
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PERFORMANCE & FEATURES SECTION */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Image Cutaway */}
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="border border-slate-200 bg-white p-2 shadow-xs">
                <div className="relative overflow-hidden bg-slate-50">
                  <Image
                    src="/images/fire-door-cutaway.jpg"
                    alt="Technical 3D Architectural Cutaway of Hollow Metal Fire Door Leaf Construction"
                    width={600}
                    height={520}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div className="mt-2 text-center text-xs font-semibold text-slate-600">
                  Internal Engineering Cutaway • Rockwool Core & Stiffeners
                </div>
              </div>
            </div>

            {/* Right Features List */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <div className="border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
                Engineering Integrity
              </div>
              <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
                Metal Fire Door Performance & Features
              </h3>
              <p className="mt-4 text-base text-slate-600">
                DORPRIME™ manufactures certified fire doors engineered for maximum safety, durability, and compliance with fire safety standards across heavy commercial and industrial facilities.
              </p>

              {/* 6 Performance badges matching source page */}
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { label: "120 min. fire resistance", detail: "Certified continuous barrier protection" },
                  { label: "High-grade GI steel", detail: "Corrosion-resistant galvanized substrate" },
                  { label: "Smoke resistant", detail: "Perimeter intumescent smoke gasket" },
                  { label: "Corrosion resistant", detail: "Pure polyester electrostatic finish" },
                  { label: "Provide Insulation", detail: "Reduces radiant heat to escape corridors" },
                  { label: "Mineral wool/honeycomb infilled", detail: "High-density thermal core bonding" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 border border-slate-200 bg-white p-4 transition-colors hover:border-[#001647]"
                  >
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#001647] text-white">
                      <Check className="h-3.5 w-3.5 text-[#FE5F01]" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#001647]">{item.label}</div>
                      <div className="text-xs text-slate-500">{item.detail}</div>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-sm text-slate-600 italic">
                Our metal fire rated doors are designed for maximum safety, durability, and compliance, making them ideal for commercial, industrial, healthcare, hospitality, and institutional applications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. KEY FEATURES OF METAL FIRE RATED DOORS (01 to 04 Grid) */}
      <section className="border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="border-l-2 border-[#001647] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
              Engineered Specifications
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
              Key Features of Metal Fire Rated Doors
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Built to the highest industrial manufacturing tolerances with cold-rolled automated forming lines.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {keyFeatures.map((feat) => (
              <div
                key={feat.number}
                className="relative border border-slate-200 bg-white p-6 transition-all hover:border-[#001647] hover:shadow-xs"
              >
                {/* Number Watermark */}
                <div className="font-mono text-3xl font-extrabold text-[#B00201]">
                  {feat.number}
                </div>
                <h4 className="mt-3 text-lg font-bold text-[#001647]">
                  {feat.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SPECIFICATIONS OF METAL FIRE RATED DOORS (DUAL TABLES) */}
      <section id="specifications" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
              Technical Data
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
              Specifications of Metal Fire Rated Doors
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Detailed technical dimensions, sheet gauges, core infills, and compliance standards for insulated and uninsulated assemblies.
            </p>
          </div>

          {/* Table Switcher Tabs */}
          <div className="mt-8 flex border-b border-slate-200">
            <button
              onClick={() => setActiveSpecTab("insulated")}
              className={`flex items-center gap-2 border-b-2 px-6 py-3 text-sm font-bold uppercase tracking-wider transition ${
                activeSpecTab === "insulated"
                  ? "border-[#B00201] text-[#B00201] bg-white"
                  : "border-transparent text-slate-600 hover:text-[#001647]"
              }`}
            >
              <span>Insulated (Mineral Wool Core)</span>
            </button>
            <button
              onClick={() => setActiveSpecTab("uninsulated")}
              className={`flex items-center gap-2 border-b-2 px-6 py-3 text-sm font-bold uppercase tracking-wider transition ${
                activeSpecTab === "uninsulated"
                  ? "border-[#B00201] text-[#B00201] bg-white"
                  : "border-transparent text-slate-600 hover:text-[#001647]"
              }`}
            >
              <span>Uninsulated (Honeycomb Core)</span>
            </button>
          </div>

          {/* TAB 1: INSULATED SPECIFICATIONS */}
          {activeSpecTab === "insulated" && (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-8">
                <div className="border border-slate-200 bg-white">
                  <div className="border-b border-slate-200 bg-[#001647] px-6 py-4 text-white">
                    <h3 className="text-lg font-bold">
                      Specifications of Metal Fire Rated Doors (Insulated)
                    </h3>
                    <p className="text-xs text-slate-300">
                      High thermal shielding with certified rock mineral wool core
                    </p>
                  </div>

                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-100 text-xs font-bold uppercase tracking-wider text-slate-700">
                        <th className="px-6 py-3 w-1/3">Specification</th>
                        <th className="px-6 py-3">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 font-medium text-slate-700">
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Fire Rating</td>
                        <td className="px-6 py-3.5 text-[#B00201] font-bold">60 / 90 / 120 min</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Criteria</td>
                        <td className="px-6 py-3.5">Stability and Integrity with Partially Insulation</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Door Thickness</td>
                        <td className="px-6 py-3.5">46mm / 50mm / 60mm</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Steel Sheet Thickness</td>
                        <td className="px-6 py-3.5">1.2mm – 1.6mm (Galvanized Steel)</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Core Material</td>
                        <td className="px-6 py-3.5 font-semibold text-[#001647]">Mineral wool (Certified High-Density Rockwool)</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Frame Section</td>
                        <td className="px-6 py-3.5">100mm X 57mm, 125mm X 65mm</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Finish</td>
                        <td className="px-6 py-3.5">Powder Coated / Stainless Steel (SS 304 / SS 316)</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Standards</td>
                        <td className="px-6 py-3.5 font-bold text-[#FE5F01]">IS 3614:2021 & BS 476 Part 20/22</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Insulated Section Detail Architectural Drawing */}
              <div className="lg:col-span-4">
                <div className="border border-slate-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#001647]">
                      CAD Section Detail
                    </span>
                    <span className="border border-[#B00201]/30 bg-[#FEF2F2] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#B00201]">
                      Insulated Assembly
                    </span>
                  </div>
                  
                  <div className="mt-4 flex items-center justify-center bg-white p-2 border border-slate-100">
                    <Image
                      src="/images/metal-fire-door-insulated-section.png"
                      alt="Metal Fire Door (Insulated) Section Detail - Frame 100x60mm and Shutter 50mm"
                      width={768}
                      height={420}
                      className="h-auto w-full object-contain"
                    />
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <div className="text-xs font-bold text-[#001647]">
                      Metal Fire Door (Insulated) Section Detail
                    </div>
                    <div className="mt-1 space-y-1 text-[11px] text-slate-500 font-mono">
                      <div>• Frame Profile: 100mm × 60mm / 45mm rebate</div>
                      <div>• Shutter Leaf: 50mm insulated core</div>
                      <div>• Anchoring: Heavy-duty masonry fastener</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: UNINSULATED SPECIFICATIONS */}
          {activeSpecTab === "uninsulated" && (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-8">
                <div className="border border-slate-200 bg-white">
                  <div className="border-b border-slate-200 bg-[#001647] px-6 py-4 text-white">
                    <h3 className="text-lg font-bold">
                      Specifications of Metal Fire Rated Doors (Uninsulated)
                    </h3>
                    <p className="text-xs text-slate-300">
                      Rigid structural containment with fire-retardant honeycomb core
                    </p>
                  </div>

                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-100 text-xs font-bold uppercase tracking-wider text-slate-700">
                        <th className="px-6 py-3 w-1/3">Specification</th>
                        <th className="px-6 py-3">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 font-medium text-slate-700">
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Fire Rating</td>
                        <td className="px-6 py-3.5 text-[#B00201] font-bold">60 / 90 / 120 min</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Criteria</td>
                        <td className="px-6 py-3.5">Stability and Integrity</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Door Thickness</td>
                        <td className="px-6 py-3.5">46mm</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Steel Sheet Thickness</td>
                        <td className="px-6 py-3.5">1.2mm – 1.6mm (Galvanized Steel)</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Core Material</td>
                        <td className="px-6 py-3.5 font-semibold text-[#001647]">Honeycomb (Resin-Impregnated Kraft Core)</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Frame Section</td>
                        <td className="px-6 py-3.5">100mm X 57mm</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Finish</td>
                        <td className="px-6 py-3.5">Powder Coated / Stainless Steel</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Standards</td>
                        <td className="px-6 py-3.5 font-bold text-[#FE5F01]">IS 3614:2021</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Uninsulated Section Detail Architectural Drawing */}
              <div className="lg:col-span-4">
                <div className="border border-slate-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#001647]">
                      CAD Section Detail
                    </span>
                    <span className="border border-[#001647]/30 bg-slate-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#001647]">
                      Un-Insulated Assembly
                    </span>
                  </div>
                  
                  <div className="mt-4 flex items-center justify-center bg-white p-2 border border-slate-100">
                    <Image
                      src="/images/metal-fire-door-uninsulated-section.png"
                      alt="Metal Fire Door (Un-Insulated) Section Detail - Frame 100x60mm and Shutter 46mm"
                      width={768}
                      height={420}
                      className="h-auto w-full object-contain"
                    />
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <div className="text-xs font-bold text-[#001647]">
                      Metal Fire Door (Un-Insulated) Section Detail
                    </div>
                    <div className="mt-1 space-y-1 text-[11px] text-slate-500 font-mono">
                      <div>• Frame Profile: 100mm × 60mm / 45mm rebate</div>
                      <div>• Shutter Leaf: 46mm honeycomb core</div>
                      <div>• Anchoring: Heavy-duty masonry fastener</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. TYPES OF METAL FIRE RATED DOORS */}
      <section className="border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="border-l-2 border-[#001647] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
              Product Configurations
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
              Types of Metal Fire Rated Doors
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Manufactured to exact architectural door schedules with custom sizing, hardware, and vision panel cutouts.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {doorTypes.map((type) => (
              <div
                key={type.id}
                className="flex flex-col border border-slate-200 bg-white transition-all hover:border-[#001647] hover:shadow-xs"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-50">
                  <Image
                    src={type.image}
                    alt={type.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#B00201]">
                    {type.badge}
                  </div>
                  <h3 className="mt-1 text-xl font-bold text-[#001647]">
                    {type.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 flex-1">
                    {type.desc}
                  </p>

                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <ul className="space-y-1 text-xs font-semibold text-slate-500">
                      {type.specs.map((s, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <span className="h-1 w-1 bg-[#FE5F01]" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#inquire"
                    className="mt-5 inline-flex items-center justify-between border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#001647] transition hover:bg-[#001647] hover:text-white"
                  >
                    <span>Inquire About This Type</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. ADVANTAGES OF METAL FIRE RATED DOORS (6 Core Pillars) */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="border-l-2 border-[#B00201] pl-3 text-xs font-bold uppercase tracking-wider text-[#B00201]">
              Protection & Resilience
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
              Advantages of Metal Fire Rated Doors
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Metal fire rated doors are engineered to provide superior fire protection, structural strength, and long-lasting performance in commercial, industrial, healthcare, hospitality, and residential buildings. Designed to withstand high temperatures and prevent the spread of fire and smoke, these certified steel fire doors enhance occupant safety while ensuring compliance with national and international fire safety standards. Their robust construction, corrosion-resistant finish, and low maintenance requirements make them the preferred choice for architects, builders, and facility managers seeking reliable passive fire protection solutions.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((adv, i) => {
              const IconComp = adv.icon;
              return (
                <div
                  key={i}
                  className="border border-slate-200 bg-white p-6 transition-all hover:border-[#001647] hover:shadow-xs"
                >
                  <div className="flex h-10 w-10 items-center justify-center border border-slate-200 bg-slate-50 text-[#001647]">
                    <IconComp className="h-5 w-5 text-[#B00201]" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#001647]">
                    {adv.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {adv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. WHY CHOOSE DORPRIME / BIHARI STEEL SOLUTIONS */}
      <section className="border-b border-slate-200 bg-[#001647] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
                Manufacturing Excellence
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Why Choose DORPRIME™ for Metal Fire Rated Doors
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Bihari Steel Solutions Pvt. Ltd. manufactures certified DORPRIME™ fire doors designed for maximum safety, durability, and statutory life-safety compliance.
              </p>
              <div className="mt-6 font-mono text-xs uppercase tracking-widest text-[#FED3AD]">
                • Precision CNC Laser & Press Brake Engineering
                <br />
                • In-house Quality & Intumescent Seal Testing
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {whyChooseStats.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 border border-white/10 bg-white/5 p-4 backdrop-blur-none"
                  >
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#FE5F01] text-white">
                      <Check className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-semibold text-slate-100">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. TALK TO OUR FIRE DOOR EXPERTS (RFQ & INQUIRY FORM) */}
      <section id="inquire" className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Contact Information */}
            <div className="lg:col-span-5">
              <div className="border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
                Direct Technical Advisory
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
                Talk to Our Fire Door Experts
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Get expert guidance, structural shop drawings, test certifications, and a customized quotation for your commercial or industrial project.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4 border border-slate-200 bg-slate-50 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-slate-200 bg-white text-[#001647]">
                    <Phone className="h-5 w-5 text-[#B00201]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Direct Inquiries</div>
                    <a
                      href="tel:+911204015151"
                      className="block text-base font-bold text-[#001647] hover:text-[#B00201] transition-colors"
                    >
                      +91 1204015151
                    </a>
                    <a
                      href="tel:+919661228176"
                      className="block text-base font-bold text-[#001647] hover:text-[#B00201] transition-colors"
                    >
                      +91 9661228176
                    </a>
                    <div className="text-xs text-slate-500">Mon - Sat: 9:00 AM - 7:00 PM</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 border border-slate-200 bg-slate-50 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-slate-200 bg-white text-[#001647]">
                    <Mail className="h-5 w-5 text-[#B00201]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Technical Sales</div>
                    <a
                      href="mailto:contact@biharisteel.co.in"
                      className="text-base font-bold text-[#001647] hover:text-[#B00201] transition-colors"
                    >
                      contact@biharisteel.co.in
                    </a>
                    <div className="text-xs text-slate-500">Submittals & Tender Specifications</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 border border-slate-200 bg-slate-50 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-slate-200 bg-white text-[#001647]">
                    <Factory className="h-5 w-5 text-[#B00201]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Manufacturing Facility</div>
                    <div className="text-sm font-semibold text-[#001647]">
                      Bihari Steel Solutions Pvt. Ltd.
                    </div>
                    <div className="text-xs text-slate-500">
                      Precision CNC Laser Cutting & Forming Plant, India
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right RFQ Form */}
            <div className="lg:col-span-7">
              <div className="border border-slate-200 bg-white p-8 shadow-xs">
                <h3 className="text-xl font-bold text-[#001647]">
                  Request Quotation & Technical Data Sheet
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Fill out the form below, and our engineering team will get in touch with you shortly.
                </p>

                {isSubmitted ? (
                  <div className="mt-6 border border-emerald-300 bg-emerald-50 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                    <h4 className="mt-3 text-lg font-bold text-emerald-900">
                      Inquiry Received Successfully
                    </h4>
                    <p className="mt-2 text-sm text-emerald-700">
                      Thank you for contacting DORPRIME™. Our technical engineering team is reviewing your project requirements and will contact you within 24 business hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-4 inline-flex items-center justify-center border border-emerald-600 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-800 hover:bg-emerald-100"
                    >
                      Submit Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rajesh Sharma"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#001647] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +91 98765 43210"
                          value={formData.phoneNumber}
                          onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#001647] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Company / Firm Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Apex Infrastructure Ltd."
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#001647] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. rajesh@apexinfra.com"
                          value={formData.emailAddress}
                          onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#001647] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Fire Rating Required
                        </label>
                        <select
                          value={formData.fireRating}
                          onChange={(e) => setFormData({ ...formData, fireRating: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#001647] focus:outline-none"
                        >
                          <option value="60 min">60 Minutes Fire Rating</option>
                          <option value="90 min">90 Minutes Fire Rating</option>
                          <option value="120 min">120 Minutes Fire Rating</option>
                          <option value="Unsure">Require Expert Recommendation</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Configuration Type
                        </label>
                        <select
                          value={formData.doorType}
                          onChange={(e) => setFormData({ ...formData, doorType: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#001647] focus:outline-none"
                        >
                          <option value="Single Leaf Fire Door">Single Leaf Fire Door</option>
                          <option value="Double Leaf Fire Door">Double Leaf Fire Door</option>
                          <option value="Metal Fire Door with Vision Panel">Metal Fire Door with Vision Panel</option>
                          <option value="Metal Acoustic Fire Door">Metal Acoustic Fire Door</option>
                          <option value="Lead Lined Fire Door">Lead Lined Fire Door</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Your Requirement / Project Specifications *
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Please include approximate door dimensions, quantity, core preference (Insulated Rockwool / Honeycomb), project location, and required delivery schedule..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="mt-1 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#001647] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 border border-[#FE5F01] bg-[#FE5F01] py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#E34D00]"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Requirement to Engineers</span>
                    </button>
                    <p className="text-center text-[11px] text-slate-500">
                      Your privacy is protected. We will never share your contact details.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
