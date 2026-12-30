import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { 
  ShieldCheck, 
  DoorClosed, 
  Flame, 
  Cog, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  Mail, 
  Award, 
  Factory, 
  Users, 
  Check, 
  TrendingUp, 
  Truck, 
  Clock, 
  Tag, 
  FileCheck,
  Building2,
  ChevronRight
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | DORPRIME™ by Bihari Steel Solutions Pvt. Ltd.",
  description:
    "Learn about DORPRIME™, India's trusted manufacturer of hollow metal pressed doors, fire-rated doors, and frames under the leadership of Mr. Dipak Ray. Compliant with IS 3614:2021 & BS 476.",
};

export default function AboutPage() {
  const corePillars = [
    {
      id: "trust",
      title: "Strength You Can Trust",
      desc: "Engineered from prime cold-rolled and hot-dip galvanised steel to withstand extreme structural pressure and rigorous daily duty cycles.",
      icon: ShieldCheck,
      accent: "#001647",
    },
    {
      id: "quality",
      title: "Premium Quality",
      desc: "Flawless robotic and fiber laser cutting with 0.1mm zero-tolerance alignment, reinforced hinge pockets, and architectural finishes.",
      icon: DoorClosed,
      accent: "#B00201",
    },
    {
      id: "safety",
      title: "Fire Safety Solutions",
      desc: "Fully certified assemblies tested and compliant with IS 3614:2021 (Amended 2023), BS 476 Part 20 & 22, and UL 10C life-safety standards.",
      icon: Flame,
      accent: "#B00201",
    },
    {
      id: "engineering",
      title: "Advanced Engineering",
      desc: "Automated multi-axis CNC press-brake bending, perimeter intumescent channel profiling, and custom acoustic/radiation core integration.",
      icon: Cog,
      accent: "#FE5F01",
    },
    {
      id: "performance",
      title: "Built For Performance",
      desc: "Heavy-duty assemblies tested for cyclic durability, thermal radiation insulation, and long-term acoustic isolation in harsh environments.",
      icon: Layers,
      accent: "#001647",
    },
  ];

  const whyChooseFactors = [
    {
      num: "01",
      title: "Robust Infra-Structural Base",
      desc: "State-of-the-art manufacturing plant equipped with high-precision fiber lasers, heavy-duty CNC press brakes, and automated powder coating bays.",
      icon: Factory,
    },
    {
      num: "02",
      title: "Client-Centric Approach",
      desc: "Flexible architectural customization accommodating bespoke wall openings, custom vision panel dimensions, and specialized panic hardware.",
      icon: Users,
    },
    {
      num: "03",
      title: "Ethical Business Policies",
      desc: "100% transparent procurement of certified prime steel coils with factory test certificates, metallurgical mill reports, and honest warranty commitments.",
      icon: FileCheck,
    },
    {
      num: "04",
      title: "Well-Equipped Warehouse",
      desc: "Extensive raw material stockpiling and organized finished inventory in Madhubani, Bihar ensuring seamless project turnaround times.",
      icon: Building2,
    },
    {
      num: "05",
      title: "Vast Distribution Network",
      desc: "Pan-India logistics capabilities delivering certified door assemblies directly to commercial high-rises, industrial parks, and hospitals nationwide.",
      icon: Truck,
    },
    {
      num: "06",
      title: "Guaranteed Timely Delivery",
      desc: "Rigorous project-driven production planning that adheres strictly to contractor milestones and critical path construction schedules.",
      icon: Clock,
    },
    {
      num: "07",
      title: "Market Leading Prices",
      desc: "Direct-from-plant pricing that eliminates intermediary markups while maintaining uncompromised certified steel thicknesses and tested ratings.",
      icon: Tag,
    },
  ];

  const standards = [
    "IS 3614:2021 (Amended 2023)",
    "BS 476 Part 20 & Part 22",
    "ISO 9001:2015 (Quality)",
    "ISO 14001:2015 (Environment)",
    "ISO 45001:2018 (Safety)",
    "DPIIT Startup India Recognized",
    "IndiaMART TrustSEAL Certified",
  ];

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative border-b border-slate-200 bg-[#001647] py-20 text-white lg:py-28 overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <span className="text-[#FE5F01]">About Us</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            {/* Category Eyebrow */}
            <div className="inline-flex items-center gap-2 border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
              <span>Bihari Steel Solutions Pvt. Ltd.</span>
              <span className="text-white/40">•</span>
              <span className="text-white">DORPRIME™</span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
              Precision Steel Doors. <br />
              <span className="text-[#FE5F01]">Certified for Life Safety.</span>
            </h1>

            {/* Official Tagline */}
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.2em] text-[#FED3AD]">
              STRONG DOORS. SAFE SPACES.
            </p>

            {/* Subtitle */}
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Specializing in the design, engineering, and manufacturing of high-performance hollow metal pressed steel doors, 
              fire-rated doors, windows, and architectural containment frames across India.
            </p>

            {/* Key Metrics */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 border-t border-white/10 pt-6">
              <div>
                <span className="block text-2xl font-extrabold text-white">IS 3614</span>
                <span className="text-xs text-slate-400">2021 (Amended 2023)</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-[#FE5F01]">BS 476</span>
                <span className="text-xs text-slate-400">Part 20 & 22 Fire Test</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-white">0.1 mm</span>
                <span className="text-xs text-slate-400">CNC Fiber Tolerance</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-[#FED3AD]">Pan-India</span>
                <span className="text-xs text-slate-400">Direct Plant Dispatch</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE 5 CORE BRAND PILLARS (DIRECT FROM BROCHURE PAGE 2) */}
      <section className="relative -mt-8 mx-auto max-w-7xl px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {corePillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="bg-white border-2 border-slate-200 p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#001647] flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center bg-[#001647] text-white">
                    <Icon className="h-5 w-5 text-[#FE5F01]" />
                  </div>
                  <h3 className="mt-4 text-xs font-bold uppercase tracking-wider text-[#001647]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {pillar.desc}
                  </p>
                </div>
                <div className="mt-4 h-1 w-8 bg-[#FE5F01]" />
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. CORPORATE HERITAGE & MANUFACTURING SPECIALIZATION */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
                <span>Our Manufacturing Heritage</span>
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl lg:text-5xl">
                Engineered for Integrity. <br />
                Trusted Across India.
              </h2>

              <p className="text-base leading-relaxed text-slate-700">
                <strong className="text-[#001647] font-bold">DORPRIME™</strong> specializes in manufacturing metal fire doors for exterior and interior applications. 
                We have built a strong reputation as a trusted manufacturer and supplier of hollow metal pressed doors & frames, fire rated doors, and windows & window frames.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Our products are widely specified in commercial complexes, industrial parks, healthcare institutions, and high-rise residential towers nationwide. Every assembly is manufactured in strict compliance with <strong className="text-slate-900 font-semibold">IS 3614:2021 (Amended 2023)</strong> and <strong className="text-slate-900 font-semibold">BS 476 part 20 & 22</strong>, ensuring reliable fire endurance, structural strength, and uncompromised life-safety performance.
              </p>

              {/* Compliance Checklist */}
              <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {standards.map((std) => (
                  <div key={std} className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <CheckCircle2 className="h-4 w-4 text-[#FE5F01] shrink-0" />
                    <span>{std}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual / Technical Showcase */}
            <div className="lg:col-span-5">
              <div className="relative border-2 border-slate-200 bg-slate-50 p-6 shadow-sm">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200 border border-slate-300">
                  <Image
                    src="/images/factory-aerial-greens.jpg"
                    alt="DORPRIME Bihari Steel Solutions Plant in Madhubani Bihar"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 500px"
                  />
                  <div className="absolute top-3 left-3 bg-[#001647] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    Primary Production Plant
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <span>Facility Location</span>
                    <span className="text-[#001647]">Madhubani, Bihar</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Panch Kakraul South Block Rahika, Tola Kharoua, Near Kapleshwar Asthan. Equipped with fiber laser cutting, multi-axis bending, and automated assembly bays.
                  </p>
                  
                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-700">DPIIT Startup India ID:</span>
                    <span className="font-mono text-[#001647] font-bold">DIPP282124</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. LEADERSHIP SPOTLIGHT: MR. DIPAK RAY */}
      <section className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl bg-white border-2 border-[#001647] p-8 sm:p-12 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-start gap-6 sm:gap-8">
              {/* Monogram / Profile Box */}
              <div className="flex h-20 w-20 shrink-0 items-center justify-center bg-[#001647] text-white border-2 border-[#FE5F01]">
                <span className="text-2xl font-extrabold tracking-wider">DR</span>
              </div>

              {/* Leadership Narrative */}
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
                  <span>Visionary Leadership</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#001647]">
                  Mr. Dipak Ray
                </h3>
                <span className="block text-xs font-bold uppercase tracking-wider text-[#FE5F01]">
                  Owner & Managing Director — Bihari Steel Solutions Pvt. Ltd.
                </span>

                <blockquote className="text-base sm:text-lg leading-relaxed text-slate-800 italic border-l-2 border-slate-300 pl-4">
                  &ldquo;Under the leadership of our Owner, Mr. Dipak Ray, we have earned the confidence of clients across India by standing firmly on uncompromising engineering standards, ethical transparency, and certified life-safety compliance.&rdquo;
                </blockquote>

                <p className="text-sm leading-relaxed text-slate-600">
                  Driven by a focus on self-reliant Indian manufacturing, Mr. Dipak Ray established our advanced production hub to supply world-class hollow metal pressed doors, fire-rated assemblies, and architectural containment systems that compete directly with global benchmarks while keeping turnaround times rapid and dependable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR TEAM & ENGINEERING CULTURE (DIRECT FROM BROCHURE PAGE 2) */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
              <span>Human Capital & Expertise</span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl lg:text-5xl">
              Our Strength: Dedicated Engineering Professionals
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Our strength lies in a team of skilled and dedicated professionals who work in close coordination to deliver the best solutions to our clients. Supported by experienced management, we ensure quality products, timely execution, and dependable service.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              We regularly conduct technical seminars, hands-on workshops, and rigorous operator training programs to keep our workforce continuously updated and strictly aligned with evolving national and international fire safety standards.
            </p>
          </div>

          {/* 3 Capability Pillars */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="border border-slate-200 bg-slate-50 p-6 sm:p-8 hover:border-[#001647] transition-colors">
              <div className="flex h-10 w-10 items-center justify-center bg-[#001647] text-white">
                <Cog className="h-5 w-5 text-[#FE5F01]" />
              </div>
              <h3 className="mt-5 text-base font-bold uppercase tracking-tight text-[#001647]">
                CNC & Laser Technicians
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                Operating multi-kilowatt fiber laser cutting beds and multi-axis CNC press brakes with 0.1mm zero-tolerance accuracy for flawless door leaves and box frames.
              </p>
            </div>

            <div className="border border-slate-200 bg-slate-50 p-6 sm:p-8 hover:border-[#001647] transition-colors">
              <div className="flex h-10 w-10 items-center justify-center bg-[#001647] text-white">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
              </div>
              <h3 className="mt-5 text-base font-bold uppercase tracking-tight text-[#001647]">
                Metallurgical QA Inspectors
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                Auditing prime hot-dip galvanised and cold-rolled steel coils, verifying weld penetration, paint thickness, and hardware reinforcement plate integrity.
              </p>
            </div>

            <div className="border border-slate-200 bg-slate-50 p-6 sm:p-8 hover:border-[#001647] transition-colors">
              <div className="flex h-10 w-10 items-center justify-center bg-[#001647] text-white">
                <Truck className="h-5 w-5 text-[#FE5F01]" />
              </div>
              <h3 className="mt-5 text-base font-bold uppercase tracking-tight text-[#001647]">
                Project Execution & Dispatch
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                Coordinating schedule milestones directly with MEP contractors, architects, and site engineers for synchronized, zero-delay site deliveries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US (THE 7 STRATEGIC ADVANTAGES FROM BROCHURE PAGE 2) */}
      <section className="py-20 lg:py-28 bg-[#001647] text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#FE5F01]">
              <span>Competitive Advantages</span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Why Industry Chooses DORPRIME
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              We are committed to delivering premium quality hollow metal pressed steel doors, frames, and fire rated doors with an unyielding focus on quality, timelines, and client satisfaction.
            </p>
          </div>

          {/* The 7 Factors Grid */}
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseFactors.map((factor) => {
              const Icon = factor.icon;
              return (
                <div
                  key={factor.num}
                  className="flex flex-col justify-between border-t-2 border-[#FE5F01] bg-[#001F61] p-6 sm:p-8 transition-colors hover:bg-[#002575]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-2xl font-extrabold text-white/30">
                        {factor.num}
                      </span>
                      <Icon className="h-5 w-5 text-[#FE5F01]" />
                    </div>

                    <h3 className="mt-4 text-lg font-bold uppercase tracking-tight text-white">
                      {factor.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {factor.desc}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#FED3AD]">
                    <span>DORPRIME Standard</span>
                    <Check className="h-3 w-3 text-[#FE5F01]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION (CTA) */}
      <section className="py-16 lg:py-20 bg-slate-100 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 bg-white border-2 border-[#001647] p-8 sm:p-12 shadow-sm">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
                <span>Architectural & Project Inquiries</span>
              </div>
              <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#001647]">
                Ready to Specify DORPRIME Doors for Your Project?
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Connect directly with our engineering plant desk in Madhubani, Bihar for technical datasheets, certified door schedules, and competitive direct-from-plant quotation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#001647] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#FE5F01]"
              >
                <span>Request Project Quote</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href="tel:+911204015151"
                className="inline-flex items-center gap-2 border-2 border-[#001647] bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#001647] transition-colors hover:bg-[#001647] hover:text-white"
              >
                <Phone className="h-4 w-4 text-[#FE5F01]" />
                <span>+91 1204015151</span>
              </a>
              <a
                href="tel:+919661228176"
                className="inline-flex items-center gap-2 border-2 border-[#001647] bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#001647] transition-colors hover:bg-[#001647] hover:text-white"
              >
                <Phone className="h-4 w-4 text-[#FE5F01]" />
                <span>+91 9661228176</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
