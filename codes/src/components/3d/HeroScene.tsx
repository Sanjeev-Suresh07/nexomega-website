"use client";

import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";

// Placeholder 3D scene to confirm WebGL works.
// Replace with the real hero scene in the 3D prototype phase.
export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh>
          <icosahedronGeometry args={[1.4, 1]} />
          <MeshDistortMaterial
            color="#8dc63f"
            roughness={0.3}
            distort={0.25}
            speed={1.5}
          />
        </mesh>
      </Float>
    </Canvas>
  );
}
