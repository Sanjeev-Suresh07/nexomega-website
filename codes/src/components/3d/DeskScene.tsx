"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { MeshBasicMaterial } from "three";
import { hotspots, overview } from "@/data/cowork";
import { colors } from "@/lib/brand";
import Desk from "./Desk";
import ExplorerCanvas, { type ExplorerState } from "./ExplorerCanvas";
import type { SceneState } from "./SceneShell";

// Signal arcs above the router; they pulse when motion is allowed.
function Signal({ animate }: { animate: boolean }) {
  const materials = useRef<(MeshBasicMaterial | null)[]>([]);

  useFrame(({ clock }) => {
    if (!animate) return;
    materials.current.forEach((arc, i) => {
      if (arc) arc.opacity = 0.25 + 0.75 * Math.max(0, Math.sin(clock.getElapsedTime() * 3 - i * 0.9));
    });
  });

  return (
    <group position={[-1.55, 2.4, -1.6]}>
      {[0.2, 0.32, 0.44].map((radius, i) => (
        <mesh key={radius} rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[radius, 0.018, 10, 32, Math.PI / 2]} />
          <meshBasicMaterial
            ref={(arc) => {
              materials.current[i] = arc;
            }}
            color={colors.lime}
            transparent
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function DeskScene(props: SceneState & ExplorerState) {
  return (
    <ExplorerCanvas {...props} overview={overview} hotspots={hotspots} shadowHeight={-0.5}>
      <Desk />
      <Signal animate={props.animate} />
    </ExplorerCanvas>
  );
}
