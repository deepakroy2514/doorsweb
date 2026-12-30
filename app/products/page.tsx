"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ShieldCheck, 
  Flame, 
  Layers, 
  ArrowRight, 
  Building2, 
  Award, 
  Factory, 
  ChevronRight,
  Phone,
  Mail,
  CheckCircle2,
  Filter,
  Sparkles,
  Volume2,
  Zap,
  Box,
  Eye,
  Wind,
  Home
} from "lucide-react";

export default function ProductsDirectoryPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Products" },
    { id: "fire", label: "Fire Rated Doors" },
    { id: "specialty", label: "Specialty & Medical Doors" },
    { id: "architectural", label: "Architectural Openings" },
  ];

  const productsList = [
    {
      id: "metal-fire-doors",
      name: "Metal Fire Doors",
      category: "fire",
      ratingBadge: "Up to 120 Min Fire Rating",
      image: "/images/metal-fire-door.jpg",
      href: "/products/metal-fire-doors",
      description: "Tested and certified galvanized steel fire-rated doors engineered for high-risk industrial, commercial, and escape stairwell zones.",
      highlights: ["IS 3614 & BS 476 Certified", "Rockwool Core (96 kg/m³)", "1.6mm Heavy GI Sheet", "Vision Lite & Panic Bar Ready"],
      icon: Flame,
    },
    {
      id: "wooden-fire-doors",
      name: "Wooden Fire Doors",
      category: "fire",
      ratingBadge: "Up to 120 Min Fire Resistance",
      image: "/images/wooden-fire-door.jpg",
      href: "/products/wooden-fire-doors",
      description: "Premium solid timber fire doors combining strict life-safety fire resistance with high-end natural veneers and decorative laminates.",
      highlights: ["IS 3614:2021 Compliant", "Natural Veneer / Laminate", "Intumescent Seals", "Acoustic Insulation"],
      icon: Layers,
    },
    {
      id: "fire-doors",
      name: "Fire Doors",
      category: "fire",
      ratingBadge: "120 Min Stability & Integrity (EI 120)",
      image: "/images/fire-door.jpg",
      href: "/products/fire-doors",
      description: "Engineered fire doors certified for up to 120 minutes of fire containment, smoke retardation, and heat insulation under severe exposure.",
      highlights: ["IS 3614:2021 & EN 1634-1", "Single & Double Leaf", "Intumescent Fire Seals", "NBC 2016 Compliant"],
      icon: Flame,
    },
    {
      id: "fire-hose-cabinets",
      name: "Fire Hose Cabinets",
      category: "fire",
      ratingBadge: "IS 3844 & NBC 2016 Compliant",
      image: "/images/fire-hose-cabinet.jpg",
      href: "/products/fire-hose-cabinets",
      description: "Heavy-gauge steel enclosures for swinging hose reels, fire extinguishers, and landing valves with quick emergency break-glass access.",
      highlights: ["GI / MS / SS Construction", "RAL 3000 Signal Red", "Single & Double Door", "Recessed or Wall Mount"],
      icon: Box,
    },
    {
      id: "shaft-doors",
      name: "Shaft Doors",
      category: "fire",
      ratingBadge: "120 Min Vertical Fire Barrier",
      image: "/images/shaft-door.jpg",
      href: "/products/shaft-doors",
      description: "Steel access doors designed for electrical ducts, plumbing risers, and utility shafts to stop vertical chimney-effect fire spread.",
      highlights: ["IS 3614:2021 Standard", "Cam & Master Keyed Locks", "Flush Rebate Frame", "Corrosion Proof Powder Coat"],
      icon: ShieldCheck,
    },
    {
      id: "clean-room-doors",
      name: "Clean Room Doors",
      category: "specialty",
      ratingBadge: "cGMP & ISO 14644 Compliant",
      image: "/images/clean-room-door.jpg",
      href: "/products/clean-room-doors",
      description: "Airtight, seamless hygienic doors designed to maintain room differential pressures and eliminate bacterial contamination.",
      highlights: ["4-Side Airtight Gaskets", "SS 304 or Powder Coated GI", "Flush Double Glazed Vision", "Interlock System Ready"],
      icon: Wind,
    },
    {
      id: "acoustic-doors",
      name: "Acoustic Doors",
      category: "specialty",
      ratingBadge: "Up to 42 dB Sound Reduction",
      image: "/images/acoustic-door.jpg",
      href: "/products/acoustic-doors",
      description: "Dual-performance doors combining sound attenuation with certified fire resistance for recording studios, theaters, and plant rooms.",
      highlights: ["Up to 42 dB STC Rating", "Viscoelastic Damping", "Drop Down Bottom Seals", "Metal & Timber Options"],
      icon: Volume2,
    },
    {
      id: "lead-lined-doors",
      name: "Lead Lined Doors",
      category: "specialty",
      ratingBadge: "AERB Certified Radiation Shielding",
      image: "/images/lead-lined-door.jpg",
      href: "/products/lead-lined-doors",
      description: "Pure chemical lead sheet lined doors for hospital radiology suites, X-ray rooms, and CT scan facilities to block ionizing radiation.",
      highlights: ["1.0mm to 3.5mm+ Pb Lead", "Overlap Joint Protection", "Heavy-Duty Pivot Hinges", "Lead Glass Lites Available"],
      icon: Zap,
    },
    {
      id: "flush-door",
      name: "Flush Doors",
      category: "architectural",
      ratingBadge: "IS 2202 Certified Precision Timber",
      image: "/images/flush-door.jpg",
      href: "/products/flush-door",
      description: "Modern solid core flush doors manufactured with seasoned hardwood timber and finished in high-pressure laminates or natural veneers.",
      highlights: ["BWP Grade Synthetic Resin", "High Dimensional Stability", "Laminate / Veneer Finish", "Warp & Termite Resistant"],
      icon: Layers,
    },
    {
      id: "upvc-door",
      name: "UPVC Doors",
      category: "architectural",
      ratingBadge: "Multi-Chamber Weatherproof Profile",
      image: "/images/upvc-door.jpg",
      href: "/products/upvc-door",
      description: "Thermally insulated, weatherproof, and sound-dampening UPVC casement, sliding, and French doors for modern residential and commercial facades.",
      highlights: ["Multi-Chamber Energy Saving", "Multi-Point Security Locks", "100% Rust & Termite Proof", "UV-Resistant Formulation"],
      icon: Building2,
    },
    {
      id: "upvc-window",
      name: "UPVC Windows",
      category: "architectural",
      ratingBadge: "Soundproof & Energy Efficient",
      image: "/images/upvc-window.jpg",
      href: "/products/upvc-window",
      description: "High-performance sliding and casement UPVC windows with double-glazing options for dust isolation, thermal insulation, and storm resistance.",
      highlights: ["High Wind-Load Tolerance", "Double Glazed Acoustic Glass", "EPDM Weather Seals", "Low Maintenance Profile"],
      icon: Sparkles,
    },
    {
      id: "steel-doors-wooden-finish",
      name: "Steel Doors (Wooden Finish)",
      category: "architectural",
      ratingBadge: "GPSP Steel with Wood Grain",
      image: "/images/steel-doors-wooden-finish.jpg",
      href: "/products/steel-doors-wooden-finish",
      description: "Manufactured from GPSP steel that exudes the warmth and elegance of natural wood. 100% termite proof, warp-free, and lock-formed.",
      highlights: ["Wood Grain Sublimation", "Termite & Borer Proof", "Honeycomb / Rockwool Core", "Lock-Formed Edges"],
      icon: Home,
    },
    {
      id: "steel-doors-wooden-finish-emboss",
      name: "Steel Doors with Emboss",
      category: "architectural",
      ratingBadge: "Classical Deep Embossed Relief",
      image: "/images/steel-doors-wooden-finish-emboss.jpg",
      href: "/products/steel-doors-wooden-finish-emboss",
      description: "Deeply embossed classical panel designs (DP-101 to DP-108) with authentic wood grain finish and optional integrated mesh doors.",
      highlights: ["DP-101 to DP-108 Designs", "Optional Mosquito Mesh Door", "High-Tonnage Hydraulic Press", "Grand Villa Double Doors"],
      icon: Sparkles,
    },
    {
      id: "cable-tray",
      name: "Cable Trays & Angle Racks",
      category: "specialty",
      ratingBadge: "Industrial Cable Management",
      image: "/images/cable-tray.jpg",
      href: "/products/cable-tray",
      description: "High-strength perforated & ladder type cable trays manufactured with CNC precision for safe, organized industrial and commercial cable routing.",
      highlights: ["Hot Dip Galvanized / Pre-GI", "Perforated & Ladder Profiles", "High Load Capacity", "Slotted Angle Storage Racks"],
      icon: Layers,
    },
    {
      id: "almirah",
      name: "Steel Almirahs & Lockers",
      category: "specialty",
      ratingBadge: "Secure Steel Storage",
      image: "/images/almirah.jpg",
      href: "/products/almirah",
      description: "Heavy CRCA steel almirahs and cupboards for homes, offices, and institutions. Anti-rust powder coating and multi-lever brass deadlocks.",
      highlights: ["Heavy CRCA Steel Sheet", "Multi-Lever Safety Locks", "Spacious Interior Shelving", "Scratch-Resistant Powder Coat"],
      icon: Box,
    },
  ];

  const filteredProducts = activeCategory === "all" 
    ? productsList 
    : productsList.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#001647] text-white pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#001647] via-[#051c52] to-[#001647] opacity-95" />
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-[#FE5F01]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-[#B00201]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center space-x-2 text-xs text-slate-300 mb-6 uppercase tracking-wider font-semibold">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <span className="text-[#FE5F01]">Our Products</span>
          </nav>

          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
              <Flame className="h-4 w-4 text-[#FE5F01]" />
              <span>India’s Complete Certified Architectural & Fire Door Lineup</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Engineered Fire Doors & Specialty Architectural Openings
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Explore our comprehensive range of certified fire doors and specialty engineered openings — metal fire doors, wooden fire doors, fire doors, clean room doors, acoustic soundproof doors, lead-lined radiation shielding doors, and heavy-duty shaft access systems.
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10">
              <div>
                <span className="block text-2xl sm:text-3xl font-black text-[#FE5F01]">120 Min</span>
                <span className="text-xs text-slate-300">Max Fire Rating</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-black text-white">5,00,000+</span>
                <span className="text-xs text-slate-300">Openings Supplied</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-black text-white">100%</span>
                <span className="text-xs text-slate-300">Certified Compliance</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-black text-[#FE5F01]">Zero</span>
                <span className="text-xs text-slate-300">Tolerance CNC Build</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY FILTER TABS */}
      <section className="sticky top-24 z-30 bg-white border-b border-slate-200 shadow-xs">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
              <Filter className="h-4 w-4 text-[#B00201]" />
              <span>Filter Categories:</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xs transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-[#001647] text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCTS GRID */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((prod) => {
              const IconComp = prod.icon;
              return (
                <div
                  key={prod.id}
                  className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col group"
                >
                  {/* Image Card */}
                  <div className="relative h-64 w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={prod.image}
                      alt={prod.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                    <div className="absolute top-3 left-3 bg-[#001647] text-white text-[10px] font-bold px-3 py-1 uppercase tracking-wider rounded-xs shadow">
                      {prod.ratingBadge}
                    </div>

                    <div className="absolute bottom-3 right-3 h-8 w-8 bg-white/90 backdrop-blur-xs rounded-full flex items-center justify-center text-[#B00201] shadow">
                      <IconComp className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-[#001647] group-hover:text-[#B00201] transition-colors mb-2">
                        {prod.name}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                        {prod.description}
                      </p>

                      <div className="bg-slate-50 p-3.5 rounded border border-slate-100 mb-6">
                        <ul className="space-y-1.5 text-xs text-slate-700">
                          {prod.highlights.map((h, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#FE5F01] shrink-0" />
                              <span className="font-medium">{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Link
                      href={prod.href}
                      className="inline-flex items-center justify-between bg-[#001647] hover:bg-[#B00201] text-white py-2.5 px-4 text-xs font-bold uppercase tracking-wider transition-colors rounded-xs shadow-sm"
                    >
                      <span>Explore Specifications</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION BANNER */}
      <section className="py-16 bg-[#001647] text-white border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FE5F01]">
            Custom Architectural Engineering
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight max-w-2xl mx-auto">
            Can’t Find the Exact Door Specification for Your Project?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Our technical engineering desk designs bespoke fire openings, specialized sliding systems, acoustic dampening assemblies, and lead shielding solutions to match precise BOQ specifications.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#B00201] hover:bg-[#840000] text-white px-8 py-3.5 text-xs font-bold uppercase tracking-wider transition-all shadow-lg hover:shadow-[#B00201]/30 rounded-xs"
            >
              <span>Connect with Door Experts</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href="tel:+911204015151"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors rounded-xs"
            >
              <Phone className="h-3.5 w-3.5 text-[#FE5F01]" />
              <span>Call: +91 1204015151</span>
            </a>
            <a
              href="tel:+919661228176"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors rounded-xs"
            >
              <Phone className="h-3.5 w-3.5 text-[#FE5F01]" />
              <span>Call: +91 9661228176</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
