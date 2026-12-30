import React from "react";
import { Check } from "lucide-react";

export const reasons = [
  {
    num: "01",
    title: "UL 10C & Global Fire Certifications",
    desc: "Every fire-rated door is engineered and tested to internationally recognized fire endurance benchmarks (UL 10C, EN 1634-1, BS 476, and IS 3614) delivering up to 240 minutes of proven integrity and thermal insulation.",
    points: [
      "Certified 60, 120, and 240-minute fire ratings",
      "Perimeter intumescent smoke and thermal seals",
      "Panic hardware and automated closer compatibility",
    ],
  },
  {
    num: "02",
    title: "In-House Automated CNC & Laser Plant",
    desc: "Manufactured inside Bihari Steel Solutions' advanced production facility using high-precision CNC fiber laser cutting, multi-axis bending, and automated assembly bays for zero-tolerance door and frame alignment.",
    points: [
      "High-speed fiber laser cutting with 0.1mm tolerance",
      "Automated press-brake bending for rigid box frames",
      "Reinforced hinge and lock reinforcement plates",
    ],
  },
  {
    num: "03",
    title: "Custom Architectural Flexibility",
    desc: "We adapt to complex architectural specifications without compromising certification—including custom vision panels, lead lining for radiation suites, acoustic cores, and decorative wood finishes.",
    points: [
      "Single and double-leaf custom dimensional sizing",
      "Powder-coated RAL finishes and luxury wood-grain lamination",
      "Seamless cleanroom and acoustic perimeter drop seals",
    ],
  },
  {
    num: "04",
    title: "Rigorous QA & Metallurgical Traceability",
    desc: "Backed by an ISO 9001:2015 certified quality management system. Every door leaf, frame profile, and hardware batch comes with factory test certificates, metallurgical mill reports, and warranty backed support.",
    points: [
      "Prime hot-dip galvanised and cold-rolled steel coils",
      "Independent third-party laboratory test reports",
      "Standardised warranty and lifetime technical service",
    ],
  },
];

export default function WhyChooseUs({ customReasons }: { customReasons?: { num: string; title: string; desc: string; points: string[] }[] } = {}) {
  const activeReasons = customReasons && customReasons.length > 0 ? customReasons : reasons;

  return (
    <section className="bg-[#001647] py-20 lg:py-28 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#FE5F01]">
            Manufacturing Pedigree
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Why Industry Leaders Choose DORPRIME
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Manufactured by Bihari Steel Solutions Pvt. Ltd., our steel openings combine
            two decades of precision fabrication with life-safety compliance trusted across
            commercial towers, industrial parks, and healthcare developments.
          </p>
        </div>

        {/* 4 Architectural Reason Blocks */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          {activeReasons.map((reason) => (
            <div
              key={reason.num}
              className="flex flex-col justify-between border-t-2 border-[#FE5F01] bg-[#001F61] p-8 sm:p-10 transition-colors hover:bg-[#002575]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-extrabold text-white/30 font-mono">
                    {reason.num}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#FE5F01]">
                    DORPRIME Standard
                  </span>
                </div>

                <h3 className="mt-4 text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-white">
                  {reason.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {reason.desc}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="space-y-2">
                  {reason.points.map((pt) => (
                    <div key={pt} className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#FE5F01]" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
