"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Phone, Mail, ArrowRight } from "lucide-react";
import { brandTheme } from "@/lib/theme";

// The 14 official products requested
export const productsCol1 = [
  { name: "METAL FIRE DOORS", href: "/products/metal-fire-doors" },
  { name: "WOODEN FIRE DOORS", href: "/products/wooden-fire-doors" },
  { name: "FIRE DOORS", href: "/products/fire-doors" },
  { name: "FIRE HOSE CABINETS", href: "/products/fire-hose-cabinets" },
  { name: "SHAFT DOORS", href: "/products/shaft-doors" },
];

export const productsCol2 = [
  { name: "CLEAN ROOM DOORS", href: "/products/clean-room-doors" },
  { name: "ACOUSTIC DOORS", href: "/products/acoustic-doors" },
  { name: "LEAD LINED DOORS", href: "/products/lead-lined-doors" },
  { name: "FLUSH DOOR", href: "/products/flush-door" },
  { name: "STEEL DOORS WITH WOODEN FINISH", href: "/products/steel-doors-wooden-finish" },
];

export const productsCol3 = [
  { name: "STEEL DOOR WOODEN FINISH WITH EMBOSS", href: "/products/steel-doors-wooden-finish-emboss" },
  { name: "UPVC DOOR", href: "/products/upvc-door" },
  { name: "UPVC WINDOW", href: "/products/upvc-window" },
  { name: "CABLE TRAY", href: "/products/cable-tray" },
  { name: "ALMIRAH", href: "/products/almirah" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileProductsExpanded, setMobileProductsExpanded] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Close dropdown on outside click or Esc
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProductsOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsProductsOpen(false);
        setIsMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setIsProductsOpen(false);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsProductsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsProductsOpen(false);
    }, 120);
  };

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "ABOUT US", href: "/about" },
    { name: "PRODUCTS", isDropdown: true },
    { name: "FAQ", href: "/faq" },
    { name: "CONTACT", href: "/contact" },
    { name: "BLOGS", href: "/blogs" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-xs">
      {/* 1. UPPER BRAND & CONTACT BAR (Allows the logo to be big without stretching the navigation) */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 lg:px-8">
          {/* Large Brand Logo with CSS white-background removal */}
          <Link href="/" className="flex items-center" aria-label="DORPRIME Home">
            <Image
              src={brandTheme.assets.logoLockup}
              alt="DORPRIME"
              width={340}
              height={85}
              className="h-16 sm:h-20 w-auto object-contain mix-blend-multiply"
              style={{ mixBlendMode: "multiply" }}
              priority
            />
          </Link>

          {/* Right Corporate Contact Blocks & Direct Action */}
          <div className="hidden items-center gap-8 md:flex">
            {/* Phone Block */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-slate-200 text-[#001647]">
                <Phone className="h-4 w-4 text-[#B00201]" />
              </div>
              <div className="text-left">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Direct Inquiries
                </div>
                <a
                  href="tel:+911204015151"
                  className="block text-sm font-bold text-[#001647] hover:text-[#B00201] transition-colors"
                >
                  +91 1204015151
                </a>
                <a
                  href="tel:+919661228176"
                  className="block text-sm font-bold text-[#001647] hover:text-[#B00201] transition-colors"
                >
                  +91 9661228176
                </a>
              </div>
            </div>

            {/* Email Block */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-slate-200 text-[#001647]">
                <Mail className="h-4 w-4 text-[#FE5F01]" />
              </div>
              <div className="text-left">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Email Desk
                </div>
                <a
                  href="mailto:contact@biharisteel.co.in"
                  className="text-sm font-bold text-[#001647] hover:text-[#B00201] transition-colors"
                >
                  contact@biharisteel.co.in
                </a>
              </div>
            </div>

          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center border border-slate-200 text-slate-800 hover:bg-slate-50 md:hidden"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6 text-[#B00201]" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* 2. LOWER NAVIGATION BAR (Tight, purposeful, zero empty vertical space) */}
      <div className="hidden border-b border-slate-200 bg-[#F8FAFC] md:block">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-6 lg:px-8">
          <nav className="flex h-full items-center gap-1 lg:gap-2">
            {navLinks.map((item) => {
              if (item.isDropdown) {
                const isProductsActive = pathname?.startsWith("/products");
                return (
                  <div
                    key={item.name}
                    ref={dropdownRef}
                    className="relative flex h-full items-center"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      onClick={() => setIsProductsOpen(!isProductsOpen)}
                      className={`relative flex h-full items-center gap-1.5 px-3.5 text-[13px] font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                        isProductsOpen || isProductsActive
                          ? "bg-white text-[#001647] border-x border-slate-200"
                          : "text-slate-700 hover:text-[#001647] hover:bg-slate-200/50"
                      }`}
                      aria-expanded={isProductsOpen}
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          isProductsOpen ? "rotate-180 text-[#B00201]" : "text-slate-400"
                        }`}
                      />
                      {(isProductsOpen || isProductsActive) && (
                        <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B00201]" />
                      )}
                    </button>

                    {/* Architectural Products Dropdown */}
                    <div
                      className={`absolute left-0 top-full pt-0.5 transition-all duration-150 ease-out z-50 ${
                        isProductsOpen
                          ? "opacity-100 visible translate-y-0 pointer-events-auto"
                          : "opacity-0 invisible -translate-y-1 pointer-events-none"
                      }`}
                      style={{ width: "740px" }}
                    >
                      <div className="border border-slate-200 border-t-2 border-t-[#001647] bg-white p-6 shadow-xl">
                        <div className="grid grid-cols-3 gap-6 divide-x divide-slate-100">
                          {/* Column 1 */}
                          <div className="space-y-1 pr-4">
                            {productsCol1.map((p) => (
                              <Link
                                key={p.name}
                                href={p.href}
                                className="block py-2 text-[12px] font-semibold text-slate-800 transition-colors hover:text-[#B00201]"
                              >
                                {p.name}
                              </Link>
                            ))}
                          </div>

                          {/* Column 2 */}
                          <div className="space-y-1 px-4">
                            {productsCol2.map((p) => (
                              <Link
                                key={p.name}
                                href={p.href}
                                className="block py-2 text-[12px] font-semibold text-slate-800 transition-colors hover:text-[#B00201]"
                              >
                                {p.name}
                              </Link>
                            ))}
                          </div>

                          {/* Column 3 */}
                          <div className="space-y-1 pl-4">
                            {productsCol3.map((p) => (
                              <Link
                                key={p.name}
                                href={p.href}
                                className="block py-2 text-[12px] font-semibold text-slate-800 transition-colors hover:text-[#B00201]"
                              >
                                {p.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href!}
                  className={`relative flex h-full items-center px-3.5 text-[13px] font-bold tracking-wider uppercase transition-colors ${
                    isActive
                      ? "bg-white text-[#001647] border-x border-slate-200"
                      : "text-slate-700 hover:text-[#001647] hover:bg-slate-200/50"
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B00201]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Sub-Tag */}
          <div className="text-[11px] font-semibold tracking-wider uppercase text-slate-500">
            Bihari Steel Solutions Pvt. Ltd.
          </div>
        </div>
      </div>

      {/* 3. MARQUEE STRIP: DORPRIME IS A UNIT OF BIHARI STEEL SOLUTIONS (WITH BOTH LOGOS) */}
      <div className="overflow-hidden border-b border-slate-200 bg-[#F1F5F9] py-2">
        <div className="animate-marquee flex items-center whitespace-nowrap">
          {/* Track 1 */}
          <div className="flex items-center shrink-0">
            {[0, 1, 2].map((idx) => (
              <div key={`m1-${idx}`} className="flex items-center gap-6 px-8 text-xs">
                <div className="flex items-center gap-2">
                  <Image
                    src="/images/dorprime-mark.png"
                    alt="DORPRIME Mark"
                    width={28}
                    height={26}
                    className="h-5 w-auto object-contain"
                  />
                  <span className="font-extrabold tracking-wider text-[#001647]">DORPRIME™</span>
                </div>

                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
                  IS A UNIT OF
                </span>

                <div className="flex items-center gap-2">
                  <Image
                    src="/images/bss-mark.png"
                    alt="BSS Logo"
                    width={56}
                    height={22}
                    className="h-5 w-auto object-contain"
                  />
                  <span className="font-extrabold tracking-wider text-[#001647]">
                    BIHARI STEEL SOLUTIONS PVT. LTD.
                  </span>
                </div>

                <span className="text-[#FE5F01] font-bold">◆</span>
                <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-600">
                  HEAVY-DUTY FIRE DOORS • CNC PRECISION • LASER CUTTING
                </span>
                <span className="text-slate-300 font-bold">◆</span>
              </div>
            ))}
          </div>

          {/* Track 2 (Exact Duplicate for Seamless 60fps Loop) */}
          <div className="flex items-center shrink-0" aria-hidden="true">
            {[0, 1, 2].map((idx) => (
              <div key={`m2-${idx}`} className="flex items-center gap-6 px-8 text-xs">
                <div className="flex items-center gap-2">
                  <Image
                    src="/images/dorprime-mark.png"
                    alt="DORPRIME Mark"
                    width={28}
                    height={26}
                    className="h-5 w-auto object-contain"
                  />
                  <span className="font-extrabold tracking-wider text-[#001647]">DORPRIME™</span>
                </div>

                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
                  IS A UNIT OF
                </span>

                <div className="flex items-center gap-2">
                  <Image
                    src="/images/bss-mark.png"
                    alt="BSS Logo"
                    width={56}
                    height={22}
                    className="h-5 w-auto object-contain"
                  />
                  <span className="font-extrabold tracking-wider text-[#001647]">
                    BIHARI STEEL SOLUTIONS PVT. LTD.
                  </span>
                </div>

                <span className="text-[#FE5F01] font-bold">◆</span>
                <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-600">
                  HEAVY-DUTY FIRE DOORS • CNC PRECISION • LASER CUTTING
                </span>
                <span className="text-slate-300 font-bold">◆</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">
          {/* Quick Mobile Contact Links */}
          <div className="mb-4 flex flex-col gap-2 border-b border-slate-100 pb-4 text-xs font-medium text-slate-700">
            <a href="tel:+911204015151" className="flex items-center gap-2 text-[#001647] font-bold">
              <Phone className="h-3.5 w-3.5 text-[#B00201]" />
              <span>+91 1204015151</span>
            </a>
            <a href="tel:+919661228176" className="flex items-center gap-2 text-[#001647] font-bold">
              <Phone className="h-3.5 w-3.5 text-[#B00201]" />
              <span>+91 9661228176</span>
            </a>
            <a href="mailto:contact@biharisteel.co.in" className="flex items-center gap-2 text-[#001647] font-bold">
              <Mail className="h-3.5 w-3.5 text-[#FE5F01]" />
              <span>contact@biharisteel.co.in</span>
            </a>
          </div>

          <nav className="flex flex-col space-y-1">
            {navLinks.map((item) => {
              if (item.isDropdown) {
                return (
                  <div key={item.name} className="border-b border-slate-100 pb-2">
                    <button
                      onClick={() => setMobileProductsExpanded(!mobileProductsExpanded)}
                      className="flex w-full items-center justify-between py-2 text-sm font-bold text-slate-900 uppercase tracking-wider"
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-500 transition-transform ${
                          mobileProductsExpanded ? "rotate-180 text-[#B00201]" : ""
                        }`}
                      />
                    </button>

                    {mobileProductsExpanded && (
                      <div className="mt-1 space-y-1 border-l-2 border-slate-200 pl-4">
                        {[...productsCol1, ...productsCol2, ...productsCol3].map((p) => (
                          <Link
                            key={p.name}
                            href={p.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-1.5 text-xs font-medium text-slate-700 hover:text-[#B00201]"
                          >
                            {p.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href!}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block py-2 text-sm font-bold uppercase tracking-wider ${
                    isActive ? "text-[#B00201]" : "text-slate-900 hover:text-[#001647]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

        </div>
      )}
    </header>
  );
}
