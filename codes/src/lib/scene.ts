// Shared types for the interactive 3D scenes.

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

export type Hotspot = {
  id: string;
  /** short label used on buttons */
  title: string;
  /** longer heading in the information panel (defaults to title) */
  heading?: string;
  text: string;
  /** point in the 3D scene where the numbered marker sits */
  marker: Vec3;
  view: CameraView;
};
