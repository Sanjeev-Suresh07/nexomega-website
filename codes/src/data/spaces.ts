import type { SpaceIconName } from "@/components/brand/artwork";

// Named spaces and house tips, taken from the company's signage.
export type Space = {
  slug: string;
  name: string;
  summary: string;
  icon: SpaceIconName;
  inside: string[];
  tips: string[];
};

export const spaces: Space[] = [
  {
    slug: "refuel-station",
    name: "The Refuel Station",
    summary: "Coffee, tea and a fully equipped shared kitchen.",
    icon: "kitchen",
    inside: ["Fully equipped kitchen with premium appliances", "Complimentary coffee capsules and tea"],
    tips: ["Empty the capsule tray when full", "Wash dishes and keep the kitchen clean", "Left bin: general waste. Right bin: plastic and cans"],
  },
  {
    slug: "clean-and-fresh",
    name: "Clean & Fresh",
    summary: "Modern, stocked restrooms and hotel-grade linens.",
    icon: "bath",
    inside: ["Modern, stocked restrooms", "Hotel-grade linens"],
    tips: ["Flush toilet paper only", "Use dark towels for makeup and sunscreen", "Keep the exhaust fan on during and after showers"],
  },
  {
    slug: "recharge-sanctuary",
    name: "The Recharge Sanctuary",
    summary: "Restful sleep spaces with reading light, USB charger and locker.",
    icon: "bedroom",
    inside: ["Personal reading light and USB charger", "Assigned locker"],
    tips: ["Keep devices on silent", "Respect privacy and keep walkways clear"],
  },
  {
    slug: "social-commons",
    name: "The Social Commons",
    summary: "A lounge for streaming, connecting and relaxing.",
    icon: "lounge",
    inside: ["Smart TV for streaming and casting", "Shared lounge seating"],
    tips: ["Quiet hours are 10 PM to 7 AM", "Respect shared spaces and fellow residents"],
  },
  {
    slug: "co-work-zone",
    name: "High-speed Co-work Zone",
    summary: "Dedicated, high-speed desks built into the living space.",
    icon: "cowork",
    inside: ["Dedicated desks", "High-speed connectivity"],
    tips: ["Use headphones during calls", "Respect your roommates' work schedules", "Switch off desk lights and chargers after use"],
  },
];
