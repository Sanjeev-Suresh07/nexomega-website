import type { SpaceIconName } from "@/components/brand/artwork";

// Co-work page content. Facts come from the company presentation and the
// co-work zone signage. Prices and internet speed are not known yet.

export type Vec3 = [number, number, number];

/** Where the 3D camera sits: it circles `target` at this angle and distance. */
export type CameraView = {
  target: Vec3;
  /** left/right angle in radians; positive looks from the right */
  azimuth: number;
  /** height angle in radians; larger looks down more */
  elevation: number;
  distance: number;
};

export type HotspotId = "desk" | "internet" | "power";

export type Hotspot = {
  id: HotspotId;
  title: string;
  text: string;
  /** point in the 3D scene where the numbered marker sits */
  marker: Vec3;
  view: CameraView;
};

export const overview: CameraView = {
  target: [0, 1.15, -0.65],
  azimuth: 0.32,
  elevation: 0.36,
  distance: 9.1,
};

export const hotspots: Hotspot[] = [
  {
    id: "desk",
    title: "Desk",
    text: "A dedicated co-work desk built directly into the living space, a few steps from where you rest.",
    marker: [0.35, 1.3, -0.6],
    view: { target: [0, 1.2, -0.95], azimuth: 0.05, elevation: 0.6, distance: 4.6 },
  },
  {
    id: "internet",
    title: "High-speed internet",
    text: "High-speed connectivity for calls and focused work. Please use headphones during calls.",
    marker: [-1.55, 3.0, -1.6],
    view: { target: [-1.5, 2.4, -1.65], azimuth: 0.35, elevation: 0.1, distance: 3.4 },
  },
  {
    id: "power",
    title: "Light and power",
    text: "A desk light and power within reach. Switch off desk lights and chargers after use.",
    marker: [1.95, 1.72, -1.72],
    view: { target: [1.45, 1.5, -1.6], azimuth: -0.28, elevation: 0.2, distance: 3.6 },
  },
];

export const reasons: { title: string; summary: string; icon: SpaceIconName }[] = [
  {
    title: "Dedicated desks",
    summary: "A place set aside for work, separate from resting and relaxing.",
    icon: "cowork",
  },
  {
    title: "High-speed internet",
    summary: "Connectivity for calls, meetings and focused work.",
    icon: "lounge",
  },
  {
    title: "Built into the living space",
    summary: "Your desk is close to your room, so there is no commute.",
    icon: "bedroom",
  },
];

export const etiquette = [
  "Use headphones during calls",
  "Respect your roommates' work schedules",
  "Switch off desk lights and chargers after use",
];
