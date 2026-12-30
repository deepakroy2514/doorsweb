import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, DoorOpen } from "lucide-react";
import ScheduleAppointment from "@/components/ScheduleAppointment";
import WhyChooseUs from "@/components/WhyChooseUs";
import Certifications from "@/components/Certifications";
import { getSiteContentAsync } from "@/lib/site-content";

export const dynamic = "force-dynamic";

// All 14 official products
export const allProducts = [
  {
    title: "METAL FIRE DOORS",
    href: "/products/metal-fire-doors",
    image: "/images/metal-fire-door.jpg",
    badge: "UL 10C / EN 1634",
    spec: "Up to 240 Min Fire Rating",
    fit: "cover",
    desc: "Heavy-duty galvanised steel fire doors engineered with perimeter intumescent seals, panic exit hardware, and reinforced structural frames.",
  },
  {
    title: "WOODEN FIRE DOORS",
    href: "/products/wooden-fire-doors",
    image: "/images/wooden-fire-door.jpg",
    badge: "FD30 / FD60 / FD120",
    spec: "Certified Mineral Core",
    fit: "contain",
    desc: "Architectural natural timber fire doors combining aesthetic elegance with certified fire resistance for commercial offices, hotels, and institutional facilities.",
  },
  {
    title: "ACOUSTIC DOORS",
    href: "/products/acoustic-doors",
    image: "/images/acoustic-door.jpg",
    badge: "STC Sound Isolation",
    spec: "Multi-Seal Soundproofing",
    fit: "contain",
    desc: "Engineered high-density sound reduction doors with heavy mechanical perimeter drop seals for auditoriums, studios, and mechanical plant rooms.",
  },
  {
    title: "FIRE HOSE CABINETS",
    href: "/products/fire-hose-cabinets",
    image: "/images/fire-hose-cabinet.jpg",
    badge: "Emergency Access",
    spec: "Recessed & Surface Mount",
    fit: "cover",
    desc: "Heavy-gauge galvanised steel emergency fire hose and extinguisher cabinets designed for quick emergency access in commercial and industrial complexes.",
  },
  {
    title: "FIRE DOORS",
    href: "/products/fire-doors",
    image: "/images/fire-door.jpg",
    badge: "Certified Fire Barrier",
    spec: "Thermal Radiation Barrier",
    fit: "contain",
    desc: "Engineered fire barrier doors certified for up to 120 minutes of fire resistance, delivering compartmentalization against flames, smoke, and heat transfer.",
  },
  {
    title: "CLEAN ROOM DOORS",
    href: "/products/clean-room-doors",
    image: "/images/clean-room-door.jpg",
    badge: "GMP / ISO 14644",
    spec: "Hygienic Flush Surface",
    fit: "contain",
    desc: "Seamless flush pharmaceutical doors designed for zero air leakage, antimicrobial compliance, and high chemical resistance in sterile environments.",
  },
  {
    title: "LEAD LINED DOORS",
    href: "/products/lead-lined-doors",
    image: "/images/lead-lined-door.jpg",
    badge: "Radiation Shield",
    spec: "Certified Lead Core",
    fit: "cover",
    desc: "Continuous lead-shielded doors engineered to block harmful radiation for hospital X-ray rooms, CT scan suites, and diagnostic medical facilities.",
  },
  {
    title: "SHAFT DOORS",
    href: "/products/shaft-doors",
    image: "/images/shaft-door.jpg",
    badge: "Riser & Utility",
    spec: "Fire Rated Access Panel",
    fit: "cover",
    desc: "Fire-rated steel access doors designed for vertical duct risers, electrical conduits, and plumbing shafts with secure latching systems.",
  },
  {
    title: "FLUSH DOOR",
    href: "/products/flush-door",
    image: "/images/flush-door.jpg",
    badge: "Commercial Grade",
    spec: "Solid Core Construction",
    fit: "contain",
    desc: "High-durability solid core flush doors built for high-traffic corridors, educational institutions, commercial offices, and utility spaces.",
  },
  {
    title: "STEEL DOORS WITH WOODEN FINISH",
    href: "/products/steel-doors-wooden-finish",
    image: "/images/steel-doors-wooden-finish.jpg",
    badge: "Security + Luxury",
    spec: "Decorative Wood Grain",
    fit: "contain",
    desc: "Uncompromising heavy steel structural strength with authentic architectural wood grain texture for executive entrances and luxury villas.",
  },
  {
    title: "STEEL DOOR WOODEN FINISH WITH EMBOSS",
    href: "/products/steel-doors-wooden-finish-emboss",
    image: "/images/steel-doors-wooden-finish-emboss.jpg",
    badge: "3D Embossed Steel",
    spec: "Deep Architectural Embossing",
    fit: "cover",
    desc: "Heavy-gauge galvanised steel doors featuring deep 3D embossed geometric and traditional patterns fused with rich wood grain textures and multi-point locking.",
  },
  {
    title: "UPVC DOOR",
    href: "/products/upvc-door",
    image: "/images/upvc-doors-showcase-v2.png",
    badge: "Weather Sealed",
    spec: "Multi-Chamber Thermal",
    fit: "cover",
    desc: "High-performance multi-chamber UPVC door systems providing superior thermal insulation, sound dampening, and complete corrosion resistance.",
  },
  {
    title: "UPVC WINDOW",
    href: "/products/upvc-window",
    image: "/images/upvc-sliding-window-v2.png",
    badge: "Energy Efficient",
    spec: "Casement & Sliding",
    fit: "cover",
    desc: "Precision-extruded UPVC window frames engineered for multi-point locking security, acoustic comfort, and maximum weather resistance.",
  },
  {
    title: "CABLE TRAY",
    href: "/products/cable-tray",
    image: "/images/cable-tray.jpg",
    badge: "Heavy Galvanised",
    spec: "Perforated & Ladder Types",
    fit: "contain",
    desc: "Industrial-grade cable management containment systems manufactured from heavy-gauge hot-dip galvanised steel for power and data distribution.",
  },
  {
    title: "ALMIRAH",
    href: "/products/almirah",
    image: "/images/almirah.jpg",
    badge: "Heavy Storage",
    spec: "Reinforced Cold-Rolled Steel",
    fit: "contain",
    desc: "Heavy-gauge reinforced industrial steel storage almirahs and locker cabinets designed for secure tool, record, and document archiving.",
  },
];

