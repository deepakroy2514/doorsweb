/**
 * DORPRIME Industrial Brand Theme (Updated with Official Red Door Identity)
 * Bihari Steel Solutions Pvt. Ltd.
 * 
 * Clean, modern, high-precision industrial theme for multinational commercial,
 * fire safety, and architectural steel door solutions.
 */

export const brandTheme = {
  name: "DORPRIME Light Industrial (Official Identity)",
  company: {
    name: "Bihari Steel Solutions Pvt. Ltd.",
    brandName: "DORPRIME™",
    tagline: "STRONG DOORS. SAFE SPACES.",
    established: "ISO Certified High-Grade Steel Architecture",
    corePillars: [
      { id: "trust", title: "Strength You Can Trust", icon: "shield-check", color: "#001647" },
      { id: "quality", title: "Premium Quality", icon: "door", color: "#B00201" },
      { id: "safety", title: "Fire Safety Solutions", icon: "flame", color: "#B00201" },
      { id: "engineering", title: "Advanced Engineering", icon: "gear", color: "#001647" },
      { id: "performance", title: "Built For Performance", icon: "i-beam", color: "#001647" },
    ],
  },
  assets: {
    logoFull: "/images/dorprime-logo.png",
    logoLockup: "/images/dorprime-lockup.png",
    logoMark: "/images/dorprime-mark.png",
    logoWordmark: "/images/dorprime-wordmark.png",
  },
  colors: {
    // Primary Industrial Brand Colors extracted from the official logo
    brand: {
      // Structural Navy (Frame, "DOR", structural elements)
      navy: {
        50: "#F0F4FA",
        100: "#DEE7F4",
        200: "#BFD3EB",
        300: "#8FB7DC",
        400: "#5892C9",
        500: "#0D4DA0",
        600: "#012B70",
        700: "#011F54",
        800: "#001647", // Official Core Navy
        900: "#000F3A", // Deep Heavy Metal Navy
        950: "#000820",
        DEFAULT: "#001647",
      },
      // Fire-Rated Crimson Red (The official door color & fire safety rating)
      red: {
        50: "#FEF2F2",
        100: "#FDE2E2",
        200: "#FBC8C8",
        300: "#F7A0A0",
        400: "#F06767",
        500: "#DC2626",
        600: "#C41010",
        700: "#B00201", // Official Door Red
        800: "#8F0302",
        900: "#6B0101",
        950: "#3D0000",
        DEFAULT: "#B00201",
      },
      // Safety Prime Orange ("PRIME" text, "P" inner icon, safety indicators)
      orange: {
        50: "#FFF6EE",
        100: "#FFEAD6",
        200: "#FED3AD",
        300: "#FDB375",
        400: "#FD8638",
        500: "#FE5F01", // Official Safety Orange
        600: "#E34D00",
        700: "#B83A00",
        800: "#912E00",
        900: "#752600",
        950: "#421000",
        DEFAULT: "#FE5F01",
      },
      // Precision Architectural Steel & Slate
      steel: {
        50: "#F8FAFC",
        100: "#F1F5F9",
        200: "#E2E8F0",
        300: "#CBD5E1",
        400: "#94A3B8",
        500: "#64748B",
        600: "#475569",
        700: "#334155",
        800: "#1E293B",
        900: "#0F172A",
        DEFAULT: "#475569",
      },
    },
    // Pure clean white & crisp architectural surfaces
    surface: {
      base: "#FFFFFF",
      subtle: "#F8FAFC", // Clean light architectural steel tint
      elevated: "#FFFFFF",
      muted: "#F1F5F9",
      dark: "#000F3A",
    },
    border: {
      light: "#F1F5F9",
      subtle: "#E2E8F0",
      strong: "#CBD5E1",
      navy: "#001647",
      orange: "#FE5F01",
      red: "#B00201",
      divider: "rgba(0, 22, 71, 0.08)",
    },
    text: {
      primary: "#0F172A", // Deep Slate Charcoal (Optimal clarity on white)
      secondary: "#334155",
      muted: "#64748B",
      subtle: "#94A3B8",
      navy: "#001647",
      orange: "#E34D00",
      red: "#B00201",
      inverse: "#FFFFFF",
      inverseMuted: "#CBD5E1",
    },
    status: {
      fireSafety: {
        bg: "#FEF2F2",
        border: "#FECACA",
        text: "#B00201",
        accent: "#DC2626",
      },
      certified: {
        bg: "#F0FDF4",
        border: "#BBF7D0",
        text: "#15803D",
        accent: "#22C55E",
      },
      engineering: {
        bg: "#F0F4FA",
        border: "#BFD3EB",
        text: "#001647",
        accent: "#0D4DA0",
      },
      performance: {
        bg: "#FFF6EE",
        border: "#FED3AD",
        text: "#B83A00",
        accent: "#FE5F01",
      },
    },
  },
  gradients: {
    brandOrange: "linear-gradient(135deg, #FE5F01 0%, #FF8D3B 100%)",
    brandRed: "linear-gradient(135deg, #B00201 0%, #DC2626 100%)",
    brandNavy: "linear-gradient(135deg, #000F3A 0%, #012B70 100%)",
    brandHero: "linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 60%, #EDF3FA 100%)",
    brandDuo: "linear-gradient(90deg, #001647 0%, #B00201 50%, #FE5F01 100%)",
  },
  shadows: {
    card: "0 1px 3px 0 rgba(0, 22, 71, 0.05), 0 1px 2px -1px rgba(0, 22, 71, 0.05)",
    cardHover: "0 14px 30px -6px rgba(0, 22, 71, 0.12), 0 6px 14px -4px rgba(0, 22, 71, 0.06)",
    elevated: "0 20px 35px -10px rgba(0, 22, 71, 0.15), 0 1px 3px 0 rgba(0, 22, 71, 0.05)",
    orangeGlow: "0 10px 25px -5px rgba(254, 95, 1, 0.35)",
    redGlow: "0 10px 25px -5px rgba(176, 2, 1, 0.35)",
    navyGlow: "0 10px 25px -5px rgba(0, 22, 71, 0.35)",
  },
  typography: {
    fontFamily: {
      sans: "var(--font-geist-sans), system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      mono: "var(--font-geist-mono), monospace",
    },
    letterSpacing: {
      tight: "-0.02em",
      normal: "0",
      wide: "0.05em",
      industrial: "0.15em",
    },
  },
} as const;

export type BrandTheme = typeof brandTheme;
export default brandTheme;
