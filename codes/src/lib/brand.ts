// Single source of truth for brand values used in code.
// Keep colours in sync with the @theme block in src/app/globals.css.

export const colors = {
  deep: "#062d1b",
  forest: "#004f39",
  leaf: "#116b35",
  teal: "#017359",
  lime: "#8ec63f",
  mint: "#ebf6f0",
  coral: "#ff6b4a",
} as const;

export type ColorName = keyof typeof colors;

export const colorRoles: Record<ColorName, string> = {
  deep: "Page background, text on coral and mint",
  forest: "Primary brand green: panels, footer",
  leaf: "Supporting green for depth",
  teal: "Gradient highlight",
  lime: "Logo people, links on hover, small highlights",
  mint: "Text on dark, light surfaces",
  coral: "Calls to action (book, rent, enquire) and menu hover",
};

export const brand = {
  name: "Nexomega",
  tagline: "Co-live & Co-work",
  operator: "Tasakun Mujtamee Vacation Homes L.L.C S.O.C",
  copyrightYear: 2026, // fixed value; avoids build-time new Date() errors
  address: "Hor Al Anz, Deira, Dubai, UAE",
  phone: "+971-502037496",
  email: "info@tasakunmujtamee.com",
} as const;

export const navLinks = [
  { label: "Co-live", href: "/co-live" },
  { label: "Co-work", href: "/co-work" },
  { label: "Spaces", href: "/spaces" },
  { label: "Landlords", href: "/landlords" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
