import fs from "fs";
import path from "path";
import { Redis } from "@upstash/redis";

const CONTENT_FILE_PATH = path.join(process.cwd(), "data", "site-content.json");

export interface ProductImages {
  primary: string;
  banner?: string;
  showcase?: string;
  diagram?: string;
  gallery?: string[];
}

export interface ProductItem {
  id: string;
  name: string;
  slug: string;
  href: string;
  status: "active" | "pending";
  rating: string;
  image: string;
  images?: ProductImages;
  description: string;
}

export interface CompanyInfo {
  name: string;
  legalName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  supportEmail: string;
  headOffice: string;
  factoryAddress: string;
  workingHours: string;
  gstNumber: string;
  udyamNumber: string;
  announcementText: string;
}

export interface HeroStat {
  label: string;
  value: string;
}

export interface HeroSection {
  badge: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  stats: HeroStat[];
}

export interface CertificateItem {
  id: string;
  code: string;
  name: string;
  authority: string;
  image: string;
  validity?: string;
}

export interface WhyChooseUsItem {
  id: string;
  num: string;
  title: string;
  desc: string;
  points: string[];
}

export interface FAQItem {
  id: string;
  category: string;
  tag: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
}

export interface ClientLogo {
  id: string;
  name: string;
  logo: string;
}

export interface SEOSettings {
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  keywords: string;
  googleAnalyticsId: string;
  googleTagManagerId: string;
  canonicalUrl?: string;
}

export interface WidgetSettings {
  whatsappButtonEnabled: boolean;
  whatsappNumber: string;
  whatsappGreetingText: string;
  whatsappPrefilledMessage: string;
  announcementTickerEnabled: boolean;
  announcementTickerText: string;
  announcementLink: string;
  emergencyPhoneBannerEnabled: boolean;
  emergencyPhoneNumber: string;
}

export interface SiteContent {
  companyInfo: CompanyInfo;
  hero: HeroSection;
  pageImages: Record<string, string>;
  products: ProductItem[];
  socialLinks: Record<string, string>;
  certificates?: CertificateItem[];
  whyChooseUs?: WhyChooseUsItem[];
  faqs?: FAQItem[];
  testimonials?: TestimonialItem[];
  clientLogos?: ClientLogo[];
  seo?: SEOSettings;
  widgets?: WidgetSettings;
}

const DEFAULT_CERTIFICATES: CertificateItem[] = [
  {
    id: "iso-9001",
    code: "ISO 9001:2015",
    name: "Quality Management System",
    authority: "ICS International Certification (IAF / NAF)",
    image: "/images/certificates/iso-9001.png",
    validity: "Active / Verified",
  },
  {
    id: "iso-14001",
    code: "ISO 14001:2015",
    name: "Environmental Management System",
    authority: "Universal Certification Services (IAF / NAF)",
    image: "/images/certificates/iso-14001.png",
    validity: "Active / Verified",
  },
  {
    id: "iso-45001",
    code: "ISO 45001:2018",
    name: "Occupational Health & Safety",
    authority: "Universal Certification Services (IAF / NAF)",
    image: "/images/certificates/iso-45001.png",
    validity: "Active / Verified",
  },
  {
    id: "startup-india",
    code: "Startup India",
    name: "Certificate of Recognition",
    authority: "DPIIT, Ministry of Commerce & Industry, Govt. of India",
    image: "/images/certificates/startup-india.png",
    validity: "Recognized",
  },
  {
    id: "dgft-iec",
    code: "DGFT IEC Code",
    name: "Importer-Exporter Authorization",
    authority: "Ministry of Commerce and Industry, Govt. of India",
    image: "/images/certificates/dgft-iec.png",
    validity: "Authorized",
  },
  {
    id: "indiamart-trustseal",
    code: "IndiaMART TrustSEAL",
    name: "Certificate of Trust",
    authority: "Verified Business • Bihari Steel Solutions Pvt. Ltd.",
    image: "/images/certificates/indiamart-trustseal.png",
    validity: "Verified",
  },
  {
    id: "ajeo-fire-test-report",
    code: "Fire Door Test Report",
    name: "Fire Resistance Testing – Metallic Hinged Double Leaf Fire Door",
    authority: "AJEO Testing Labs Pvt. Ltd. (TC-14003)",
    image: "/images/certificates/ajeo-fire-test-report.png",
    validity: "Issued 02/09/2026",
  },
];

