"use client";

import dynamic from "next/dynamic";
import SceneExplorer from "@/components/explorer/SceneExplorer";
import { hotspots } from "@/data/cowork";

const DeskScene = dynamic(() => import("@/components/3d/DeskScene"), { ssr: false });

export default function DeskExplorer() {
  return (
    <SceneExplorer
      Scene={DeskScene}
      hotspots={hotspots}
      label="3D view of a Nexomega co-work desk"
      resetLabel="Whole desk"
      intro={{
        title: "Take a closer look",
        text: "Pick a numbered point to zoom in. Drag the picture sideways, or use the arrows, to look around.",
      }}
      note="3D illustration. The actual setup may differ."
      turnLimit={0.75}
    />
  );
}
