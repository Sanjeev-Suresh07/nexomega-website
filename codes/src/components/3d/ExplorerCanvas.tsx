"use client";

import { useEffect, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { MathUtils, Vector3 } from "three";
import type { CameraView, Hotspot } from "@/lib/scene";
import type { SceneState } from "./SceneShell";

// Canvas shared by the scenes a visitor can explore: lights, a camera that
// moves between views, and HTML markers pinned to points in the scene.

// Below this width-to-height ratio the camera steps back so nothing is cut off.
const FIT_ASPECT = 1.45;

export type ExplorerState = {
  /** id of the selected hotspot, or null for the overview */
  active: string | null;
  /** extra left/right angle from dragging, in radians */
  turn: number;
  /** HTML marker buttons that the scene keeps pinned to their 3D points */
  markersRef: RefObject<(HTMLButtonElement | null)[]>;
};

type RigProps = ExplorerState & {
  overview: CameraView;
  hotspots: Hotspot[];
  animate: boolean;
};

// Moves the camera smoothly between views and positions the markers.
function CameraRig({ active, turn, markersRef, overview, hotspots, animate }: RigProps) {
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

type ExplorerCanvasProps = SceneState &
  Omit<RigProps, "animate"> & {
    /** height of the soft shadow under the model */
    shadowHeight: number;
    children: React.ReactNode;
  };

export default function ExplorerCanvas({
  animate,
  visible,
  onReady,
  shadowHeight,
  children,
  ...rig
}: ExplorerCanvasProps) {
  const frameloop = !animate ? "demand" : visible ? "always" : "never";

  return (
    <Canvas
      camera={{ fov: 34, position: [3, 8, 9], near: 0.1, far: 100 }}
      dpr={[1, 2]}
      shadows="percentage"
      frameloop={frameloop}
      gl={{ antialias: true, alpha: true }}
      onCreated={onReady}
    >
      <ambientLight intensity={1.1} color="#fff4e6" />
      <directionalLight
        position={[3, 7, 5]}
        intensity={1.7}
        color="#ffe3bd"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-normalBias={0.03}
      />
      {children}
      <CameraRig {...rig} animate={animate} />
      <ContactShadows position={[0, shadowHeight, 0]} scale={13} blur={2.6} opacity={0.4} far={2} frames={1} />
    </Canvas>
  );
}