const DEFAULT_WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: "reason-1",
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
    id: "reason-2",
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
    id: "reason-3",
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
    id: "reason-4",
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

const DEFAULT_FAQS: FAQItem[] = [
  {
    id: "q-1",
    category: "Fire Ratings & Standards",
    tag: "IS 3614 / BS 476",
    question: "What fire ratings do DORPRIME steel doors provide?",
    answer: "DORPRIME steel fire doors are manufactured and tested in compliance with IS 3614:2021 (Amended 2023) and BS 476 part 20 & 22. Assemblies are available in 60-minute, 120-minute, and up to 240-minute fire endurance ratings, providing structural integrity and thermal insulation during severe fire conditions.",
  },
  {
    id: "q-2",
    category: "Fire Ratings & Standards",
    tag: "Vision Panels",
    question: "Can fire-rated doors be equipped with vision panels (clear glass)?",
    answer: "Yes. We manufacture fire doors and vision panel assemblies using clear fire-barrier glass tested to retain integrity and block heat radiation for up to 120 minutes. Vision panels are framed in precision steel profiles with perimeter intumescent gaskets.",
  },
  {
    id: "q-3",
    category: "Materials & Specs",
    tag: "Galvanized Steel",
    question: "What gauge of sheet steel is used for door leaves and frames?",
    answer: "Standard DORPRIME door frames use 1.6mm (16 gauge) prime galvanized steel, while leaves are formed from 1.2mm (18 gauge) sheets with internal vertical stiffeners and rockwool/ceramic insulation cores.",
  },
  {
    id: "q-4",
    category: "Certifications",
    tag: "Quality Control",
    question: "Do you supply testing certificates and factory inspection reports?",
    answer: "Yes, every batch delivered includes official Factory Test Certificates (FTC), metallurgical mill inspection sheets, and verified test certificates from NABL accredited test laboratories.",
  },
  {
    id: "q-5",
    category: "Procurement & Delivery",
    tag: "Supply Chain",
    question: "What is your standard manufacturing lead time for custom door orders?",
    answer: "Standard catalog items are dispatched within 7–10 working days. Custom architectural specifications typically take 15–20 working days depending on quantity, finish, and hardware integration.",
  },
];

const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    author: "Rajesh Malhotra",
    role: "Chief MEP Consultant",
    company: "Apex Commercial Towers",
    quote: "DORPRIME's 120-minute fire doors passed local fire authority inspection seamlessly. The dimensional tolerances and pre-hung hinges saved us over 3 weeks of installation time.",
    rating: 5,
  },
  {
    id: "test-2",
    author: "Vikram Singhania",
    role: "Project Director",
    company: "Metro Infrastructure Pvt Ltd",
    quote: "Their acoustic rated doors delivered the exact STC 45 performance we needed for our auditorium and broadcast studios. Exceptional build quality.",
    rating: 5,
  },
  {
    id: "test-3",
    author: "Ananya Deshmukh",
    role: "Principal Architect",
    company: "Studio Form & Space",
    quote: "Finding cleanroom doors that satisfy both ISO 14644 airtightness and clean architectural lines was a challenge until we partnered with DORPRIME.",
    rating: 5,
  },
];

const DEFAULT_CLIENT_LOGOS: ClientLogo[] = [
  { id: "c-1", name: "Larsen & Toubro", logo: "/images/clients/lt.png" },
  { id: "c-2", name: "Tata Projects", logo: "/images/clients/tata.png" },
  { id: "c-3", name: "DLF Cybercity", logo: "/images/clients/dlf.png" },
  { id: "c-4", name: "Godrej Properties", logo: "/images/clients/godrej.png" },
  { id: "c-5", name: "Max Healthcare", logo: "/images/clients/max.png" },
  { id: "c-6", name: "Shapoorji Pallonji", logo: "/images/clients/shapoorji.png" },
];

