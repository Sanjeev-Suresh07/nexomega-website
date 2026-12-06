"use client";

import dynamic from "next/dynamic";
import SceneExplorer from "@/components/explorer/SceneExplorer";
import { rooms } from "@/data/colive";

const FloorPlanScene = dynamic(() => import("@/components/3d/FloorPlanScene"), { ssr: false });

export default function FloorPlanExplorer() {
  return (
    <SceneExplorer
      Scene={FloorPlanScene}
      hotspots={rooms}
      label="3D floor plan of a sample Nexomega co-living unit"
      resetLabel="Whole unit"
      intro={{
        title: "Walk through the unit",
        text: "Pick a room to zoom in. Drag the picture sideways, or use the arrows, to turn the whole unit.",
      }}
      note="Sample layout for illustration. Actual units, room sharing and furniture differ."
      turnLimit={Math.PI}
    />
  );
}
