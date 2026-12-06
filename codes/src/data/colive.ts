import type { Detail } from "@/components/sections/DetailsList";
import type { IconName } from "@/components/brand/SpaceIcon";
import type { CameraView, Hotspot } from "@/lib/scene";

// Co-live page content. Facts come from the company presentation and signage.
// The 3D floor plan is a sample layout until the company shares a real one.

export const overview: CameraView = {
  target: [0, 0, 0.15],
  azimuth: 0.3,
  elevation: 0.92,
  distance: 12.4,
};

export const rooms: Hotspot[] = [
  {
    id: "sleep",
    title: "Sleep",
    heading: "The Recharge Sanctuary",
    text: "A reading light, USB charger and assigned locker. Please keep devices on silent so everyone can rest.",
    marker: [-2.5, 1.15, -1.45],
    view: { target: [-2.35, 0.2, -1.4], azimuth: 0.22, elevation: 0.95, distance: 6.4 },
  },
  {
    id: "kitchen",
    title: "Kitchen",
    heading: "The Refuel Station",
    text: "A fully equipped kitchen with premium appliances and utensils, plus complimentary coffee capsules and tea.",
    marker: [2.55, 1.45, -1.7],
    view: { target: [2.55, 0.35, -1.65], azimuth: -0.3, elevation: 0.9, distance: 6 },
  },
  {
    id: "bathroom",
    title: "Bathroom",
    heading: "Clean & Fresh",
    text: "Modern, stocked restrooms and hotel-grade linens.",
    marker: [-2.9, 1.15, 1.55],
    view: { target: [-2.9, 0.2, 1.6], azimuth: 0.4, elevation: 1.0, distance: 6 },
  },
  {
    id: "lounge",
    title: "Lounge",
    heading: "The Social Commons",
    text: "Stream on the Smart TV, connect and relax. Quiet hours are 10 PM to 7 AM.",
    marker: [1.45, 1.05, 1.25],
    view: { target: [1.5, 0.2, 1.25], azimuth: -0.35, elevation: 0.88, distance: 7.2 },
  },
  {
    id: "desk",
    title: "Desk",
    heading: "High-speed Co-work Zone",
    text: "Dedicated, high-speed co-work desks built directly into the living space.",
    marker: [0.3, 1.45, -2.5],
    view: { target: [0.3, 0.45, -2.1], azimuth: 0.05, elevation: 0.85, distance: 5.2 },
  },
];

export const livingPoints = [
  "Contemporary bedroom and living furnishings",
  "Personal reading light and USB charger",
  "Assigned locker for your belongings",
  "Hotel-grade linens",
];

export const amenities: { title: string; summary: string; icon: IconName }[] = [
  {
    title: "Equipped kitchen",
    summary: "Premium appliances and utensils, ready to use.",
    icon: "kitchen",
  },
  {
    title: "Coffee and tea",
    summary: "Complimentary coffee capsules and tea.",
    icon: "coffee",
  },
  {
    title: "Smart TV lounge",
    summary: "Stream your favourite shows or cast to the screen.",
    icon: "lounge",
  },
];

export const staySteps = [
  "Arrive and enter with your smart-lock code",
  "Keep quiet hours from 10 PM to 7 AM",
  "Check out by 11:00 AM",
  "Send us a WhatsApp message once you leave",
];

// Fill in `value` when the company confirms each item.
export const stayDetails: Detail[] = [
  { label: "Monthly price" },
  { label: "Locations" },
  { label: "Room types" },
  { label: "Minimum stay" },
];
