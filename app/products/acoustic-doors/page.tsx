"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ShieldCheck, 
  Flame, 
  Volume2, 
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
  VolumeX,
  Layers
} from "lucide-react";

export default function AcousticDoorsPage() {
  // Form submission state
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    companyName: "",
    emailAddress: "",
    fireRating: "120 min",
    doorType: "Metal Acoustic Fire Door",
    decibelRequirement: "40 - 45 dB",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeSpecTab, setActiveSpecTab] = useState<"metal" | "wooden">("metal");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  // 4 Key Features
  const keyFeatures = [
    {
      number: "01",
      title: "Fire Resistance Ratings",
      desc: "Our fire cum acoustic doors are available in multiple fire resistance ratings including 60 minutes, 90 minutes, and 120 minutes, ensuring reliable protection during fire emergencies.",
    },
    {
      number: "02",
      title: "Dual Performance Construction",
      desc: "Engineered using high-quality steel or wooden structures, these doors provide both fire protection and superior acoustic insulation in a single certified solution.",
    },
    {
      number: "03",
      title: "Acoustic Fire-Resistant Core",
      desc: "The door leaf is filled with high-density mineral wool, viscoelastic damping rubber sheets, and acoustic core materials that ensure excellent sound insulation while maintaining fire resistance.",
    },
    {
      number: "04",
      title: "Smoke & Heat Sealing",
      desc: "Advanced perimeter intumescent gaskets and mechanical drop seals prevent the passage of smoke, heat, and airborne sound, maintaining a controlled indoor environment.",
    },
  ];

  // Types of Acoustic Fire Doors
  const doorTypes = [
    {
      id: "metal-acoustic",
      title: "Metal Acoustic Fire Door",
      badge: "Heavy-Duty & Plant Rooms",
      image: "/images/metal-acoustic-door-v2.png",
      desc: "Constructed from heavy galvanized sheet steel with perimeter compression acoustic gaskets and automatic mechanical bottom drop seals. Ideal for mechanical plant rooms, generator suites, electrical switchgear rooms, and industrial production bays.",
      specs: ["Leaf Thickness: 60mm", "Rating: Up to 120 Min", "Acoustic: Up to 42 dB", "Core: Mineral Wool + Rubber"],
    },
    {
      id: "wooden-acoustic",
      title: "Wooden Acoustic Fire Door",
      badge: "Theaters & Studios",
      image: "/images/wooden-acoustic-door-v2.png",
      desc: "Finished in fine natural architectural wood veneers or decorative high-pressure laminates with heavy multi-layer acoustic damping. Designed for recording studios, cinema auditoriums, broadcast suites, and executive boardroom entrances.",
      specs: ["Leaf Thickness: 75mm", "Rating: Up to 120 Min", "Acoustic: Up to 42 dB", "Core: Hardwood + Damping"],
    },
  ];

  // Advantages
  const advantages = [
    {
      title: "Prevents Spread Of Fire, Smoke & Sound",
      desc: "These doors act as a high-integrity barrier that restricts the spread of fire, smoke, and noise between different zones, ensuring superior compartmentalization and acoustic privacy.",
      icon: Flame,
    },
    {
      title: "Ensures Safe Evacuation Time",
      desc: "Designed to withstand catastrophic fire exposure for up to 120 minutes, these doors grant building occupants safe egress through corridors and protected stairwells.",
      icon: Clock,
    },
    {
      title: "Enhances Safety & Acoustic Comfort",
      desc: "They satisfy all statutory fire life-safety regulations while significantly attenuating disruptive noise levels (up to 42 dB), vastly improving occupant comfort and focus.",
      icon: VolumeX,
    },
    {
      title: "Dual Performance Efficiency",
      desc: "Combines certified fire resistance and specialized acoustic soundproofing into a single engineered door assembly, eliminating the complexity and cost of separate systems.",
      icon: Layers,
    },
    {
      title: "Ideal For Sensitive Environments",
      desc: "The premier choice for recording studios, healthcare consultation rooms, cinema multiplexes, educational auditoriums, and hotel conference ballrooms.",
      icon: Building2,
    },
    {
      title: "Durable & Long-Lasting Performance",
      desc: "Fabricated from precision-formed steel and premium kiln-seasoned hardwoods, these assemblies endure heavy daily duty cycles with minimal maintenance.",
      icon: CheckCircle2,
    },
  ];

  // Why Choose Us
  const whyChooseStats = [
    "100% Certified Fire & Acoustic Door Manufacturing",
    "5,00,000+ Industrial & Architectural Doors Supplied",
    "Laboratory Tested Sound Attenuation Up to 42 dB (ASTM-E90)",
    "Certified Rock Wool & Viscoelastic Damping Infill",
    "Decades of Heavy-Duty Industrial Engineering",
    "Tested & Certified to IS 3614:2021 & BS 476 Standards",
    "Both Hollow Metal Steel & Architectural Timber Options",
    "Complete Technical Design, CAD Submittals & Site Support",
  ];

  return (
    <div className="bg-white text-[#0F172A]">
      {/* 1. HERO & BREADCRUMB SECTION */}
      <section className="relative border-b border-slate-200 bg-[#001647] py-14 text-white lg:py-20">
        {/* Subtle architectural background */}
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
            <span className="text-[#FE5F01]">Acoustic Doors</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
              <span>Bihari Steel Solutions Pvt. Ltd.</span>
              <span className="text-white/40">•</span>
              <span className="text-white">DORPRIME™</span>
            </div>

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
              Fire Cum Acoustic Doors
            </h1>

            <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-[#FED3AD]">
              STRONG DOORS. SAFE SPACES.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Engineered soundproof fire-rated doors delivering certified sound attenuation up to 42 dB and up to 120-minute fire containment. Tested to ASTM-E90 & IS 3614:2021 standards.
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

      {/* 2. HERO IMAGE (Full Width Architectural Acoustic Door Banner) */}
      <section className="border-b border-slate-200 bg-slate-100 py-6">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative overflow-hidden border border-slate-200 bg-white shadow-xs">
            <Image
              src="/images/acoustic-doors-banner-v2.png"
              alt="High-performance acoustic cum fire-rated doors installed in commercial facility"
              width={2560}
              height={720}
              priority
              className="h-[300px] sm:h-[400px] lg:h-[460px] w-full object-cover"
            />
            <div className="absolute bottom-3 left-3 bg-[#001647]/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
              Soundproof Fire Egress Installation • ASTM-E90 & IS 3614:2021 Certified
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
                Dual-Action Fire & Noise Barrier
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
                Fire Cum Acoustic Doors
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  Fire cum acoustic doors are specially designed to provide both high fire resistance and sound insulation, ensuring life safety and noise control in critical environments. Manufactured using high-quality steel or engineered hardwood with specialized acoustic and fire-resistant core infill, these doors offer superior protection while maintaining a quiet and secure indoor environment.
                </p>
                <p>
                  Ideal for commercial, industrial, healthcare, hospitality, and institutional spaces, they comply with certified fire integrity and laboratory-tested acoustic decibel reduction standards.
                </p>
              </div>

              {/* Quick Spec Matrix */}
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 border-t border-slate-200 pt-6">
                <div className="border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Fire Rating</div>
                  <div className="mt-1 text-xl font-extrabold text-[#B00201]">Up to 120 Min</div>
                  <div className="text-[11px] text-slate-500">Stability & Insulation</div>
                </div>
                <div className="border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Sound Reduction</div>
                  <div className="mt-1 text-xl font-extrabold text-[#001647]">Up to 42 dB</div>
                  <div className="text-[11px] text-slate-500">Tested to ASTM-E90</div>
                </div>
                <div className="border border-slate-200 bg-slate-50 p-4 col-span-2 sm:col-span-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Standards</div>
                  <div className="mt-1 text-xl font-extrabold text-[#FE5F01]">ASTM-E90</div>
                  <div className="text-[11px] text-slate-500">IS 3614:2021 / BS 476</div>
                </div>
              </div>
            </div>

            {/* Side Image Showcase */}
            <div className="lg:col-span-5">
              <div className="border border-slate-200 bg-white p-2 shadow-xs">
                <div className="relative overflow-hidden bg-slate-50">
                  <Image
                    src="/images/acoustic-doors-showcase-v2.png"
                    alt="DORPRIME Heavy-Duty Acoustic Fire Door with Compression Drop Seals"
                    width={1536}
                    height={1024}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div className="mt-2 text-center text-xs font-semibold text-slate-600">
                  DORPRIME™ Heavy-Duty Acoustic Fire Door Assembly
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PERFORMANCE & FEATURES SECTION */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
              Laboratory Tested Protection
            </div>
            <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
              Fire Cum Acoustic Door Performance & Features
            </h3>
            <p className="mt-4 text-base text-slate-600">
              Engineered with advanced acoustic core infill and continuous perimeter compression gaskets to provide unmatched noise dampening and thermal containment.
            </p>
          </div>

          {/* 6 Performance badges matching source page */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: "120 min. fire resistance", detail: "Continuous integrity and radiant heat containment" },
              { label: "High acoustic insulation", detail: "Viscoelastic damping dampens airborne & structure-borne noise" },
              { label: "Smoke & sound sealing system", detail: "Automatic mechanical bottom drop seal & perimeter gaskets" },
              { label: "Mineral wool infilled", detail: "High-density rockwool core with acoustic sound-absorbing matrix" },
              { label: "Up to 42 dB sound reduction", detail: "Rigorous laboratory tested sound transmission class (STC)" },
              { label: "Heavy-duty tested hardware", detail: "UL-listed panic exit hardware and heavy-duty ball bearing hinges" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 border border-slate-200 bg-white p-5 transition-colors hover:border-[#001647]"
              >
                <div className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#001647] text-white">
                  <Check className="h-3.5 w-3.5 text-[#FE5F01]" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#001647]">{item.label}</div>
                  <div className="mt-1 text-xs text-slate-500">{item.detail}</div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm text-slate-600 italic">
            Fire cum acoustic doors eliminate the compromise between life safety and acoustic quietude, ensuring optimal performance for modern sensitive architectural spaces.
          </p>
        </div>
      </section>

      {/* 5. KEY FEATURES (01 to 04 Grid) */}
      <section className="border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="border-l-2 border-[#001647] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
              Engineered Construction
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
              Key Features of Acoustic Fire Rated Doors
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Built to rigorous international testing protocols for high acoustic decibel isolation and high fire ratings.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {keyFeatures.map((feat) => (
              <div
                key={feat.number}
                className="relative border border-slate-200 bg-white p-6 transition-all hover:border-[#001647] hover:shadow-xs"
              >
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

      {/* 6. SPECIFICATIONS (DUAL TABS: METAL ACOUSTIC VS WOODEN ACOUSTIC) */}
      <section id="specifications" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
              Technical Data
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
              Specifications of Acoustic Fire Rated Doors
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Detailed technical dimensions, decibel attenuation ratings, core damping materials, and tested standards.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="mt-8 flex border-b border-slate-200">
            <button
              onClick={() => setActiveSpecTab("metal")}
              className={`flex items-center gap-2 border-b-2 px-6 py-3 text-sm font-bold uppercase tracking-wider transition ${
                activeSpecTab === "metal"
                  ? "border-[#B00201] text-[#B00201] bg-white"
                  : "border-transparent text-slate-600 hover:text-[#001647]"
              }`}
            >
              <span>Metal Acoustic Fire Door (60mm)</span>
            </button>
            <button
              onClick={() => setActiveSpecTab("wooden")}
              className={`flex items-center gap-2 border-b-2 px-6 py-3 text-sm font-bold uppercase tracking-wider transition ${
                activeSpecTab === "wooden"
                  ? "border-[#B00201] text-[#B00201] bg-white"
                  : "border-transparent text-slate-600 hover:text-[#001647]"
              }`}
            >
              <span>Wooden Acoustic Fire Door (75mm)</span>
            </button>
          </div>

          {/* TAB 1: METAL ACOUSTIC SPECIFICATIONS */}
          {activeSpecTab === "metal" && (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-8">
                <div className="border border-slate-200 bg-white">
                  <div className="border-b border-slate-200 bg-[#001647] px-6 py-4 text-white">
                    <h3 className="text-lg font-bold">
                      Specifications of Metal Acoustic Fire Door
                    </h3>
                    <p className="text-xs text-slate-300">
                      Heavy galvanized steel construction with viscoelastic rubber sheet & mineral wool damping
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
                        <td className="px-6 py-3.5 text-[#B00201] font-bold">120 min.</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Criteria</td>
                        <td className="px-6 py-3.5">Stability and Integrity & 30 minutes Insulation</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Door Thickness</td>
                        <td className="px-6 py-3.5">60mm</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Steel Sheet Thickness</td>
                        <td className="px-6 py-3.5">1.2mm – 1.6mm (GI Sheet)</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Core Material</td>
                        <td className="px-6 py-3.5 font-semibold text-[#001647]">Mineral wool + Rubber Sheet (Viscoelastic Damping)</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Frame Section</td>
                        <td className="px-6 py-3.5">100mm X 57mm, 125mm X 60mm</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Finish</td>
                        <td className="px-6 py-3.5">Powder Coated / Stainless Steel (SS 304 / SS 316)</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Standards</td>
                        <td className="px-6 py-3.5 font-bold text-[#FE5F01]">ASTM-E90 & IS 3614:2021</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* CAD Technical Drawing Card */}
              <div className="lg:col-span-4">
                <div className="border border-slate-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#001647]">
                      CAD Section Detail
                    </span>
                    <span className="border border-[#B00201]/30 bg-[#FEF2F2] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#B00201]">
                      Metal Acoustic (60mm)
                    </span>
                  </div>
                  
                  <div className="mt-4 flex items-center justify-center bg-white p-2 border border-slate-100">
                    <Image
                      src="/images/metal-acoustic-door-section.png"
                      alt="Metal Acoustic Fire Door Section Detail - Frame 100/125mm and Shutter 60mm"
                      width={2560}
                      height={1400}
                      className="h-auto w-full object-contain"
                    />
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <div className="text-xs font-bold text-[#001647]">
                      Metal Acoustic Fire Door Section Detail
                    </div>
                    <div className="mt-1 space-y-1 text-[11px] text-slate-500 font-mono">
                      <div>• Frame Profile: 100mm × 57mm / 125mm × 60mm</div>
                      <div>• Shutter Leaf: 60mm acoustic damped core</div>
                      <div>• Sealing: Compression perimeter gasket + drop seal</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: WOODEN ACOUSTIC SPECIFICATIONS */}
          {activeSpecTab === "wooden" && (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-8">
                <div className="border border-slate-200 bg-white">
                  <div className="border-b border-slate-200 bg-[#001647] px-6 py-4 text-white">
                    <h3 className="text-lg font-bold">
                      Specifications of Wooden Acoustic Fire Door
                    </h3>
                    <p className="text-xs text-slate-300">
                      Seasoned hardwood frame with 75mm multi-layer acoustic mineral wool & viscoelastic rubber core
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
                        <td className="px-6 py-3.5 text-[#B00201] font-bold">120 min.</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Criteria</td>
                        <td className="px-6 py-3.5">Stability and Integrity with Insulation</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Door Thickness</td>
                        <td className="px-6 py-3.5">75mm (High Soundproofing)</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Type of Wood</td>
                        <td className="px-6 py-3.5 font-semibold text-[#001647]">Hardwood Red Meranti / Teakwood (2nd Class Ivory Teak)</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Core Material</td>
                        <td className="px-6 py-3.5 font-semibold text-[#001647]">Mineral wool + Rubber Sheet (Viscoelastic Damping)</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Frame Section</td>
                        <td className="px-6 py-3.5">140mm X 70mm</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Finish</td>
                        <td className="px-6 py-3.5">Laminate / Veneer / Commercial Ply / Polyurethane Polish</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-3.5 font-bold text-[#001647]">Standards</td>
                        <td className="px-6 py-3.5 font-bold text-[#FE5F01]">ASTM-E90 & IS 3614:2021</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* CAD Technical Drawing Card */}
              <div className="lg:col-span-4">
                <div className="border border-slate-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#001647]">
                      CAD Section Detail
                    </span>
                    <span className="border border-[#B00201]/30 bg-[#FEF2F2] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#B00201]">
                      Wooden Acoustic (75mm)
                    </span>
                  </div>
                  
                  <div className="mt-4 flex items-center justify-center bg-white p-2 border border-slate-100">
                    <Image
                      src="/images/wooden-acoustic-door-section.png"
                      alt="Wooden Acoustic Fire Door Section Detail - Frame 140x70mm and Shutter 75mm"
                      width={2560}
                      height={1400}
                      className="h-auto w-full object-contain"
                    />
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <div className="text-xs font-bold text-[#001647]">
                      Wooden Acoustic Fire Door Section Detail
                    </div>
                    <div className="mt-1 space-y-1 text-[11px] text-slate-500 font-mono">
                      <div>• Frame Profile: 140mm × 70mm hardwood frame</div>
                      <div>• Shutter Leaf: 75mm acoustic composite core</div>
                      <div>• Sealing: Heavy acoustic perimeter compression gasket</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. TYPES OF ACOUSTIC FIRE RATED DOORS */}
      <section className="border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="border-l-2 border-[#001647] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
              Product Configurations
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
              Types of Acoustic Fire Rated Doors
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Engineered in both hollow metal steel and architectural timber variants to match industrial and luxury decorative interiors.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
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
                    sizes="(max-width: 768px) 100vw, 50vw"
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
                    <ul className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-500">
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

      {/* 8. ADVANTAGES OF FIRE CUM ACOUSTIC DOORS (6 Core Pillars) */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="border-l-2 border-[#B00201] pl-3 text-xs font-bold uppercase tracking-wider text-[#B00201]">
              Acoustic Silence & Life Safety
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
              Advantages Of Fire Cum Acoustic Doors
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Fire cum acoustic doors provide an ideal combination of safety, acoustic decibel insulation, and heavy-duty structural durability. Designed to contain fire and toxic smoke while eliminating sound transmission, these doors are widely specified across broadcast studios, hospitals, commercial complexes, and hospitality venues.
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
                Manufacturing Precision
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Why Choose DORPRIME™ For Acoustic Doors
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Bihari Steel Solutions Pvt. Ltd. manufactures certified DORPRIME™ fire cum acoustic doors engineered for certified acoustic isolation and statutory life safety.
              </p>
              <div className="mt-6 font-mono text-xs uppercase tracking-widest text-[#FED3AD]">
                • Multi-Layered Viscoelastic Damping Integration
                <br />
                • Automated CNC Press-Brake & Wood Calibration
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
                Acoustic Engineering Advisory
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
                Talk to Our Acoustic Door Experts
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Get expert guidance on STC decibel ratings, acoustic laboratory test certificates, CAD shop drawings, and custom project quotations.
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
                    <div className="text-xs text-slate-500">Acoustic Reports & Tender Specs</div>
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
                      Industrial Steel & Acoustic Door Division, India
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right RFQ Form */}
            <div className="lg:col-span-7">
              <div className="border border-slate-200 bg-white p-8 shadow-xs">
                <h3 className="text-xl font-bold text-[#001647]">
                  Request Quotation & Acoustic Test Reports
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Fill out the form below, and our acoustic engineering team will get in touch with you shortly.
                </p>

                {isSubmitted ? (
                  <div className="mt-6 border border-emerald-300 bg-emerald-50 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                    <h4 className="mt-3 text-lg font-bold text-emerald-900">
                      Inquiry Received Successfully
                    </h4>
                    <p className="mt-2 text-sm text-emerald-700">
                      Thank you for contacting DORPRIME™. Our engineering team is reviewing your acoustic and fire rating specifications and will respond within 24 business hours.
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
                          placeholder="e.g. Alok Mathur"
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
                          placeholder="e.g. CineSound Studios"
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
                          placeholder="e.g. alok@cinesound.in"
                          value={formData.emailAddress}
                          onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#001647] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Acoustic Door Type
                        </label>
                        <select
                          value={formData.doorType}
                          onChange={(e) => setFormData({ ...formData, doorType: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#001647] focus:outline-none"
                        >
                          <option value="Metal Acoustic Fire Door">Metal Acoustic (60mm)</option>
                          <option value="Wooden Acoustic Fire Door">Wooden Acoustic (75mm)</option>
                          <option value="Double Leaf Acoustic">Double Leaf Acoustic</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Sound Insulation (STC)
                        </label>
                        <select
                          value={formData.decibelRequirement}
                          onChange={(e) => setFormData({ ...formData, decibelRequirement: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#001647] focus:outline-none"
                        >
                          <option value="35 - 38 dB">STC 35 - 38 dB (Standard)</option>
                          <option value="40 - 45 dB">STC 40 - 45 dB (High Isolation)</option>
                          <option value="45+ dB">STC 45+ dB (Heavy Studio)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Fire Rating
                        </label>
                        <select
                          value={formData.fireRating}
                          onChange={(e) => setFormData({ ...formData, fireRating: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#001647] focus:outline-none"
                        >
                          <option value="60 min">60 Minutes Fire Rating</option>
                          <option value="90 min">90 Minutes Fire Rating</option>
                          <option value="120 min">120 Minutes Fire Rating</option>
                          <option value="Non-Fire">Non-Fire Rated (Acoustic Only)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Project Specifications & Dimensions *
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Please include required door dimensions, wall aperture details, decibel isolation target, hardware requirements (panic bars, drop seals), and project location..."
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
