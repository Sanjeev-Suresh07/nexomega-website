"use client";

import { overview, rooms } from "@/data/colive";
import ExplorerCanvas, { type ExplorerState } from "./ExplorerCanvas";
import FloorPlan from "./FloorPlan";
import type { SceneState } from "./SceneShell";

export default function FloorPlanScene(props: SceneState & ExplorerState) {
  return (
    <ExplorerCanvas {...props} overview={overview} hotspots={rooms} shadowHeight={-0.45}>
      <FloorPlan active={props.active} />
    </ExplorerCanvas>
  );
}
