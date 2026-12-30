"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ShieldCheck, 
  Wind, 
  Volume2, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  Mail, 
  Sparkles, 
  Award, 
  ChevronRight,
  Send,
  Building2,
  Lock,
  ThermometerSnowflake,
  Droplets
} from "lucide-react";

export default function UPVCWindowsPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    companyName: "",
    emailAddress: "",
    glazingType: "Double Glazed (DGU)",
    mosquitoMesh: "Yes (SS 304 Mesh)",
    colorFinish: "Signal White",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  // 6 Core Advantages
  const features = [
    {
      title: "Monsoon Proof & Zero Leakage",
      desc: "Built-in graduated drainage channels and continuous compression seals ensure zero water penetration even during heavy monsoon downpours.",
      icon: Droplets,
    },
    {
      title: "Thermal Insulation (Cuts AC Bills)",
      desc: "Multi-chamber design traps dead air, blocking outdoor solar heat and reducing indoor air conditioning electricity consumption by up to 40%.",
      icon: ThermometerSnowflake,
    },
    {
      title: "Acoustic Noise Reduction (40 dB)",
      desc: "Double glazing and airtight gaskets cut street honking, loud highway traffic, and neighborhood commotion for peaceful living spaces.",
      icon: Volume2,
    },
    {
      title: "High Wind & Cyclone Resistance",
      desc: "Reinforced with internal galvanized steel cores, our windows withstand severe wind gust pressures up to 2,500 Pa (180 km/h wind speeds).",
      icon: Wind,
    },
    {
      title: "Integrated Mosquito Flyscreen",
      desc: "Available with built-in Grade 304 stainless steel insect mesh tracks, allowing refreshing natural ventilation while keeping pests out.",
      icon: ShieldCheck,
    },
    {
      title: "Zero Painting & UV Anti-Yellowing",
      desc: "Formulated with high titanium dioxide (TiO2) to prevent yellowing or chalking in harsh sun. Never rots, rusts, or requires repainting.",
      icon: Sparkles,
    },
  ];

  const whyChooseStats = [
    "Lead-Free Virgin UPVC Profiles (Eco-Friendly & Green Building Certified)",
    "Galvanized Structural Steel Reinforcement Core (Anti-Sagging)",
    "Precision 45-Degree Automated CNC Fusion Welded Corners",
    "High-Performance Toughened DGU Double Glazing with Argon Gas",
    "Class 9A Tested Water Tightness (600 Pa Extreme Pressure)",
    "10-Year Comprehensive Profile Guarantee",
    "Smooth Gliding Tandem Rollers & Multi-Point Security Locks",
    "Custom Fabricated to Exact Architectural Window Schedules",
  ];

  return (
    <div className="bg-white text-[#0F172A]">
      {/* 1. HERO & BREADCRUMB */}
      <section className="relative border-b border-slate-200 bg-[#001647] py-14 text-white lg:py-20">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <Link href="/" className="hover:text-white transition-colors">
              Products
            </Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <span className="text-[#FE5F01]">UPVC Windows</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
              <span>Bihari Steel Solutions Pvt. Ltd.</span>
              <span className="text-white/40">•</span>
              <span className="text-white">DORPRIME™</span>
            </div>

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
              UPVC Windows
            </h1>

            <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-[#FED3AD]">
              STRONG DOORS. SAFE SPACES.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Precision-engineered multi-chamber UPVC windows with galvanized steel reinforcement, double glazing, and monsoon-proof drainage. Superior energy savings, acoustic quiet, and cyclone wind protection.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#inquire"
                className="inline-flex items-center justify-center border border-[#FE5F01] bg-[#FE5F01] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#E34D00]"
              >
                Request Quote
              </a>
              <a
                href="#overview"
                className="inline-flex items-center justify-center border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#001647]"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HERO BANNER IMAGE */}
      <section className="border-b border-slate-200 bg-slate-100 py-6">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative overflow-hidden border border-slate-200 bg-white shadow-xs">
            <Image
              src="/images/upvc-windows-banner-v2.png"
              alt="DORPRIME High Performance UPVC Windows in High-Rise Interior"
              width={1600}
              height={520}
              priority
              className="h-[300px] sm:h-[400px] lg:h-[460px] w-full object-cover"
            />
            <div className="absolute bottom-3 left-3 bg-[#001647]/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
              DORPRIME™ Precision Multi-Chamber UPVC Window Systems
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT OVERVIEW & SHOWCASE */}
      <section id="overview" className="border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#FE5F01]">
                All-Weather Architectural Fenestration
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
                Engineered UPVC Windows
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  DORPRIME™ UPVC windows are designed to solve the harsh weather challenges of Indian climates. Extruded with lead-free virgin UPVC compounds and internally reinforced with galvanized steel, they never crack, warp, or corrode from heat or humidity.
                </p>
                <p>
                  Featuring hermetically sealed fusion-welded corners, stepped drainage sills, and continuous EPDM compression gaskets, our windows prevent rainwater ingress and draft leakage while keeping outdoor heat and street noise outside.
                </p>
              </div>

              {/* Quick Spec Highlights */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 text-center">
                <div className="border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xl font-extrabold text-[#001647]">Class 9A</div>
                  <div className="text-xs text-slate-500 mt-1">Water Tightness</div>
                </div>
                <div className="border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xl font-extrabold text-[#FE5F01]">40 dB</div>
                  <div className="text-xs text-slate-500 mt-1">Noise Reduction</div>
                </div>
                <div className="border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xl font-extrabold text-[#001647]">10 Yrs</div>
                  <div className="text-xs text-slate-500 mt-1">Profile Warranty</div>
                </div>
              </div>
            </div>

            {/* Showcase Image */}
            <div className="lg:col-span-6">
              <div className="border border-slate-200 bg-white p-3 shadow-xs">
                <div className="relative overflow-hidden bg-slate-50">
                  <Image
                    src="/images/upvc-sliding-window-v2.png"
                    alt="DORPRIME UPVC Sliding Window with Integrated Mosquito Mesh"
                    width={1024}
                    height={765}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div className="mt-2 text-center text-xs font-semibold text-slate-600">
                  DORPRIME™ UPVC Window with Integrated SS 304 Mosquito Flyscreen
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. KEY BENEFITS / ADVANTAGES */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#FE5F01]">
              Why UPVC Windows?
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
              Key Advantages of DORPRIME™ Windows
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Built for tropical Indian weather with zero maintenance, monsoon sealing, and energy efficiency.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="border border-slate-200 bg-white p-6 transition hover:border-[#001647]"
                >
                  <div className="flex h-12 w-12 items-center justify-center border border-slate-200 bg-slate-50 text-[#FE5F01]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#001647]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE DORPRIME */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#FE5F01]">
                Quality Assured
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
                Why Choose DORPRIME™?
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Backed by Bihari Steel Solutions Pvt. Ltd., our UPVC windows combine heavy steel cores, automated fusion welding, and reliable German-standard hardware.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {whyChooseStats.map((stat, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FE5F01] mt-0.5" />
                    <span className="text-xs font-medium text-slate-700">{stat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-slate-200 bg-[#001647] p-8 text-white">
                <div className="text-xs font-bold uppercase tracking-widest text-[#FED3AD]">
                  Manufacturer Warranty
                </div>
                <h3 className="mt-2 text-2xl font-black">
                  10-Year Profile Guarantee
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-slate-300">
                  Protected against color fading, warping, and cracking under intense summer sunlight and torrential rains.
                </p>

                <div className="mt-6 border-t border-white/20 pt-6">
                  <a
                    href="#inquire"
                    className="inline-flex w-full items-center justify-center border border-[#FE5F01] bg-[#FE5F01] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#E34D00]"
                  >
                    Request Window Estimate
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. RFQ INQUIRY FORM */}
      <section id="inquire" className="py-16 lg:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#FE5F01]">
                Direct Pricing
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
                Get an Instant Quote for UPVC Windows
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Provide your window opening schedule, approximate quantities, and mesh preferences. Our engineering team will provide a comprehensive estimate.
              </p>

              <div className="mt-8 space-y-4 border-t border-slate-200 pt-6">
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <Phone className="h-5 w-5 text-[#FE5F01]" />
                  <div className="space-y-1">
                    <a href="tel:+911204015151" className="block font-bold hover:text-[#001647]">+91 1204015151</a>
                    <a href="tel:+919661228176" className="block font-bold hover:text-[#001647]">+91 9661228176</a>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <Mail className="h-5 w-5 text-[#FE5F01]" />
                  <a href="mailto:contact@biharisteel.co.in" className="font-bold hover:text-[#001647]">contact@biharisteel.co.in</a>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <Building2 className="h-5 w-5 text-[#FE5F01]" />
                  <span className="font-medium">Bihari Steel Solutions Pvt. Ltd., India</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-slate-200 bg-white p-8 shadow-xs">
                {isSubmitted ? (
                  <div className="py-12 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
                    <h3 className="mt-4 text-xl font-bold text-[#001647]">
                      Inquiry Sent Successfully!
                    </h3>
                    <p className="mt-2 text-xs text-slate-600">
                      Our fenestration team will review your window schedule and contact you with custom profile pricing shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="mt-6 border border-[#001647] bg-[#001647] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                    >
                      Submit Another Requirement
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. Amit Kapoor"
                          className="mt-1 w-full border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-[#001647] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phoneNumber}
                          onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="mt-1 w-full border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-[#001647] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Company / Project
                        </label>
                        <input
                          type="text"
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          placeholder="e.g. Skyline Towers"
                          className="mt-1 w-full border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-[#001647] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.emailAddress}
                          onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                          placeholder="amit@company.com"
                          className="mt-1 w-full border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-[#001647] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Glass Type
                        </label>
                        <select
                          value={formData.glazingType}
                          onChange={(e) => setFormData({ ...formData, glazingType: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-[#001647] focus:bg-white focus:outline-none"
                        >
                          <option>Double Glazed (DGU)</option>
                          <option>Single Toughened Glass</option>
                          <option>Acoustic Laminated Glass</option>
                          <option>Frosted / Tinted Glass</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Mosquito Mesh
                        </label>
                        <select
                          value={formData.mosquitoMesh}
                          onChange={(e) => setFormData({ ...formData, mosquitoMesh: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-[#001647] focus:bg-white focus:outline-none"
                        >
                          <option>Yes (SS 304 Mesh)</option>
                          <option>Yes (Fiberglass Mesh)</option>
                          <option>No Mesh Required</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          Color Finish
                        </label>
                        <select
                          value={formData.colorFinish}
                          onChange={(e) => setFormData({ ...formData, colorFinish: e.target.value })}
                          className="mt-1 w-full border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-[#001647] focus:bg-white focus:outline-none"
                        >
                          <option>Signal White</option>
                          <option>Golden Oak (Woodgrain)</option>
                          <option>Dark Walnut (Woodgrain)</option>
                          <option>Anthracite Grey</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Window Dimensions / Quantities / Special Notes
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Mention window dimensions (W x H), approximate numbers, site location..."
                        className="mt-1 w-full border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-[#001647] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 border border-[#FE5F01] bg-[#FE5F01] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#E34D00]"
                      >
                        <Send className="h-4 w-4" />
                        <span>Submit UPVC Window Inquiry</span>
                      </button>
                    </div>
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
