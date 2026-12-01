import { spaces } from "./spaces";

// Page layout plan, reviewed at /wireframes before the real pages are built.
// Facts come from the company's files. Anything unknown is listed in `needed`.

export type BlockKind =
  | "hero" // page opening
  | "scene" // interactive 3D moment
  | "cards" // grid of equal items
  | "split" // image beside a list
  | "badges" // short trust points
  | "steps" // numbered sequence
  | "form" // fields and a submit button
  | "media" // single wide image or map
  | "text" // long reading text
  | "cta"; // closing call to action

export type Block = {
  kind: BlockKind;
  title: string;
  note: string;
  items?: string[];
  /** Coral button: the one main action of this section. */
  action?: string;
  /** Outline button. */
  secondary?: string;
  /** Shows a 3D background in a hero. */
  threeD?: boolean;
};

export type Wireframe = {
  slug: string;
  name: string;
  path: string;
  goal: string;
  blocks: Block[];
  needed: string[];
};

export const wireframes: Wireframe[] = [
  {
    slug: "home",
    name: "Home",
    path: "/",
    goal: "Explain Nexomega in a few seconds and send visitors to the right page.",
    blocks: [
      { kind: "hero", title: "Live. Work. Belong.", note: "Signature 3D scene behind the headline.", action: "Book a co-work desk", secondary: "Explore co-living", threeD: true },
      { kind: "cards", title: "What we offer", note: "Three doors into the site.", items: ["Co-living", "Co-working", "Vacation-home management"] },
      { kind: "cards", title: "Inside our spaces", note: "The five named spaces, with their icons.", items: spaces.map((space) => space.name) },
      { kind: "badges", title: "Compliance", note: "Builds trust early.", items: ["DTCM-registered", "VAT registered", "Corporate Tax registered"] },
      { kind: "split", title: "For landlords", note: "Premium 1BHK properties wanted.", items: ["Fast closures", "Long-term corporate leases", "Prompt payouts"], secondary: "List your property" },
      { kind: "cta", title: "Come and see it", note: "Last chance to act before the footer.", action: "Enquire now" },
    ],
    needed: [
      "Approval of the headline “Live. Work. Belong.” (our draft, not in the company files)",
      "Launch status: should buttons say “Book” or “Register interest” before launch?",
      "Real property photos, or permission to use the concept images",
    ],
  },
  {
    slug: "co-live",
    name: "Co-live",
    path: "/co-live",
    goal: "Show what living here is like and collect stay enquiries.",
    blocks: [
      { kind: "hero", title: "Co-live", note: "Photo of a living space with a short promise.", action: "Enquire about a stay" },
      { kind: "scene", title: "Interactive unit floor plan", note: "Rotate the unit and tap a room to read about it.", items: ["Sleep", "Kitchen", "Bathroom", "Lounge", "Desk"] },
      { kind: "split", title: "Living and sleep spaces", note: "Contemporary furnishings.", items: ["Reading light and USB charger", "Assigned locker", "Hotel-grade linens"] },
      { kind: "cards", title: "Amenities", note: "What is included.", items: ["Equipped kitchen", "Coffee and tea", "Smart TV lounge"] },
      { kind: "steps", title: "Your stay", note: "From arrival to check-out. Access codes are never shown on the site.", items: ["Arrive with your smart-lock code", "Quiet hours 10 PM to 7 AM", "Check out by 11:00 AM", "Send a WhatsApp message"] },
      { kind: "cta", title: "Ready to move in?", note: "Repeat the main action.", action: "Enquire about a stay" },
    ],
    needed: [
      "Prices, locations and minimum stay",
      "Room types: private, shared or both",
      "A floor plan drawing with measurements for the 3D model",
    ],
  },
  {
    slug: "co-work",
    name: "Co-work",
    path: "/co-work",
    goal: "Get desk requests.",
    blocks: [
      { kind: "hero", title: "Co-work", note: "Short promise and the main action.", action: "Book a co-work desk" },
      { kind: "scene", title: "3D desk area", note: "Look around the desk and tap the highlights.", items: ["Desk", "High-speed internet", "Light and power"] },
      { kind: "cards", title: "Why work here", note: "Three reasons.", items: ["Dedicated desks", "High-speed internet", "Built into the living space"] },
      { kind: "steps", title: "Work etiquette", note: "From the co-work zone signage.", items: ["Use headphones for calls", "Respect others’ schedules", "Switch off lights and chargers"] },
      { kind: "form", title: "Request a desk", note: "Front end only until the backend is connected.", items: ["Name", "Email", "Phone", "Start date"], action: "Send request" },
    ],
    needed: [
      "Desk prices and booking periods",
      "Are desks open to non-residents?",
      "Internet speed we can state",
    ],
  },
  {
    slug: "spaces",
    name: "Spaces",
    path: "/spaces",
    goal: "A visual tour of each shared area.",
    blocks: [
      { kind: "hero", title: "Our spaces", note: "Short introduction." },
      { kind: "cards", title: "Choose a space", note: "Cards jump to the detail below.", items: spaces.map((space) => space.name) },
      { kind: "split", title: "Space detail (repeats five times)", note: "Photo and what to expect, alternating left and right.", items: ["What is there", "How to use it", "House tips"] },
      { kind: "cta", title: "Like what you see?", note: "Send visitors to enquire.", action: "Enquire now" },
    ],
    needed: ["Photos of each space", "Amenity list confirmed for each space"],
  },
  {
    slug: "landlords",
    name: "Landlords",
    path: "/landlords",
    goal: "Collect property leads from owners and agents.",
    blocks: [
      { kind: "hero", title: "Partner with us", note: "Premium 1BHK properties in high-demand Dubai hubs.", action: "List your property" },
      { kind: "cards", title: "Why Nexomega", note: "Owner and agent benefits.", items: ["Fast closures", "Long-term corporate leases", "Prompt payouts"] },
      { kind: "split", title: "What we build inside your property", note: "Turnkey fit-out.", items: ["Furnishings", "Work desks", "Kitchen, restrooms and linens"] },
      { kind: "badges", title: "Legal peace of mind", note: "Documentation handled.", items: ["DTCM-registered", "VAT registered", "Corporate Tax registered"] },
      { kind: "form", title: "Tell us about your property", note: "Front end only for now.", items: ["Name", "Phone", "Area", "Property type"], action: "Submit property" },
    ],
    needed: [
      "Target areas and lease terms",
      "Who receives landlord enquiries",
      "Confirmation of the DTCM, VAT and tax claims",
    ],
  },
  {
    slug: "about",
    name: "About",
    path: "/about",
    goal: "Show who is behind the brand.",
    blocks: [
      { kind: "hero", title: "About Nexomega", note: "Redefining urban living and working in Dubai." },
      { kind: "split", title: "Who we are", note: "A premium hospitality brand.", items: ["Co-living", "Co-working", "Vacation-home management"] },
      { kind: "badges", title: "Compliance", note: "Registrations.", items: ["DTCM-registered", "VAT registered", "Corporate Tax registered"] },
      { kind: "text", title: "Operator", note: "Tasakun Mujtamee Vacation Homes L.L.C S.O.C, Deira." },
      { kind: "cta", title: "Meet the team", note: "Links to the Team page.", secondary: "Our team" },
    ],
    needed: ["Company story, mission and any milestones", "Office or brand photos"],
  },
  {
    slug: "team",
    name: "Team",
    path: "/team",
    goal: "Put names and roles to the company.",
    blocks: [
      { kind: "hero", title: "Our team", note: "Short introduction." },
      { kind: "cards", title: "People", note: "Photo, name, role and contact.", items: ["Kavitha Krishna, Principal", "Moushitha, Portfolio Manager", "Ebinesar Prabhu Antony, Admin Manager"] },
      { kind: "cta", title: "Talk to us", note: "Send visitors to Contact.", action: "Contact us" },
    ],
    needed: ["Team photos and short bios", "Consent to publish each person’s phone and email"],
  },
  {
    slug: "contact",
    name: "Contact",
    path: "/contact",
    goal: "Make it easy to reach the company.",
    blocks: [
      { kind: "hero", title: "Contact", note: "One line on response time." },
      { kind: "badges", title: "Reach us directly", note: "Tap to call, message or email.", items: ["Phone", "WhatsApp", "Email"] },
      { kind: "form", title: "Send an enquiry", note: "Front end only for now.", items: ["Name", "Email", "Phone", "I am interested in", "Message"], action: "Send enquiry" },
      { kind: "media", title: "Map", note: "Hor Al Anz, Deira, Dubai." },
    ],
    needed: ["WhatsApp number and office hours", "Exact map location"],
  },
  {
    slug: "legal",
    name: "Legal",
    path: "/legal",
    goal: "Publish the required legal information.",
    blocks: [
      { kind: "hero", title: "Legal", note: "Simple heading." },
      { kind: "text", title: "Privacy policy", note: "How enquiry data is handled." },
      { kind: "text", title: "Terms of use", note: "Rules for the website and enquiries." },
      { kind: "text", title: "Registrations", note: "Company, VAT and Corporate Tax numbers." },
    ],
    needed: [
      "Privacy policy and terms approved by the company or its lawyer",
      "Permission to publish registration numbers",
    ],
  },
];
