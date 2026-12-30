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
  HelpCircle,
  Trees
} from "lucide-react";

export default function WoodenFireDoorsPage() {
  // Form submission state
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    companyName: "",
    emailAddress: "",
    fireRating: "120 min",
    doorType: "Single Leaf Wooden Fire Door",
    finish: "Natural Wood Veneer",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  // 4 Key Features
  const keyFeatures = [
    {
      number: "01",
      title: "Fire Resistance Ratings",
      desc: "Available in multiple fire resistance ratings including 30 minutes, 60 minutes, 90 minutes, and 120 minutes, ensuring dependable compartment protection in case of emergencies.",
    },
    {
      number: "02",
      title: "Premium Wooden Construction",
      desc: "Manufactured using high-quality hardwood or engineered wood, these doors provide excellent structural strength, durability, and a refined appearance suitable for modern interiors.",
    },
    {
      number: "03",
      title: "Fire Resistant Core",
      desc: "The core is filled with fire-retardant materials such as high-density mineral wool, calcium silicate board, or solid core composites that maintain structural integrity under high temperatures.",
    },
    {
      number: "04",
      title: "Smoke & Heat Sealing",
      desc: "Equipped with heavy-duty intumescent seals that expand up to 25x under heat to block smoke, toxic fumes, and radiant heat transfer during fire incidents.",
    },
  ];

  // Types of Wooden Fire Doors
  const doorTypes = [
    {
      id: "single-leaf",
      title: "Single Leaf Wooden Fire Doors",
      badge: "Standard Interior Egress",
      image: "/images/single-leaf-wooden-door-v2.png",
      desc: "Ideal for hotel guestrooms, corporate meeting suites, hospital corridors, executive offices, and residential apartments where elegant timber appearance must meet stringent fire ratings.",
      specs: ["Width: Up to 1200mm", "Height: Up to 2400mm", "Rating: 30 / 60 / 120 Min", "Core: Mineral Wool + Silicate"],
    },
    {
      id: "double-leaf",
      title: "Double Leaf Wooden Fire Doors",
      badge: "Ballrooms & Wide Passages",
      image: "/images/double-leaf-wooden-door-v2.png",
      desc: "Engineered for wide evacuation corridors in luxury hotels, convention centers, auditoriums, and corporate headquarters with rebated timber astragal and concealed door coordinators.",
      specs: ["Width: Up to 2400mm", "Height: Up to 2400mm", "Rating: 30 / 60 / 120 Min", "Hardware: Concealed Closers"],
    },
  ];

  // Advantages
  const advantages = [
    {
      title: "Prevents Spread of Fire and Smoke",
      desc: "Wooden fire rated doors act as an effective barrier that slows down the spread of fire, heat, and smoke between different areas, helping to contain fire within a compartment.",
      icon: Flame,
    },
    {
      title: "Ensures Safe Evacuation Time",
      desc: "These doors are designed to withstand fire for a specified duration (up to 120 minutes), giving occupants sufficient time to evacuate safely during emergency situations.",
      icon: Clock,
    },
    {
      title: "Enhances Building Fire Safety Compliance",
      desc: "Installing certified fire doors guarantees strict adherence to the National Building Code (NBC India), local fire authority bylaws, and IS 3614:2021 life-safety standards.",
      icon: Award,
    },
    {
      title: "Aesthetic Appeal With Safety",
      desc: "Unlike standard utilitarian metal doors, wooden fire doors offer a luxury architectural look with real wood veneer or high-pressure laminate finishes, seamlessly blending with premium interior decor.",
      icon: Sparkles,
    },
    {
      title: "High Structural Stability",
      desc: "Engineered timber cores and kiln-seasoned hardwood stiles provide exceptional rigidity and dimensional stability, ensuring the door resists warping even under thermal fire stress.",
      icon: ShieldCheck,
    },
    {
      title: "Durable & Long-Lasting Performance",
      desc: "Manufactured with chemically treated anti-termite wood and non-combustible core materials, these doors offer decades of reliable service life with minimal maintenance.",
      icon: CheckCircle2,
    },
  ];

  // Why Choose Us
  const whyChooseStats = [
    "100% Certified Fire Door Manufacturing",
    "5,00,000+ Fire Doors & Frames Supplied Across India",
    "Hardwood Red Meranti / Ivory Teak Construction",
    "Certified Rock Wool & Calcium Silicate Fire Core",
    "Decades of Precision Woodworking Experience",
    "IS 3614:2021 & BS 476 Fully Tested Assemblies",
    "Luxury Natural Veneer, Laminate & Polyurethane Finishes",
    "Complete Design, Submittal & Site Installation Support",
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
            <span className="text-[#FE5F01]">Wooden Fire Doors</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
              <span>Bihari Steel Solutions Pvt. Ltd.</span>
              <span className="text-white/40">•</span>
              <span className="text-white">DORPRIME™</span>
            </div>

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
              Wooden Fire Doors
            </h1>

            <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-[#FED3AD]">
              STRONG DOORS. SAFE SPACES.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Engineered hardwood and timber composite fire-rated doors combining architectural interior beauty with certified life-safety containment. Tested to IS 3614:2021 & BS 476 standards.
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

      {/* 2. HERO IMAGE (Full Width Architectural Timber Door Banner) */}
      <section className="border-b border-slate-200 bg-slate-100 py-6">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative overflow-hidden border border-slate-200 bg-white shadow-xs">
            <Image
              src="/images/wooden-fire-banner-v2.png"
              alt="High-performance architectural wooden fire-rated doors installed in luxury commercial interior"
              width={1600}
              height={520}
              priority
              className="h-[300px] sm:h-[400px] lg:h-[460px] w-full object-cover"
            />
            <div className="absolute bottom-3 left-3 bg-[#001647]/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
              Architectural Timber Fire Doors • IS 3614:2021 Certified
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
                Aesthetic Life Safety Solutions
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
                Wooden Fire Rated Doors
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  Wooden fire rated doors are specially engineered to resist fire, heat, and smoke for a specified period, ensuring life safety during emergencies without sacrificing the visual elegance of natural timber. Manufactured using seasoned hardwood framing and non-combustible core materials, these doors deliver reliable passive fire protection while complying with certified safety standards.
                </p>
                <p>
                  Every door leaf is constructed with intumescent fire gaskets, heavy-duty hinge reinforcements, and fire-retardant glues to prevent ignition and catastrophic burn-through. Finished with premium natural wood veneers or high-pressure laminates, they blend effortlessly with high-end interior architecture.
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
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Door Thickness</div>
                  <div className="mt-1 text-xl font-extrabold text-[#001647]">50mm / 55mm</div>
                  <div className="text-[11px] text-slate-500">Calibrated Solid Core</div>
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
                    src="/images/wooden-fire-showcase-v2.png"
                    alt="DORPRIME Heavy-Duty Wooden Fire Rated Door with Natural Wood Veneer"
                    width={600}
                    height={520}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div className="mt-2 text-center text-xs font-semibold text-slate-600">
                  DORPRIME™ Premium Veneer Wooden Fire Door Assembly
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
              Engineered Timber Performance
            </div>
            <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
              Wooden Fire Door Performance & Features
            </h3>
            <p className="mt-4 text-base text-slate-600">
              Our wooden fire rated doors are designed to deliver superior safety, structural durability, and elegant architectural finishes suitable for modern commercial, residential, and hospitality interiors.
            </p>
          </div>

          {/* 6 Performance badges matching source page */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: "120 min fire resistance", detail: "Certified integrity & thermal insulation rating" },
              { label: "Hardwood Core", detail: "Kiln-seasoned Red Meranti / Ivory Teak stiles & rails" },
              { label: "Aesthetic veneer or laminate finish", detail: "Architectural natural wood veneers & durable HPL" },
              { label: "Mineral wool infilled", detail: "High-density thermal core with calcium silicate barrier" },
              { label: "Smoke Resistance", detail: "Perimeter intumescent smoke and acoustic drop seals" },
              { label: "Strong & Durable", detail: "Engineered solid core resists warping and heavy cyclic duty" },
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
            Wooden fire doors combine safety with style, making them ideal for spaces where interior design elegance and life-safety containment are equally important.
          </p>
        </div>
      </section>

      {/* 5. KEY FEATURES OF WOODEN FIRE RATED DOORS (01 to 04 Grid) */}
      <section className="border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="border-l-2 border-[#001647] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
              Engineered Construction
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
              Key Features Of Wooden Fire Rated Doors
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Built to rigorous architectural standards with chemically treated hardwood and advanced thermal composites.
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

      {/* 6. SPECIFICATIONS OF WOODEN FIRE RATED DOORS (WITH TECHNICAL DRAWING) */}
      <section id="specifications" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
              Technical Data
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
              Specifications of Wooden Fire Rated Doors
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Detailed technical dimensions, hardwood species, core composition, and certified compliance standards.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Specification Table */}
            <div className="lg:col-span-8">
              <div className="border border-slate-200 bg-white">
                <div className="border-b border-slate-200 bg-[#001647] px-6 py-4 text-white">
                  <h3 className="text-lg font-bold">
                    Specifications of Wooden Fire Rated Doors
                  </h3>
                  <p className="text-xs text-slate-300">
                    Tested for continuous stability, integrity, and thermal insulation under IS 3614:2021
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
                      <td className="px-6 py-3.5 text-[#B00201] font-bold">120 min. (Also 30 / 60 / 90 min)</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="px-6 py-3.5 font-bold text-[#001647]">Criteria</td>
                      <td className="px-6 py-3.5">Stability and Integrity with Insulation</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="px-6 py-3.5 font-bold text-[#001647]">Door Thickness</td>
                      <td className="px-6 py-3.5">50mm / 55mm</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="px-6 py-3.5 font-bold text-[#001647]">Type of Wood</td>
                      <td className="px-6 py-3.5 font-semibold text-[#001647]">Hardwood Red Meranti / Teakwood (2nd Class Ivory Teak)</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="px-6 py-3.5 font-bold text-[#001647]">Core Material</td>
                      <td className="px-6 py-3.5">Mineral wool & Calcium Silicate Board</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="px-6 py-3.5 font-bold text-[#001647]">Frame Section</td>
                      <td className="px-6 py-3.5">120mm X 70mm (Hardwood or Hollow Metal Pressed Steel)</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="px-6 py-3.5 font-bold text-[#001647]">Finish</td>
                      <td className="px-6 py-3.5">Laminate / Veneer / Commercial Ply / Polyurethane Paint</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="px-6 py-3.5 font-bold text-[#001647]">Standards</td>
                      <td className="px-6 py-3.5 font-bold text-[#FE5F01]">IS 3614:2021 & BS 476 Part 20/22</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Technical Section Detail Drawing Card */}
            <div className="lg:col-span-4">
              <div className="border border-slate-200 bg-white p-4 shadow-xs">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#001647]">
                    CAD Section Detail
                  </span>
                  <span className="border border-[#B00201]/30 bg-[#FEF2F2] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#B00201]">
                    Wooden Assembly
                  </span>
                </div>
                
                <div className="mt-4 flex items-center justify-center bg-white p-2 border border-slate-100">
                  <Image
                    src="/images/wooden-fire-door-section.png"
                    alt="Wooden Fire Door Section Detail - Frame 120x70mm and Shutter 50/55mm"
                    width={768}
                    height={420}
                    className="h-auto w-full object-contain"
                  />
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3">
                  <div className="text-xs font-bold text-[#001647]">
                    Wooden Fire Door Section Detail
                  </div>
                  <div className="mt-1 space-y-1 text-[11px] text-slate-500 font-mono">
                    <div>• Frame Profile: 120mm × 70mm hardwood frame</div>
                    <div>• Shutter Leaf: 50mm / 55mm fire-rated timber core</div>
                    <div>• Seal: Perimeter intumescent fire & smoke seal</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TYPES OF WOODEN FIRE RATED DOORS */}
      <section className="border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="border-l-2 border-[#001647] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
              Configuration Options
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
              Types of Wooden Fire Rated Doors
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Precision crafted in single and double configurations customized to your architectural drawings and finish schedules.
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

      {/* 8. ADVANTAGES OF WOODEN FIRE RATED DOORS (6 Core Pillars) */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="border-l-2 border-[#B00201] pl-3 text-xs font-bold uppercase tracking-wider text-[#B00201]">
              Aesthetics & Life Safety
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
              Advantages Of Wooden Fire Rated Doors
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Wooden fire rated doors provide an ideal combination of safety, aesthetics, and functionality. Designed to resist fire and smoke while enhancing interior appeal, these doors are widely used in residential, commercial, and hospitality spaces. Their engineered construction ensures reliable performance along with a premium finish.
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
                Why Choose DORPRIME™ For Wooden Fire Rated Doors
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Bihari Steel Solutions Pvt. Ltd. manufactures certified DORPRIME™ wooden fire doors designed for maximum safety, durability, and aesthetic excellence.
              </p>
              <div className="mt-6 font-mono text-xs uppercase tracking-widest text-[#FED3AD]">
                • Kiln-Dried Hardwood Stile & Rail Engineering
                <br />
                • In-house Calibration & Intumescent Seal Testing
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
                Technical Consultation
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
                Talk to Our Fire Door Experts
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Get expert guidance, technical drawings, veneer samples, and a customized quotation for your architectural or commercial project.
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
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Architectural Support</div>
                    <a
                      href="mailto:contact@biharisteel.co.in"
                      className="text-base font-bold text-[#001647] hover:text-[#B00201] transition-colors"
                    >
                      contact@biharisteel.co.in
                    </a>
                    <div className="text-xs text-slate-500">Tender Submittals & Finish Samples</div>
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
                      Industrial Door & Architectural Woodworking Division, India
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right RFQ Form */}
            <div className="lg:col-span-7">
              <div className="border border-slate-200 bg-white p-8 shadow-xs">
                <h3 className="text-xl font-bold text-[#001647]">
                  Request Quotation & Wooden Door Submittals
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
                      Thank you for contacting DORPRIME™. Our technical team is reviewing your wooden fire door specifications and will contact you within 24 business hours.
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
                          placeholder="e.g. Vikram Singhania"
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
                          placeholder="e.g. Oberoi Design Associates"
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
                          placeholder="e.g. vikram@oberoidesign.com"
                          value={formData.emailAddress}
                          onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#001647] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Fire Rating
                        </label>
                        <select
                          value={formData.fireRating}
                          onChange={(e) => setFormData({ ...formData, fireRating: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#001647] focus:outline-none"
                        >
                          <option value="30 min">30 Minutes (FD30)</option>
                          <option value="60 min">60 Minutes (FD60)</option>
                          <option value="90 min">90 Minutes (FD90)</option>
                          <option value="120 min">120 Minutes (FD120)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Configuration
                        </label>
                        <select
                          value={formData.doorType}
                          onChange={(e) => setFormData({ ...formData, doorType: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#001647] focus:outline-none"
                        >
                          <option value="Single Leaf Wooden Fire Door">Single Leaf Wooden</option>
                          <option value="Double Leaf Wooden Fire Door">Double Leaf Wooden</option>
                          <option value="Wooden Fire Door with Vision Panel">Wooden Fire Door with Vision Panel</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Finish Preference
                        </label>
                        <select
                          value={formData.finish}
                          onChange={(e) => setFormData({ ...formData, finish: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#001647] focus:outline-none"
                        >
                          <option value="Natural Wood Veneer">Natural Wood Veneer</option>
                          <option value="High Pressure Laminate">High Pressure Laminate (HPL)</option>
                          <option value="Commercial Ply / Paint">Commercial Ply / Paint</option>
                          <option value="Teak Finish">Teakwood Polish</option>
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
                        placeholder="Please specify door dimensions, quantities, frame preference (Hardwood 120x70mm or Metal Pressed), project location, and required delivery timeline..."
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
