// Sample content. Replace with real data when the backend is connected.
export type Space = {
  slug: string;
  name: string;
  summary: string;
};

export const spaces: Space[] = [
  {
    slug: "refuel-station",
    name: "The Refuel Station",
    summary: "Coffee, tea and a fully equipped shared kitchen.",
  },
  {
    slug: "clean-and-fresh",
    name: "Clean & Fresh",
    summary: "Modern, stocked restrooms and hotel-grade linens.",
  },
  {
    slug: "recharge-sanctuary",
    name: "The Recharge Sanctuary",
    summary: "Private bedrooms designed for rest.",
  },
  {
    slug: "social-commons",
    name: "The Social Commons",
    summary: "A lounge for streaming, connecting and relaxing.",
  },
  {
    slug: "co-work-zone",
    name: "High-speed Co-work Zone",
    summary: "Dedicated, high-speed desks built into the living space.",
  },
];
