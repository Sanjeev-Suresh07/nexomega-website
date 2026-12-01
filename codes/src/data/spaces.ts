import type { SpaceIconName } from "@/components/brand/artwork";

// Sample content. Replace with real data when the backend is connected.
export type Space = {
  slug: string;
  name: string;
  summary: string;
  icon: SpaceIconName;
};

export const spaces: Space[] = [
  {
    slug: "refuel-station",
    name: "The Refuel Station",
    summary: "Coffee, tea and a fully equipped shared kitchen.",
    icon: "kitchen",
  },
  {
    slug: "clean-and-fresh",
    name: "Clean & Fresh",
    summary: "Modern, stocked restrooms and hotel-grade linens.",
    icon: "bath",
  },
  {
    slug: "recharge-sanctuary",
    name: "The Recharge Sanctuary",
    summary: "Restful sleep spaces with reading light, USB charger and locker.",
    icon: "bedroom",
  },
  {
    slug: "social-commons",
    name: "The Social Commons",
    summary: "A lounge for streaming, connecting and relaxing.",
    icon: "lounge",
  },
  {
    slug: "co-work-zone",
    name: "High-speed Co-work Zone",
    summary: "Dedicated, high-speed desks built into the living space.",
    icon: "cowork",
  },
];
