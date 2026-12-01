"use client";

import { useEffect, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { MathUtils, Vector3, type MeshBasicMaterial } from "three";
import { hotspots, overview, type HotspotId } from "@/data/cowork";
import { colors } from "@/lib/brand";
import Desk from "./Desk";
import type { SceneState } from "./SceneShell";

// Below this width-to-height ratio the camera steps back so nothing is cut off.
const FIT_ASPECT = 1.45;

export type DeskView = {
  active: HotspotId | null;
  /** extra left/right angle from dragging, in radians */
  turn: number;
  /** HTML marker buttons that the scene keeps pinned to their 3D points */
  markersRef: RefObject<(HTMLButtonElement | null)[]>;
};

// Moves the camera smoothly between views and positions the markers.
function CameraRig({ active, turn, markersRef, animate }: DeskView & { animate: boolean }) {
  const invalidate = useThree((state) => state.invalidate);
  const current = useRef({
    azimuth: overview.azimuth,
    elevation: overview.elevation,
    distance: overview.distance,
    target: new Vector3(...overview.target),
  });
  const goalTarget = useRef(new Vector3());
  const point = useRef(new Vector3());

  // With reduced motion the scene only redraws when asked.
  useEffect(() => invalidate(), [active, turn, invalidate]);

  useFrame(({ camera, size }, delta) => {
    const view = hotspots.find((spot) => spot.id === active)?.view ?? overview;
    const fit = Math.max(1, FIT_ASPECT / (size.width / size.height));
    // 1 jumps straight there; smaller values ease towards the goal.
    const ease = animate ? 1 - Math.exp(-4 * Math.min(delta, 0.1)) : 1;
    const now = current.current;

    now.azimuth = MathUtils.lerp(now.azimuth, view.azimuth + turn, ease);
    now.elevation = MathUtils.lerp(now.elevation, view.elevation, ease);
    now.distance = MathUtils.lerp(now.distance, view.distance * fit, ease);
    now.target.lerp(goalTarget.current.set(...view.target), ease);

    const flat = Math.cos(now.elevation) * now.distance;
    camera.position.set(
      now.target.x + Math.sin(now.azimuth) * flat,
      now.target.y + Math.sin(now.elevation) * now.distance,
      now.target.z + Math.cos(now.azimuth) * flat,
    );
    camera.lookAt(now.target);
    camera.updateMatrixWorld();

    hotspots.forEach((spot, i) => {
      const marker = markersRef.current[i];
      if (!marker) return;
      const screen = point.current.set(...spot.marker).project(camera);
      const x = ((screen.x + 1) / 2) * size.width;
      const y = ((1 - screen.y) / 2) * size.height;
      const inside = Math.abs(screen.x) < 0.95 && Math.abs(screen.y) < 0.95;
      marker.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      marker.style.visibility = inside ? "visible" : "hidden";
    });
  });

  return null;
}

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

export default function DeskScene({ animate, visible, onReady, ...view }: SceneState & DeskView) {
  const frameloop = !animate ? "demand" : visible ? "always" : "never";

  return (
    <Canvas
      camera={{ fov: 34, position: [2.2, 3.8, 6], near: 0.1, far: 100 }}
      dpr={[1, 2]}
      shadows="percentage"
      frameloop={frameloop}
      gl={{ antialias: true, alpha: true }}
      onCreated={onReady}
    >
      <ambientLight intensity={1.1} color="#fff4e6" />
      <directionalLight
        position={[3, 6, 5]}
        intensity={1.7}
        color="#ffe3bd"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-normalBias={0.03}
      />
      <Desk />
      <Signal animate={animate} />
      <CameraRig {...view} animate={animate} />
      <ContactShadows position={[0, -0.5, 0]} scale={11} blur={2.6} opacity={0.4} far={2} frames={1} />
    </Canvas>
  );
}
