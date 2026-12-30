"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

export interface CertificateItem {
  id: string;
  code: string;
  name: string;
  authority: string;
  image: string;
}

export const certificatesList: CertificateItem[] = [
  {
    id: "iso-9001",
    code: "ISO 9001:2015",
    name: "Quality Management System",
    authority: "ICS International Certification (IAF / NAF)",
    image: "/images/certificates/iso-9001.png",
  },
  {
    id: "iso-14001",
    code: "ISO 14001:2015",
    name: "Environmental Management System",
    authority: "Universal Certification Services (IAF / NAF)",
    image: "/images/certificates/iso-14001.png",
  },
  {
    id: "iso-45001",
    code: "ISO 45001:2018",
    name: "Occupational Health & Safety",
    authority: "Universal Certification Services (IAF / NAF)",
    image: "/images/certificates/iso-45001.png",
  },
  {
    id: "startup-india",
    code: "Startup India",
    name: "Certificate of Recognition",
    authority: "DPIIT, Ministry of Commerce & Industry, Govt. of India",
    image: "/images/certificates/startup-india.png",
  },
  {
    id: "dgft-iec",
    code: "DGFT IEC Code",
    name: "Importer-Exporter Authorization",
    authority: "Ministry of Commerce and Industry, Govt. of India",
    image: "/images/certificates/dgft-iec.png",
  },
  {
    id: "indiamart-trustseal",
    code: "IndiaMART TrustSEAL",
    name: "Certificate of Trust",
    authority: "Verified Business • Bihari Steel Solutions Pvt. Ltd.",
    image: "/images/certificates/indiamart-trustseal.png",
  },
  {
    id: "ajeo-fire-test-report",
    code: "Fire Door Test Report",
    name: "Fire Resistance Testing – Metallic Hinged Double Leaf Fire Door",
    authority: "AJEO Testing Labs Pvt. Ltd. (TC-14003)",
    image: "/images/certificates/ajeo-fire-test-report.png",
  },
];

export default function Certifications({ initialCertificates }: { initialCertificates?: CertificateItem[] } = {}) {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const activeCerts = initialCertificates && initialCertificates.length > 0 ? initialCertificates : certificatesList;

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (selectedCert) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedCert]);

  // Manual scroll buttons
  const scrollBy = (offset: number) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  // Duplicate items 4 times for continuous seamless looping
  const carouselItems = [
    ...activeCerts,
    ...activeCerts,
    ...activeCerts,
    ...activeCerts,
  ];

  return (
    <section id="certifications" className="relative bg-slate-50 py-16 lg:py-24 border-b border-slate-200 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Simplified, Elegant Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <div className="inline-flex items-center border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
              Accreditations & Standards
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl">
              Official Certifications
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
              Audited and certified by accredited national and international authorities for quality, environmental safety, and structural manufacturing integrity.
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => scrollBy(-320)}
              aria-label="Scroll previous"
              className="flex h-10 w-10 items-center justify-center border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#001647] hover:bg-[#001647] hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scrollBy(320)}
              aria-label="Scroll next"
              className="flex h-10 w-10 items-center justify-center border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#001647] hover:bg-[#001647] hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* AUTO-LOOPING CAROUSEL */}
      <div
        className="mt-10 relative w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Soft edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-slate-50 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-slate-50 to-transparent" />

        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto scrollbar-none"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div
            className="flex gap-6 shrink-0 py-3 px-6"
            style={{
              animation: isPaused ? "none" : "marqueeLoop 40s linear infinite",
              willChange: "transform",
            }}
          >
            {carouselItems.map((cert, index) => (
              <div
                key={`${cert.id}-${index}`}
                onClick={() => setSelectedCert(cert)}
                className="group cursor-pointer w-[260px] sm:w-[300px] shrink-0 bg-white border border-slate-200 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#001647] hover:shadow-md"
              >
                {/* Clean Certificate Sheet Frame */}
                <div className="relative aspect-[1/1.38] w-full overflow-hidden bg-slate-100/60 p-3">
                  <div className="relative h-full w-full bg-white shadow-xs border border-slate-200/80">
                    <Image
                      src={cert.image}
                      alt={`${cert.code} - ${cert.name}`}
                      fill
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                      sizes="(max-width: 640px) 260px, 300px"
                    />

                    {/* Clean Hover Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-[#001647]/50 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                      <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#001647] shadow-sm">
                        <ZoomIn className="h-3.5 w-3.5 text-[#FE5F01]" />
                        <span>Enlarge</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Clean Caption Below */}
                <div className="p-4 border-t border-slate-100">
                  <div className="text-xs font-bold uppercase tracking-wide text-[#001647] group-hover:text-[#FE5F01] transition-colors">
                    {cert.code}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-slate-600 line-clamp-1">
                    {cert.name}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-400 line-clamp-1">
                    {cert.authority}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CLEAN FULLSCREEN LIGHTBOX MODAL (NO PDF / NO DOWNLOAD) */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-xs"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative flex flex-col items-center max-h-[95vh] max-w-3xl w-full bg-white p-4 sm:p-6 shadow-2xl border border-slate-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex w-full items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold uppercase tracking-tight text-[#001647]">
                  {selectedCert.code}
                </h3>
                <p className="text-xs text-slate-500">{selectedCert.name} • {selectedCert.authority}</p>
              </div>

              <button
                onClick={() => setSelectedCert(null)}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center border border-slate-200 bg-slate-100 text-slate-700 transition-colors hover:bg-[#001647] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Certificate Display */}
            <div className="relative mt-4 w-full h-[65vh] sm:h-[75vh] bg-slate-50 border border-slate-200 overflow-hidden">
              <Image
                src={selectedCert.image}
                alt={`${selectedCert.code} - ${selectedCert.name}`}
                fill
                className="object-contain p-2"
                sizes="(max-width: 1024px) 100vw, 800px"
                priority
              />
            </div>
          </div>
        </div>
      )}

      {/* Infinite loop keyframe */}
      <style jsx global>{`
        @keyframes marqueeLoop {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
