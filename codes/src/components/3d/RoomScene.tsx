"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { MathUtils, type Group } from "three";
import Room from "./Room";

// Space the room needs on screen, in scene units. Used to fit any screen size.
const FIT_WIDTH = 9.2;
const FIT_HEIGHT = 7.4;

type SceneProps = {
  /** false when the visitor asked their device to reduce motion */
  animate: boolean;
};

// Fits the room to the canvas, then lets it sway and follow the pointer.
function Stage({ animate }: SceneProps) {
  const group = useRef<Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  // Track the pointer over the whole window, so the text area counts too.
  useEffect(() => {
    if (!animate) return;
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [animate]);

  useFrame(({ camera, size, clock }, delta) => {
    const zoom = Math.min(size.width / FIT_WIDTH, size.height / FIT_HEIGHT);
    if (Math.abs(camera.zoom - zoom) > 0.01) {
      camera.zoom = zoom;
      camera.updateProjectionMatrix();
    }
    camera.lookAt(0, 1.15, 0);

    const room = group.current;
    if (!room || !animate) return;
    const time = clock.getElapsedTime();
    const turn = Math.sin(time * 0.35) * 0.07 + pointer.current.x * 0.16;
    room.rotation.y = MathUtils.damp(room.rotation.y, turn, 3, delta);
    room.rotation.x = MathUtils.damp(room.rotation.x, pointer.current.y * 0.03, 3, delta);
    room.position.y = Math.sin(time * 0.8) * 0.07;
  });

  return (
    <group ref={group}>
      <Room />
    </group>
  );
}

type RoomSceneProps = SceneProps & {
  /** false while the scene is scrolled out of view */
  visible: boolean;
  onReady: () => void;
};

export default function RoomScene({ animate, visible, onReady }: RoomSceneProps) {
  // Stop drawing when off-screen; draw only on demand with reduced motion.
  const frameloop = !animate ? "demand" : visible ? "always" : "never";

  return (
    <Canvas
      orthographic
      camera={{ position: [8, 6.6, 8], zoom: 60, near: 0.1, far: 100 }}
      dpr={[1, 2]}
      shadows="percentage"
      frameloop={frameloop}
      gl={{ antialias: true, alpha: true }}
      onCreated={onReady}
    >
      <ambientLight intensity={1.15} color="#fff4e6" />
      <directionalLight
        position={[4, 7.5, 5.5]}
        intensity={1.8}
        color="#ffe3bd"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-normalBias={0.03}
      />
      <Stage animate={animate} />
      <ContactShadows position={[0, -0.75, 0]} scale={12} blur={2.6} opacity={0.45} far={2} frames={1} />
    </Canvas>
  );
}
