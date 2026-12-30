"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { 
  ChevronDown, 
  Search, 
  ChevronRight, 
  HelpCircle, 
  Phone, 
  Mail, 
  ArrowRight, 
  ShieldCheck, 
  DoorClosed, 
  Flame, 
  FileCheck2, 
  Truck
} from "lucide-react";

interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  tag: string;
}

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    "q-1": true,
    "q-5": true,
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const defaultFaqData: FAQItem[] = [
    // 1. Fire Ratings & Standards
    {
      id: "q-1",
      category: "Fire Ratings & Standards",
      tag: "IS 3614 / BS 476",
      question: "What fire ratings do DORPRIME steel doors provide?",
      answer:
        "DORPRIME steel fire doors are manufactured and tested in compliance with IS 3614:2021 (Amended 2023) and BS 476 part 20 & 22. Assemblies are available in 60-minute, 120-minute, and up to 240-minute fire endurance ratings, providing structural integrity and thermal insulation during severe fire conditions.",
    },
    {
      id: "q-2",
      category: "Fire Ratings & Standards",
      tag: "Vision Panels",
      question: "Can fire-rated doors be equipped with vision panels (clear glass)?",
      answer:
        "Yes. We manufacture fire doors and vision panel assemblies using clear fire-barrier glass tested to retain integrity and block heat radiation for up to 120 minutes. Vision panels are framed in precision steel profiles with perimeter intumescent gaskets.",
    },
    {
      id: "q-3",
      category: "Fire Ratings & Standards",
      tag: "Smoke & Heat Seals",
      question: "What sealing systems are used to stop smoke and toxic gases?",
      answer:
        "Every certified fire door assembly is fitted with continuous perimeter intumescent seals embedded into precision frame grooves. Under exposure to heat (approx. 150°C+), the seals expand rapidly to hermetically seal the gap between the door leaf and frame, preventing smoke, hot gases, and drafts from spreading.",
    },
    {
      id: "q-4",
      category: "Fire Ratings & Standards",
      tag: "Hardware Compliance",
      question: "Are your fire doors compatible with panic exit devices and automatic door closers?",
      answer:
        "Yes. Door leaves and frames are pre-engineered with internal structural reinforcement plates for panic exit push bars, heavy-duty mortise locks, overhead hydraulic door closers, and magnetic hold-open systems, ensuring full life-safety code compliance.",
    },

    // 2. Materials & Custom Specs
    {
      id: "q-5",
      category: "Materials & Specs",
      tag: "Steel Grades",
      question: "What steel materials and thicknesses are utilized in fabrication?",
      answer:
        "We utilize prime hot-dip galvanised (GI) and cold-rolled steel sheets. Standard frame thicknesses range from 1.2 mm to 1.6 mm GI sheet, while door leaves are manufactured from 0.8 mm, 1.0 mm, or 1.2 mm GI sheets with internal stiffeners for maximum rigidity.",
    },
    {
      id: "q-6",
      category: "Materials & Specs",
      tag: "Core Infill",
      question: "What infill core materials are available?",
      answer:
        "Depending on acoustic, thermal, or fire endurance requirements, our doors are available with resin-impregnated honeycomb cores, high-density mineral wool cores, or rigid polyurethane foam (PUF) insulation for exterior and cleanroom environments.",
    },
    {
      id: "q-7",
      category: "Materials & Specs",
      tag: "Custom Sizing",
      question: "Can you manufacture bespoke door sizes for non-standard wall openings?",
      answer:
        "Yes. Operating computerized fiber lasers and multi-axis CNC press brakes at our manufacturing works, we fabricate single-leaf and equal/unequal double-leaf assemblies to exact architectural opening dimensions without compromising structural integrity or test compliance.",
    },
    {
      id: "q-8",
      category: "Materials & Specs",
      tag: "Finishes",
      question: "What surface finishes and colors are available?",
      answer:
        "Doors are available in multi-stage epoxy zinc-phosphate primer, electrostatic polyester powder coating in any standard RAL shade, and architectural embossed steel with authentic wood-grain textures for executive and hospitality environments.",
    },
    {
      id: "q-9",
      category: "Materials & Specs",
      tag: "Other Products",
      question: "What other products does Bihari Steel Solutions manufacture?",
      answer:
        "In addition to metal and wooden fire doors, Bihari Steel Solutions manufactures clean room flush doors, acoustic soundproof doors, lead-lined radiation shielding doors, shaft access doors, fire hose cabinets, heavy-duty cable trays, industrial storage almirahs, and custom CNC sheet metal components.",
    },

    // 3. Certifications & Audits
    {
      id: "q-10",
      category: "Certifications",
      tag: "ISO Certifications",
      question: "Which ISO standards does Bihari Steel Solutions comply with?",
      answer:
        "Bihari Steel Solutions Private Limited holds active accredited certifications: ISO 9001:2015 for Quality Management Systems, ISO 14001:2015 for Environmental Management Systems, and ISO 45001:2018 for Occupational Health & Safety Management Systems.",
    },
    {
      id: "q-11",
      category: "Certifications",
      tag: "Government Recognition",
      question: "Is Bihari Steel Solutions recognized by the Government of India?",
      answer:
        "Yes. The company is officially recognized by the Department for Promotion of Industry and Internal Trade (DPIIT), Ministry of Commerce & Industry under the Startup India initiative (Certificate No. DIPP282124) in the Construction Materials sector, and holds an active DGFT Importer-Exporter Code (IEC: AAOCB8519Q).",
    },
    {
      id: "q-12",
      category: "Certifications",
      tag: "Test Documentation",
      question: "Do you supply test reports and mill certificates with shipments?",
      answer:
        "Yes. Every dispatch is accompanied by standard manufacturer test certificates, raw material metallurgical mill test reports, and compliance documentation referenced against IS 3614:2021 and BS 476 test standards for client and consultant approvals.",
    },
    {
      id: "q-13",
      category: "Certifications",
      tag: "IndiaMART TrustSEAL",
      question: "Is Bihari Steel Solutions verified by IndiaMART TrustSEAL?",
      answer:
        "Yes. Bihari Steel Solutions Private Limited holds an active IndiaMART TrustSEAL (Certificate No. TS-PRO-254565), verifying GST registration, bank account records, and genuine manufacturing facility credentials in Bihar, India.",
    },

    // 4. Procurement & Delivery
    {
      id: "q-13",
      category: "Procurement & Delivery",
      tag: "Quotation Process",
      question: "How do I request a door schedule quotation for a project?",
      answer:
        "You can submit your door schedule, BOQ, or project specifications directly through our website Contact form, or email your drawings to contact@biharisteel.co.in. Our estimating desk provides itemized pricing and delivery schedules.",
    },
    {
      id: "q-14",
      category: "Procurement & Delivery",
      tag: "Plant & Offices",
      question: "Where are your manufacturing works and corporate offices located?",
      answer:
        "Our Corporate Office is located at Unit No. 1118, 11th Floor, The GRANDSLAM ITHUM, Tower-B, Sector-62 Noida-201309. Our primary manufacturing works and steel door display outlet are located at Kapleshwar Sthan Kharoua, Rahika, Madhubani, Bihar - 847238.",
    },
  ];

  const [faqsList, setFaqsList] = useState<FAQItem[]>(defaultFaqData);

  useEffect(() => {
    fetch("/api/admin/content")
      .then((res) => res.json())
      .then((json) => {
        if (json?.data?.faqs && Array.isArray(json.data.faqs) && json.data.faqs.length > 0) {
          setFaqsList(json.data.faqs);
        }
      })
      .catch(() => {});
  }, []);

  const categories = [
    "All",
    "Fire Ratings & Standards",
    "Materials & Specs",
    "Certifications",
    "Procurement & Delivery",
  ];

  // Filter questions based on category and search query
  const filteredFAQs = useMemo(() => {
    return faqsList.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        item.tag.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [faqsList, activeCategory, searchQuery]);

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative border-b border-slate-200 bg-[#001647] py-16 text-white lg:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-[#FE5F01]" />
            <span className="text-[#FE5F01]">FAQ</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#FED3AD]">
              <span>Bihari Steel Solutions Pvt. Ltd.</span>
              <span className="text-white/40">•</span>
              <span className="text-white">DORPRIME™</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Frequently Asked Questions
            </h1>

            <p className="mt-3 text-sm font-bold uppercase tracking-[0.15em] text-[#FED3AD]">
              BUILT FOR SAFETY. MADE FOR DURABILITY.
            </p>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
              Technical guidance on fire ratings, standards compliance (IS 3614 / BS 476), material specifications, 
              hardware compatibility, and project procurement.
            </p>
          </div>

          {/* Real-time Search Box */}
          <div className="mt-8 max-w-2xl">
            <div className="relative flex items-center">
              <Search className="absolute left-4 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions by keyword, standard, or rating (e.g. IS 3614, 120 minutes, glass, Noida)..."
                className="w-full bg-white pl-11 pr-4 py-3.5 text-xs text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FE5F01]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 text-xs font-bold text-slate-400 hover:text-slate-600 px-2 py-1"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY FILTER TABS & ACCORDION LIST */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 mb-8">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors border ${
                    isActive
                      ? "bg-[#001647] text-white border-[#001647]"
                      : "bg-white text-slate-700 border-slate-200 hover:border-[#001647]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-6 font-semibold">
            <span>
              Showing {filteredFAQs.length} {filteredFAQs.length === 1 ? "question" : "questions"}
            </span>
            {searchQuery && (
              <span>Filtered by: &ldquo;{searchQuery}&rdquo;</span>
            )}
          </div>

          {/* Accordion Cards List */}
          {filteredFAQs.length === 0 ? (
            <div className="bg-white border-2 border-slate-200 p-12 text-center space-y-3">
              <HelpCircle className="mx-auto h-10 w-10 text-slate-400" />
              <h3 className="text-base font-bold text-slate-800">
                No matching questions found
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                We could not find any FAQ matching &ldquo;{searchQuery}&rdquo;. Try another search term or reach out to our team directly.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="mt-2 text-xs font-bold text-[#FE5F01] hover:underline"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFAQs.map((faq) => {
                const isOpen = !!openItems[faq.id];
                return (
                  <div
                    key={faq.id}
                    className={`bg-white border transition-all duration-200 ${
                      isOpen ? "border-[#001647] shadow-xs" : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <button
                      onClick={() => toggleItem(faq.id)}
                      className="w-full flex items-center justify-between p-5 text-left gap-4"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-block shrink-0 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">
                          {faq.tag}
                        </span>
                        <h3 className="text-sm sm:text-base font-bold text-[#001647]">
                          {faq.question}
                        </h3>
                      </div>

                      <div className={`flex h-8 w-8 shrink-0 items-center justify-center border border-slate-200 transition-transform duration-200 ${
                        isOpen ? "rotate-180 bg-[#001647] text-white border-[#001647]" : "bg-slate-50 text-slate-700"
                      }`}>
                        <ChevronDown className="h-4 w-4" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 border-t border-slate-100">
                        <p className="text-xs sm:text-sm leading-relaxed text-slate-600 pl-2 border-l-2 border-[#FE5F01]">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* 3. STILL HAVE QUESTIONS CTA BOX */}
          <div className="mt-14 bg-white border-2 border-[#001647] p-8 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
                  <span>Technical Assistance</span>
                </div>
                <h3 className="mt-2 text-xl font-extrabold uppercase tracking-tight text-[#001647]">
                  Have a specific technical question?
                </h3>
                <p className="mt-1 text-xs text-slate-600 max-w-xl">
                  Our engineering teams in Noida and Madhubani can review your project door schedule, fire endurance ratings, or structural opening requirements.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#001647] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#FE5F01] transition-colors"
                >
                  <span>Contact Our Team</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href="tel:+911204015151"
                  className="inline-flex items-center gap-2 border border-slate-300 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 hover:border-[#001647] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#FE5F01]" />
                  <span>+91 1204015151</span>
                </a>
                <a
                  href="tel:+919661228176"
                  className="inline-flex items-center gap-2 border border-slate-300 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 hover:border-[#001647] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#FE5F01]" />
                  <span>+91 9661228176</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
