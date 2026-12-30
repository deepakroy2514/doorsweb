"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Phone, 
  Mail, 
  Building2, 
  Factory, 
  ArrowRight, 
  Check, 
  MessageCircle
} from "lucide-react";
import { brandTheme } from "@/lib/theme";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
    }, 4000);
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Contact us", href: "/contact" },
    { name: "Products", href: "/products" },
    { name: "Blogs", href: "/blogs" },
  ];

  const products = [
    { name: "Metal Fire Door", href: "/products/metal-fire-doors" },
    { name: "Wooden Fire Door", href: "/products/wooden-fire-doors" },
    { name: "Acoustic Door", href: "/products/acoustic-doors" },
    { name: "Clean Room Door", href: "/products/clean-room-doors" },
    { name: "Fire Hose Cabinet", href: "/products/fire-hose-cabinets" },
    { name: "Fire Door", href: "/products/fire-doors" },
    { name: "Lead Lined Door", href: "/products/lead-lined-doors" },
    { name: "Shaft Door", href: "/products/shaft-doors" },
    { name: "Flush Door", href: "/products/flush-door" },
  ];

  const industries = [
    "Commercial & IT Parks",
    "Hospitals & Healthcare",
    "Pharma & Cleanroom Suites",
    "Industrial Manufacturing Plants",
    "High-Rise Residential Towers",
    "Auditoriums & Studios",
    "Power & Containment Infrastructure",
  ];

  return (
    <footer className="relative bg-[#001647] text-slate-300">
      {/* 1. TOP COMMITMENT BANNER (Official Fire-Rated Crimson & Orange) */}
      <div className="border-b border-[#B00201] bg-[#B00201] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-4 sm:flex-row lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-center sm:text-left">
            <span className="inline-flex items-center self-center sm:self-auto bg-black/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#FED3AD]">
              Plant Commitment
            </span>
            <span className="text-sm sm:text-base font-bold tracking-tight">
              Zero-Tolerance Engineered Steel Openings & Fire Doors — Fabricated to Strict Standards.
            </span>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#001647] border border-white/20 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#FE5F01] shrink-0"
          >
            <span>Request Quote</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* 2. MAIN 4-COLUMN FOOTER CONTENT (Official Navy #001647) */}
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-12 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          
          {/* Column 1: Brand Logo, Narrative & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            {/* Crisp White Logo Card */}
            <Link href="/" className="inline-block bg-white p-3 border border-white/10 shadow-sm" aria-label="DORPRIME Home">
              <Image
                src={brandTheme.assets.logoLockup}
                alt="DORPRIME - Strong Doors. Safe Spaces."
                width={200}
                height={50}
                className="h-9 sm:h-11 w-auto object-contain"
              />
            </Link>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-300 max-w-sm">
              India&apos;s leading high-performance steel and fire doors manufacturer. A unit of Bihari Steel Solutions Pvt. Ltd.
            </p>

            {/* Newsletter Subscribe Box in Brand Colors */}
            <div className="pt-2">
              {subscribed ? (
                <div className="flex items-center gap-2 bg-[#001F61] border border-[#FE5F01] p-3 text-xs font-semibold text-white max-w-sm">
                  <Check className="h-4 w-4 text-[#FE5F01]" />
                  <span>Thank you for subscribing.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex max-w-sm border border-white/15 bg-[#001F61]">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Your Email"
                    className="w-full bg-transparent px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-[#FE5F01] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#E34D00] shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Column 2: Page Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-l-2 border-[#FE5F01] pl-2.5">
              Page
            </h3>
            <ul className="space-y-2.5 text-xs">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-[#FE5F01] transition-colors block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Products */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-l-2 border-[#FE5F01] pl-2.5">
              Our Products
            </h3>
            <ul className="space-y-2.5 text-xs">
              {products.map((prod) => (
                <li key={prod.name}>
                  <Link
                    href={prod.href}
                    className="text-slate-300 hover:text-[#FE5F01] transition-colors block"
                  >
                    {prod.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Industries Served */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-l-2 border-[#FE5F01] pl-2.5">
              Industries Served
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-300">
              {industries.map((ind) => (
                <li key={ind} className="flex items-center gap-2">
                  <span className="h-1 w-1 bg-[#FE5F01]" />
                  <span>{ind}</span>
                </li>
              ))}
            </ul>

          </div>

        </div>

        {/* 3. FOUR CONTACT & LOCATION TILES (Brand Navy #001F61 with Safety Orange Accents) */}
        <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Tile 1: Phone */}
          <div className="flex items-center gap-3.5 bg-[#001F61] border border-white/10 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#001647] border border-white/10 text-[#FE5F01]">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs font-semibold text-slate-300">
                Have A Question?
              </span>
              <a
                href="tel:+911204015151"
                className="mt-0.5 block text-xs font-bold text-white hover:text-[#FE5F01] transition-colors"
              >
                +91 1204015151
              </a>
              <a
                href="tel:+919661228176"
                className="mt-0.5 block text-xs font-bold text-white hover:text-[#FE5F01] transition-colors"
              >
                +91 9661228176
              </a>
            </div>
          </div>

          {/* Tile 2: Email */}
          <div className="flex items-center gap-3.5 bg-[#001F61] border border-white/10 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#001647] border border-white/10 text-[#FE5F01]">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs font-semibold text-slate-300">
                Contact Us At
              </span>
              <a
                href="mailto:contact@biharisteel.co.in"
                className="mt-0.5 block text-xs font-bold text-white hover:text-[#FE5F01] transition-colors"
              >
                contact@biharisteel.co.in
              </a>
            </div>
          </div>

          {/* Tile 3: Factory */}
          <div className="flex items-center gap-3.5 bg-[#001F61] border border-white/10 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#001647] border border-white/10 text-[#FE5F01]">
              <Factory className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs font-semibold text-slate-300">
                Factory Address:
              </span>
              <p className="mt-0.5 text-xs text-slate-300 leading-snug">
                Kapleshwar Sthan Kharoua, Rahika, Madhubani, Bihar – 847238
              </p>
            </div>
          </div>

          {/* Tile 4: Corporate Office */}
          <div className="flex items-center gap-3.5 bg-[#001F61] border border-white/10 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#001647] border border-white/10 text-[#FE5F01]">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs font-semibold text-slate-300">
                Corporate Office:
              </span>
              <p className="mt-0.5 text-xs text-slate-300 leading-snug">
                Unit 1118, 11th Fl, Grandslam ITHUM, Tower-B, Sector-62 Noida-201309
              </p>
            </div>
          </div>

        </div>

        {/* 4. BOTTOM COPYRIGHT BAR */}
        <div className="mt-12 pt-8 border-t border-white/10 text-xs text-slate-400">
          Copyright © {new Date().getFullYear()} Bihari Steel Solutions Pvt. Ltd. | All rights Reserved.
        </div>
      </div>

      {/* 5. FLOATING WHATSAPP CHAT BUTTON */}
      <aside aria-label="WhatsApp quick connect" className="fixed bottom-6 right-6 z-40">
        <a
          href="https://wa.me/919661228176?text=Hello%20DORPRIME,%20I%20would%20like%20to%20inquire%20about%20fire%20doors%20and%20steel%20openings."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center bg-[#25D366] text-white shadow-xl hover:bg-[#20bd5a] hover:scale-105 transition-all duration-200 rounded-full"
        >
          <MessageCircle className="h-6 w-6 fill-white" />
        </a>
      </aside>
    </footer>
  );
}
