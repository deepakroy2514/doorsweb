export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: "Fire Safety & Codes" | "Cleanroom & Healthcare" | "Acoustic Engineering" | "Manufacturing & QA" | "Industrial Infrastructure";
  date: string;
  readTime: string;
  author: string;
  image?: string;
  featured?: boolean;
  content: {
    heading: string;
    body: string[];
    keyTakeaway?: string;
  }[];
  tags: string[];
}

export const initialBlogPosts: BlogPost[] = [
  {
    id: "blog-1",
    slug: "is-3614-2021-bs-476-fire-door-standards",
    title: "Understanding IS 3614:2021 and BS 476 Standards for Fire Doors in Commercial Buildings",
    excerpt: "A practical guide for architects and MEP contractors on testing criteria, positive pressure benchmarks, and mandatory life-safety requirements across India.",
    category: "Fire Safety & Codes",
    date: "Sep 12, 2026",
    readTime: "5 min read",
    author: "DORPRIME Technical Desk",
    image: "/images/metal-fire-door.jpg",
    featured: true,
    tags: ["IS 3614:2021", "BS 476", "Fire Doors", "Life Safety", "Commercial Architecture"],
    content: [
      {
        heading: "The Evolution of Fire Door Testing in India",
        body: [
          "With the enforcement of the National Building Code (NBC) of India and the updated IS 3614:2021 (Amended 2023), fire doors are no longer treated as simple passive partitions. They are engineered life-safety barrier assemblies subjected to severe temperature rises in accordance with standard fire exposure curves.",
          "Under both IS 3614 and British Standard BS 476 part 20 & 22, doors must maintain physical integrity—meaning no flames or hot gases can breach the leaf, frame, or perimeter clearances for periods of 60, 120, or up to 240 minutes.",
        ],
        keyTakeaway: "Fire doors must be tested as a complete assembled set—including frame, hinges, intumescent seals, and latches—rather than isolated components.",
      },
      {
        heading: "Integrity vs. Thermal Insulation",
        body: [
          "A crucial distinction in modern fire engineering is between 'Integrity' (the door's ability to resist burn-through and collapse) and 'Insulation' (the door's ability to limit thermal radiation on the unexposed side).",
          "In evacuation corridors, fire escape staircases, and healthcare lift lobbies, limiting temperature rise on the safe side of the door prevents combustible materials from auto-igniting and ensures safe egress routes for occupants.",
        ],
      },
      {
        heading: "Perimeter Intumescent Smoke & Heat Seals",
        body: [
          "Standard ambient clearances (3mm to 4mm) are necessary for smooth operational swinging of metal fire doors during daily use. However, during a fire event, these clearances become high-risk channels for toxic smoke travel.",
          "DORPRIME fire doors incorporate factory-embedded intumescent seals that activate and expand up to 20 times their volume when exposed to temperatures exceeding 150°C, locking out smoke and hot drafts completely.",
        ],
        keyTakeaway: "Certified seals must be factory-fitted in precision frame recesses rather than surface-glued at the jobsite.",
      },
      {
        heading: "Hardware Reinforcement & Coordination",
        body: [
          "Fire doors must automatically self-close and latch under all circumstances. Structural steel reinforcement plates (minimum 3mm to 4mm thick) are welded inside the door leaf and frame at all hinge locations, door closer mountings, and panic bar positions to prevent hardware screw pull-out during thermal stress.",
        ],
      },
    ],
  },
  {
    id: "blog-2",
    slug: "seamless-doors-gmp-iso-cleanrooms",
    title: "Why Seamless Hollow Metal Doors Are Essential for GMP & ISO Cleanrooms",
    excerpt: "Exploring flush surface construction, anti-microbial coatings, and airtight perimeter seals required to maintain sterile environments and differential pressure.",
    category: "Cleanroom & Healthcare",
    date: "Sep 08, 2026",
    readTime: "4 min read",
    author: "DORPRIME Technical Desk",
    image: "/images/clean-room-door.jpg",
    featured: false,
    tags: ["Cleanroom", "GMP", "ISO 14644", "Flush Doors", "Pharmaceutical"],
    content: [
      {
        heading: "Zero-Ledge Architecture for Microbial Control",
        body: [
          "In pharmaceutical manufacturing, biotechnology suites, and sterile hospital operating rooms, traditional doors with protruding frames and overlapping edges trap airborne particulates and harbor bacterial contamination.",
          "Cleanroom doors manufactured by Bihari Steel Solutions feature a true seamless flush leaf and interlocking coplanar frame profile. With no horizontal dust-collecting ledges, the entire door assembly can be frequently sanitized with aggressive chemical agents without coating breakdown.",
        ],
        keyTakeaway: "Flush vision glass integration eliminates protruding beading, ensuring smooth wiping surfaces.",
      },
      {
        heading: "Airtight Pressure Integrity",
        body: [
          "Maintaining positive or negative differential air pressure cascades (typically 10 to 15 Pascals between adjoining zones) is vital to preventing cross-contamination. Heavy-duty mechanical drop seals integrated into the bottom of the door leaf automatically engage upon closure, preventing pressure loss.",
        ],
      },
    ],
  },
  {
    id: "blog-3",
    slug: "acoustic-steel-doors-stc-soundproofing",
    title: "Acoustic Steel Doors: Designing High STC Sound Enclosures for Plant Rooms & Auditoriums",
    excerpt: "How dual mechanical perimeter drop seals, high-density mineral infills, and heavy-gauge box frames achieve laboratory-verified decibel reduction.",
    category: "Acoustic Engineering",
    date: "Aug 29, 2026",
    readTime: "6 min read",
    author: "DORPRIME Technical Desk",
    image: "/images/acoustic-door.jpg",
    featured: false,
    tags: ["Acoustic Doors", "STC Rating", "Soundproofing", "Plant Rooms", "Auditoriums"],
    content: [
      {
        heading: "The Mechanics of Airborne Sound Transmission",
        body: [
          "Sound waves travel through the path of least resistance. In standard commercial doors, 90% of acoustic leakage occurs through microscopic perimeter perimeter air gaps around the jambs, head, and threshold.",
          "High Sound Transmission Class (STC) doors require a comprehensive acoustic envelope: high-density multi-layer internal dampening cores, structural mass, and compression acoustic gaskets that create an airtight perimeter seal.",
        ],
        keyTakeaway: "A 1% air gap around a door perimeter can reduce its acoustic performance by up to 50%.",
      },
      {
        heading: "Dual Automatic Drop Seals",
        body: [
          "To achieve maximum acoustic isolation without obstructing pedestrian wheeled traffic, acoustic doors incorporate automatic mechanical bottom seals that drop down securely against the finished floor only when the door latches shut.",
        ],
      },
    ],
  },
  {
    id: "blog-4",
    slug: "cnc-fiber-laser-press-brake-manufacturing",
    title: "The Role of High-Precision CNC Fiber Lasers in Zero-Tolerance Door Leaf Alignment",
    excerpt: "How automated cutting inside Bihari Steel Solutions' plant ensures exact hinge pocket alignment, rigid box frames, and seamless site installation.",
    category: "Manufacturing & QA",
    date: "Aug 20, 2026",
    readTime: "4 min read",
    author: "DORPRIME Technical Desk",
    featured: false,
    tags: ["CNC Laser", "Press Brake", "Manufacturing", "Zero Tolerance", "Steel Fabrication"],
    content: [
      {
        heading: "Eliminating Manual Tolerancing Errors",
        body: [
          "Traditional manual shearing and punch pressing often introduce slight dimensional variances (±2mm to 3mm). On a large construction site with hundreds of door openings, these variances lead to frame racking, uneven latching, and accelerated hinge wear.",
          "At our manufacturing facility in Madhubani, Bihar, high-speed computerized fiber laser cutting operates with a precision of ±0.1mm. Lock cutouts, hinge mortises, and vision panel apertures are processed in a single coordinated program.",
        ],
        keyTakeaway: "Zero-tolerance cutting ensures effortless hinge alignment and perfectly square box frames on site.",
      },
    ],
  },
  {
    id: "blog-5",
    slug: "selecting-panic-exit-hardware-fire-closers",
    title: "Selecting Certified Panic Exit Devices and Fire-Rated Closers for High-Occupancy Buildings",
    excerpt: "Critical guidelines on structural reinforcement plates, panic bars, and automated magnetic release integration for emergency exit stairwells.",
    category: "Manufacturing & QA",
    date: "Aug 15, 2026",
    readTime: "5 min read",
    author: "DORPRIME Technical Desk",
    featured: false,
    tags: ["Panic Hardware", "Exit Devices", "Fire Closers", "Life Safety"],
    content: [
      {
        heading: "Safe Egress in Emergency Conditions",
        body: [
          "In cinema auditoriums, commercial office corridors, and shopping malls, emergency exit doors must open immediately when pushed from the inside, even in total darkness or panic crowd conditions.",
          "UL-listed panic exit hardware functions with simple horizontal pressure across the push bar, instantly retracting the latch bolt without requiring key or knob turning.",
        ],
      },
    ],
  },
  {
    id: "blog-6",
    slug: "galvanised-cable-trays-corrosion-resistance",
    title: "Galvanised Cable Trays: Corrosion Resistance & Load Capacities for Industrial Plants",
    excerpt: "Evaluating perforated and ladder-type hot-dip galvanised cable containment systems in harsh manufacturing environments.",
    category: "Industrial Infrastructure",
    date: "Aug 02, 2026",
    readTime: "4 min read",
    author: "DORPRIME Technical Desk",
    image: "/images/cable-tray.jpg",
    featured: false,
    tags: ["Cable Trays", "Galvanised Steel", "Industrial", "Power Distribution"],
    content: [
      {
        heading: "Heavy-Gauge Containment Engineering",
        body: [
          "Heavy manufacturing complexes and processing plants require high-load cable support systems that withstand environmental corrosion and industrial vibration. Hot-dip galvanised steel cable trays manufactured by Bihari Steel Solutions provide thick zinc barrier protection that self-heals minor scratches through sacrificial cathodic protection.",
        ],
        keyTakeaway: "Ladder-type trays optimize heat dissipation for heavy power feeders, while perforated trays provide continuous data cable support.",
      },
    ],
  },
];

// Helper functions for easy querying (and future admin/CMS replacement)
export function getAllBlogPosts(): BlogPost[] {
  return initialBlogPosts;
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return initialBlogPosts.find((p) => p.slug === slug);
}

export function getRelatedBlogPosts(currentSlug: string, count: number = 3): BlogPost[] {
  return initialBlogPosts.filter((p) => p.slug !== currentSlug).slice(0, count);
}
