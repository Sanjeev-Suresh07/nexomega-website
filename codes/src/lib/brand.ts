// Single source of truth for brand values used in code.
// Keep in sync with the @theme block in src/app/globals.css.

export const brand = {
  name: "Nexomega",
  operator: "Tasakun Mujtamee Vacation Homes L.L.C S.O.C",
  copyrightYear: 2026, // fixed value; avoids build-time new Date() errors
  address: "Hor Al Anz, Deira, Dubai, UAE",
  phone: "+971-502037496",
  email: "info@tasakunmujtamee.com",
  colors: {
    forest: "#0b3b2a",
    deep: "#06261b",
    mint: "#eaf7ee",
    coral: "#ff6b4a",
    lime: "#8dc63f",
  },
} as const;

export const navLinks = [
  { label: "Co-live", href: "/co-live" },
  { label: "Co-work", href: "/co-work" },
  { label: "Spaces", href: "/spaces" },
  { label: "Landlords", href: "/landlords" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