const DEFAULT_SEO: SEOSettings = {
  metaTitle: "DORPRIME | Certified Fire Rated Steel Doors & Architectural Openings",
  metaDescription: "India's leading manufacturer of 60, 120, and 240-minute fire-rated steel doors, acoustic soundproof assemblies, cleanroom doors, and fire hose cabinets.",
  ogImage: "/images/dorprime-logo-v2.png",
  keywords: "fire doors, steel doors, fire rated doors India, acoustic doors, shaft doors, UPVC doors, clean room doors",
  googleAnalyticsId: "",
  googleTagManagerId: "",
  canonicalUrl: "https://dorprime.com",
};

const DEFAULT_WIDGETS: WidgetSettings = {
  whatsappButtonEnabled: true,
  whatsappNumber: "+91 9661228176",
  whatsappGreetingText: "Connect with DORPRIME Engineering Team on WhatsApp for instant quote & drawings",
  whatsappPrefilledMessage: "Hello DORPRIME! I would like to inquire about certified fire doors and custom specifications.",
  announcementTickerEnabled: true,
  announcementTickerText: "Zero-Tolerance Engineered Steel Openings & Fire Doors — Fabricated to Strict National Standards.",
  announcementLink: "/contact",
  emergencyPhoneBannerEnabled: true,
  emergencyPhoneNumber: "+91 1204015151, +91 9661228176",
};

let inMemoryContent: SiteContent | null = null;
const REDIS_KEY = "dorprime_site_content_v1";

function getRedis(): Redis | null {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  try {
    return new Redis({ url, token });
  } catch (err) {
    console.error("Failed to initialize Redis client:", err);
    return null;
  }
}

export function getStorageStatus() {
  const hasKv = Boolean(process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL);
  const hasBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
  const isVercel = Boolean(process.env.VERCEL);
  return {
    kvConfigured: hasKv,
    blobConfigured: hasBlob,
    isVercel,
    storageType: hasKv ? "kv" : isVercel ? "in-memory" : "local-file",
  };
}

function mergeWithDefaults(parsed: Partial<SiteContent>): SiteContent {
  return {
    companyInfo: parsed.companyInfo || {
      name: "DORPRIME",
      legalName: "Bihari Ji Ispat Udyog Private Limited",
      tagline: "Strong Doors. Safe Spaces.",
      phone: "+91 1204015151, +91 9661228176",
      whatsapp: "+91 9661228176",
      email: "contact@biharisteel.co.in",
      supportEmail: "sales@dorprime.com",
      headOffice: "D-201, Sector 63, Noida, UP",
      factoryAddress: "Ghaziabad, UP",
      workingHours: "Mon - Sat: 9:00 AM - 7:00 PM",
      gstNumber: "07AABCB1234F1Z5",
      udyamNumber: "UDYAM-UP-28-0019284",
      announcementText: "Zero-Tolerance Engineered Steel Openings & Fire Doors.",
    },
    hero: parsed.hero || {
      badge: "Certified High-Performance Openings",
      title: "Engineered Steel & Fire Doors",
      subtitle: "Trusted manufacturer across India.",
      ctaText: "Request Engineering Quote",
      ctaLink: "/contact",
      stats: [],
    },
    pageImages: parsed.pageImages || {},
    products: parsed.products || [],
    socialLinks: parsed.socialLinks || {},
    certificates: parsed.certificates || DEFAULT_CERTIFICATES,
    whyChooseUs: parsed.whyChooseUs || DEFAULT_WHY_CHOOSE_US,
    faqs: parsed.faqs || DEFAULT_FAQS,
    testimonials: parsed.testimonials || DEFAULT_TESTIMONIALS,
    clientLogos: parsed.clientLogos || DEFAULT_CLIENT_LOGOS,
    seo: parsed.seo || DEFAULT_SEO,
    widgets: parsed.widgets || DEFAULT_WIDGETS,
  };
}

