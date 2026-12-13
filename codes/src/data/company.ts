import type { SpaceIconName } from "@/components/brand/artwork";

// Text taken from the company presentation. Confirm claims before launch.
export const services: {
  title: string;
  summary: string;
  href: string;
  linkLabel: string;
  icon: SpaceIconName;
}[] = [
  {
    title: "Co-living",
    summary: "Contemporary bedroom and living furnishings, curated for modern professionals.",
    href: "/co-live",
    linkLabel: "Explore co-living",
    icon: "bedroom",
  },
  {
    title: "Co-working",
    summary: "Dedicated, high-speed co-work desks built directly into the living space.",
    href: "/co-work",
    linkLabel: "Explore co-working",
    icon: "cowork",
  },
  {
    title: "Vacation-home management",
    summary: "A vacation-home operator that handles documentation and landlord payouts.",
    href: "/landlords",
    linkLabel: "For landlords",
    icon: "checkin",
  },
];

export const compliance = [
  "DTCM-registered",
  "VAT registered",
  "Corporate Tax registered",
];

export const landlordBenefits = [
  "Fast closures",
  "Long-term corporate leases",
  "Prompt landlord payouts",
];

export const ownerBenefits: { title: string; summary: string; icon: SpaceIconName }[] = [
  { title: "Fast closures", summary: "A reliable partner who moves quickly.", icon: "checkin" },
  { title: "Long-term corporate leases", summary: "Stable leases that help your property's yield.", icon: "cowork" },
  { title: "Prompt payouts", summary: "Legal work, documentation and landlord payouts handled.", icon: "lounge" },
];

export const ownerFitOut = [
  { title: "Living and sleep spaces", text: "High-end, contemporary bedroom and living room furnishings." },
  { title: "Integrated work desks", text: "Dedicated, high-speed co-work desks built into the living space." },
  { title: "Kitchen, restrooms and linens", text: "Equipped kitchen, stocked restrooms and hotel-grade linens." },
];

export const team = [
  { name: "Kavitha Krishna", role: "Principal" },
  { name: "Moushitha", role: "Portfolio Manager" },
  { name: "Ebinesar Prabhu Antony", role: "Admin Manager" },
];