export default async function Home() {
  const siteContent = await getSiteContentAsync();

  return (
    <div>
      {/* 1. HERO SECTION WITH AERIAL FACTORY IN GREENS BACKGROUND */}
      <section className="relative min-h-[580px] lg:min-h-[660px] w-full overflow-hidden border-b border-slate-200 bg-slate-900">
        {/* Factory Background Image (Aerial Drone Shot over Greens) */}
        <div className="absolute inset-0">
          <Image
            src="/images/factory-aerial-greens.jpg"
            alt="DORPRIME Aerial Steel Manufacturing Plant in Greens"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          {/* Subtle Left Scrim: Covers only the left side for text clarity; leaves the factory and green fields completely visible on the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-transparent lg:w-3/5" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent lg:hidden" />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative mx-auto flex min-h-[580px] lg:min-h-[660px] max-w-7xl flex-col justify-center px-6 py-16 lg:px-8 lg:py-24">
          <div className="max-w-xl">
            {/* Architectural Category Tag */}
            <div className="inline-flex items-center gap-3 border-l-2 border-[#FE5F01] pl-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#001647]">
                Bihari Steel Solutions Pvt. Ltd.
              </span>
              <span className="text-slate-300">|</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                DORPRIME™
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#001647] sm:text-5xl lg:text-6xl leading-[1.1]">
              Engineered for Extreme Environments.{" "}
              <span className="text-[#FE5F01]">Built for Life Safety.</span>
            </h1>

            {/* Official Brand Tagline */}
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.18em] text-slate-800">
              STRONG DOORS. SAFE SPACES.
            </p>

            {/* Authoritative Body Description */}
            <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
              Precision-manufactured fire-rated steel doors, cleanroom systems, acoustic
              enclosures, and heavy architectural openings. Designed and tested to exceed
              stringent global fire safety and life protection standards.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2.5 bg-[#001647] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#FE5F01]"
              >
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4 text-white" />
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

      {/* 2. EXPANSIVE PRODUCT GRID (ALL 15 PRODUCTS, 3 PER LINE, BORDERLESS & BIGGER) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1536px] px-6 sm:px-8 lg:px-12">
          {/* Section Header */}
          <div className="max-w-3xl">
            <div className="inline-flex items-center border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
              Complete Certified Product Line
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl lg:text-5xl">
              High-Performance Engineered Openings
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Manufactured by Bihari Steel Solutions Pvt. Ltd. to rigorous international safety,
              acoustic, and structural benchmarks for commercial, industrial, and healthcare projects.
            </p>
          </div>

          {/* Expansive Borderless 3-Column Grid */}
          <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {allProducts.map((product) => (
              <Link
                key={product.title}
                href={product.href}
                className="group flex flex-col"
              >
                {/* Big Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center">
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className={
                        product.fit === "contain"
                          ? "object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                          : "object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      }
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-slate-50 transition-colors group-hover:bg-slate-100">
                      <DoorOpen className="h-14 w-14 text-slate-300 transition-colors group-hover:text-[#001647]" />
                      <span className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                        {product.badge}
                      </span>
                    </div>
                  )}

                  {/* Certification Badge */}
                  <div className="absolute top-4 left-4 bg-[#001647] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                    {product.badge}
                  </div>
                </div>

                {/* Content Area (Borderless & Spacious) */}
                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    {/* Big Bold Product Heading */}
                    <h3 className="text-2xl font-extrabold uppercase tracking-tight text-[#001647] transition-colors group-hover:text-[#FE5F01]">
                      {product.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {product.desc}
                    </p>
                  </div>

                  {/* Bottom Technical Spec & Arrow Link */}
                  <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-xs font-bold uppercase tracking-wider text-[#001647]">
                    <span className="text-slate-500 font-semibold">{product.spec}</span>
                    <span className="flex items-center gap-1.5 text-[#001647] transition-colors group-hover:text-[#FE5F01]">
                      <span>View Details</span>
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SCHEDULE AN APPOINTMENT SECTION */}
      <ScheduleAppointment />

      {/* 4. WHY CHOOSE US SECTION */}
      <WhyChooseUs customReasons={siteContent.whyChooseUs} />

      {/* 5. CERTIFICATIONS SECTION */}
      <Certifications initialCertificates={siteContent.certificates} />
    </div>
  );
}