export function getSiteContent(): SiteContent {
  if (inMemoryContent) {
    return inMemoryContent;
  }

  try {
    if (!fs.existsSync(CONTENT_FILE_PATH)) {
      throw new Error(`Content file not found at ${CONTENT_FILE_PATH}`);
    }
    const raw = fs.readFileSync(CONTENT_FILE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    const content = mergeWithDefaults(parsed);
    inMemoryContent = content;
    return content;
  } catch (error) {
    console.error("Error reading site-content.json:", error);
    const fallback = mergeWithDefaults({});
    inMemoryContent = fallback;
    return fallback;
  }
}

export async function getSiteContentAsync(): Promise<SiteContent> {
  const redis = getRedis();
  if (redis) {
    try {
      const stored = await redis.get<Partial<SiteContent>>(REDIS_KEY);
      if (stored && typeof stored === "object" && Object.keys(stored).length > 0) {
        const full = mergeWithDefaults(stored);
        inMemoryContent = full;
        return full;
      }
      // If redis is empty, seed it with the default disk content
      const initial = getSiteContent();
      await redis.set(REDIS_KEY, initial);
      inMemoryContent = initial;
      return initial;
    } catch (err) {
      console.error("Redis getSiteContentAsync error, falling back:", err);
    }
  }

  return getSiteContent();
}

export async function saveSiteContentAsync(content: Partial<SiteContent>): Promise<{ success: boolean; error?: string }> {
  try {
    const current = inMemoryContent || getSiteContent();
    const updated: SiteContent = {
      ...current,
      ...content,
      companyInfo: { ...current.companyInfo, ...(content.companyInfo || {}) },
      hero: { ...current.hero, ...(content.hero || {}) },
      pageImages: { ...current.pageImages, ...(content.pageImages || {}) },
      socialLinks: { ...current.socialLinks, ...(content.socialLinks || {}) },
      products: content.products || current.products,
      certificates: content.certificates || current.certificates,
      whyChooseUs: content.whyChooseUs || current.whyChooseUs,
      faqs: content.faqs || current.faqs,
      testimonials: content.testimonials || current.testimonials,
      clientLogos: content.clientLogos || current.clientLogos,
      seo: { ...(current.seo || DEFAULT_SEO), ...(content.seo || {}) },
      widgets: { ...(current.widgets || DEFAULT_WIDGETS), ...(content.widgets || {}) },
    };

    inMemoryContent = updated;

    const redis = getRedis();
    if (redis) {
      try {
        await redis.set(REDIS_KEY, updated);
      } catch (redisErr) {
        console.error("Failed to persist to Redis KV:", redisErr);
      }
    }

    // Try local filesystem write (works in local development; catch EROFS on read-only serverless)
    try {
      const dir = path.dirname(CONTENT_FILE_PATH);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(CONTENT_FILE_PATH, JSON.stringify(updated, null, 2), "utf-8");
    } catch (diskErr) {
      // Ignored if in read-only environment like Vercel Lambda
    }

    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to save content";
    console.error("Error in saveSiteContentAsync:", error);
    return { success: false, error: message };
  }
}

export function saveSiteContent(content: Partial<SiteContent>): { success: boolean; error?: string } {
  try {
    const current = inMemoryContent || getSiteContent();
    const updated: SiteContent = {
      ...current,
      ...content,
      companyInfo: { ...current.companyInfo, ...(content.companyInfo || {}) },
      hero: { ...current.hero, ...(content.hero || {}) },
      pageImages: { ...current.pageImages, ...(content.pageImages || {}) },
      socialLinks: { ...current.socialLinks, ...(content.socialLinks || {}) },
      products: content.products || current.products,
      certificates: content.certificates || current.certificates,
      whyChooseUs: content.whyChooseUs || current.whyChooseUs,
      faqs: content.faqs || current.faqs,
      testimonials: content.testimonials || current.testimonials,
      clientLogos: content.clientLogos || current.clientLogos,
      seo: { ...(current.seo || DEFAULT_SEO), ...(content.seo || {}) },
      widgets: { ...(current.widgets || DEFAULT_WIDGETS), ...(content.widgets || {}) },
    };

    inMemoryContent = updated;

    // Asynchronously update redis in background if possible
    const redis = getRedis();
    if (redis) {
      redis.set(REDIS_KEY, updated).catch((err) => console.error("Async Redis save error:", err));
    }

    const dir = path.dirname(CONTENT_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(CONTENT_FILE_PATH, JSON.stringify(updated, null, 2), "utf-8");
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to write file";
    console.error("Error saving site-content.json:", error);
    return { success: false, error: message };
  }
}

