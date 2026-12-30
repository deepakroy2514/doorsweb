"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Building2, 
  Factory, 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle2, 
  ChevronRight,
  MessageCircle,
  ShieldCheck,
  Flame,
  Cog,
  Layers,
  DoorClosed,
  ArrowRight
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: "Metal Fire Doors",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;
    setIsSubmitted(true);
  };

  const capabilities = [
    { label: "Laser Cutting", desc: "High-precision fiber laser cutting for sheet metal & doors" },
    { label: "CNC Precision", desc: "Multi-axis press brake bending & zero-tolerance box frames" },
    { label: "Fire Doors", desc: "Tested & compliant with IS 3614:2021 & BS 476 part 20 & 22" },
    { label: "Cable Trays", desc: "Heavy-gauge hot-dip galvanised industrial containment" },
  ];

  const productPreviews = [
    {
      title: "Metal Fire Doors",
      image: "/images/metal-fire-door.jpg",
      badge: "IS 3614 / BS 476",
      desc: "Heavy-duty pressed steel fire doors with panic hardware.",
    },
    {
      title: "Wooden Fire Doors",
      image: "/images/wooden-fire-door.jpg",
      badge: "FD30 / FD60 / FD120",
      desc: "Certified mineral core doors for commercial & institutional spaces.",
    },
    {
      title: "Fire Doors",
      image: "/images/fire-door.jpg",
      badge: "Stability & Integrity",
      desc: "Certified fire barrier doors delivering up to 120 minutes of containment.",
    },
    {
      title: "Clean Room Doors",
      image: "/images/clean-room-door.jpg",
      badge: "GMP / ISO Compliant",
      desc: "Seamless flush doors for sterile pharmaceutical environments.",
    },
  ];

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative border-b border-slate-200 bg-[#001647] py-16 text-white lg:py-20 overflow-hidden">
        {/* Subtle geometric pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <span className="text-[#FE5F01]">Contact Us</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
              <span>Bihari Steel Solutions Pvt. Ltd.</span>
              <span className="text-white/40">•</span>
              <span className="text-white">DORPRIME™</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
              BUILT FOR SAFETY. <br />
              <span className="text-[#FE5F01]">MADE FOR DURABILITY.</span>
            </h1>

            <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-[#FED3AD]">
              Premium Doors For Every Space
            </p>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
              Direct inquiries to our Corporate Office in Noida or our Works & Steel Door Display Outlet in Madhubani, Bihar. 
              Our team provides specifications, technical data, and project quotations.
            </p>
          </div>

          {/* Capabilities Strip (Direct from Poster Header) */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-white/10 pt-6">
            {capabilities.map((cap) => (
              <div key={cap.label} className="border-l-2 border-[#FE5F01] pl-3">
                <span className="block text-xs font-bold uppercase tracking-wider text-white">
                  {cap.label}
                </span>
                <span className="mt-1 block text-[11px] text-slate-300 line-clamp-2">
                  {cap.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. MAIN 2-COLUMN SECTION: OFFICIAL LOCATIONS & INQUIRY FORM */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Column: Official Addresses & Quick Contact Channels (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Corporate Office Card */}
              <div className="bg-white border-2 border-[#001647] p-6 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#001647]">
                  <Building2 className="h-4 w-4 text-[#FE5F01]" />
                  <span>Corporate Office</span>
                </div>

                <h2 className="mt-2 text-lg font-extrabold uppercase tracking-tight text-[#001647]">
                  Bihari Steel Solutions Pvt. Ltd.
                </h2>

                <div className="mt-4 flex items-start gap-3 border-t border-slate-100 pt-4 text-xs text-slate-700 leading-relaxed">
                  <MapPin className="h-4 w-4 text-[#FE5F01] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold text-sm">
                      Unit No. 1118, 11th Floor, The GRANDSLAM ITHUM
                    </strong>
                    <span>Tower-B, Sector-62 Noida-201309</span>
                  </div>
                </div>

                <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Phone className="h-4 w-4 text-[#001647] shrink-0" />
                    <div className="space-y-1">
                      <a href="tel:+911204015151" className="block font-bold text-[#001647] hover:text-[#FE5F01]">
                        +91 1204015151
                      </a>
                      <a href="tel:+919661228176" className="block font-bold text-[#001647] hover:text-[#FE5F01]">
                        +91 9661228176
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-slate-700">
                    <Mail className="h-4 w-4 text-[#001647] shrink-0" />
                    <a href="mailto:contact@biharisteel.co.in" className="hover:text-[#FE5F01]">
                      contact@biharisteel.co.in
                    </a>
                  </div>
                </div>
              </div>

              {/* Factory Address Card */}
              <div className="bg-white border-2 border-slate-200 p-6 sm:p-7 shadow-xs hover:border-[#001647] transition-colors">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#001647]">
                  <Factory className="h-4 w-4 text-[#FE5F01]" />
                  <span>Factory Address</span>
                </div>

                <h2 className="mt-2 text-lg font-extrabold uppercase tracking-tight text-[#001647]">
                  Works & Steel Door Display Outlet
                </h2>

                <div className="mt-4 flex items-start gap-3 border-t border-slate-100 pt-4 text-xs text-slate-700 leading-relaxed">
                  <MapPin className="h-4 w-4 text-[#FE5F01] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold text-sm">
                      Kapleshwar Sthan Kharoua, Rahika
                    </strong>
                    <span>Madhubani, Bihar - 847238</span>
                  </div>
                </div>

                <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Phone className="h-4 w-4 text-[#001647] shrink-0" />
                    <div className="space-y-1">
                      <a href="tel:+911204015151" className="block font-bold text-[#001647] hover:text-[#FE5F01]">
                        +91 1204015151
                      </a>
                      <a href="tel:+919661228176" className="block font-bold text-[#001647] hover:text-[#FE5F01]">
                        +91 9661228176
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-slate-700">
                    <Mail className="h-4 w-4 text-[#001647] shrink-0" />
                    <a href="mailto:contact@biharisteel.co.in" className="hover:text-[#FE5F01]">
                      contact@biharisteel.co.in
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick WhatsApp Action Banner */}
              <div className="bg-[#001647] text-white p-6 border-l-4 border-[#FE5F01]">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
                      Direct Messaging
                    </span>
                    <span className="mt-1 block text-sm font-bold text-white">
                      Chat directly on WhatsApp
                    </span>
                  </div>
                  <a
                    href="https://wa.me/919661228176?text=Hello%20DORPRIME,%20I%20have%20an%20inquiry%20regarding%20fire%20doors%20and%20steel%20fabrication."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#20bd5a] transition-colors shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Right Column: Project Inquiry & Technical RFP Form (7 Cols) */}
            <div className="lg:col-span-7">
              <div className="bg-white border-2 border-slate-200 p-6 sm:p-10 shadow-xs h-full flex flex-col justify-between">
                <div>
                  <div className="border-b border-slate-200 pb-4 mb-6">
                    <div className="inline-flex items-center gap-2 border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
                      <span>Technical Inquiries</span>
                    </div>
                    <h2 className="mt-2 text-2xl font-extrabold uppercase tracking-tight text-[#001647]">
                      Send Us a Message
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Submit your requirements for fire doors, cable trays, or custom steel fabrication.
                    </p>
                  </div>

                  {isSubmitted ? (
                    <div className="py-12 text-center space-y-4">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center bg-emerald-100 text-emerald-700">
                        <CheckCircle2 className="h-8 w-8" />
                      </div>
                      <h3 className="text-xl font-bold uppercase text-[#001647]">
                        Thank You, {formData.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                        Your inquiry has been received by Bihari Steel Solutions Private Limited. 
                        Our estimating team will review your specifications and get in touch with you.
                      </p>
                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="mt-4 inline-flex items-center gap-2 bg-[#001647] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#FE5F01] transition-colors"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Full Name"
                            className="w-full border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#001647] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                            Company / Organization
                          </label>
                          <input
                            type="text"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            placeholder="Company / Firm Name"
                            className="w-full border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#001647] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                            Work Email *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="name@company.com"
                            className="w-full border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#001647] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+91 9661228176"
                            className="w-full border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#001647] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                          Product of Interest
                        </label>
                        <select
                          value={formData.product}
                          onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                          className="w-full border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#001647] focus:outline-none"
                        >
                          <option>Metal Fire Doors (IS 3614 / BS 476)</option>
                          <option>Wooden Fire Doors (FD30 / FD60 / FD120)</option>
                          <option>Fire Doors (Up to 120 Mins)</option>
                          <option>Clean Room Doors</option>
                          <option>Acoustic Doors</option>
                          <option>Fire Hose Cabinets</option>
                          <option>Industrial Cable Trays</option>
                          <option>Steel Storage Almirahs</option>
                          <option>CNC Laser Cutting & Sheet Parts</option>
                          <option>Other Custom Steel Fabrication</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                          Message / Specifications
                        </label>
                        <textarea
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Please provide details such as door sizes, fire ratings, hardware requirements, or delivery location..."
                          className="w-full border border-slate-300 bg-white p-3 text-xs text-slate-900 focus:border-[#001647] focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#001647] py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#FE5F01] transition-colors"
                      >
                        <Send className="h-4 w-4" />
                        <span>Submit Inquiry</span>
                      </button>
                    </form>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                  <span>Direct from Manufacturer</span>
                  <span className="text-[#001647] font-semibold">Bihari Steel Solutions Pvt. Ltd.</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. PRODUCT RANGE PREVIEW (GROUNDED IN REAL PRODUCTS FROM POSTER & BROCHURE) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
                <span>Certified Manufacturing Line</span>
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#001647]">
                Our Steel Door & Fabrication Range
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#001647] hover:text-[#FE5F01] transition-colors"
            >
              <span>Explore All Products</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productPreviews.map((p) => (
              <div
                key={p.title}
                className="group border border-slate-200 bg-white shadow-xs hover:border-[#001647] transition-all flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute top-2 left-2 bg-[#001647] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    {p.badge}
                  </div>
                </div>

                <div className="p-4 flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-tight text-[#001647] group-hover:text-[#FE5F01] transition-colors">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                      {p.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-[#001647]">
                    <span className="text-[#FE5F01]">DORPRIME</span>
                    <Link
                      href="/products"
                      className="hover:text-[#FE5F01] transition-colors inline-flex items-center gap-1"
                    >
                      <span>Details</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
