import { RoundedBox } from "@react-three/drei";

type Vec3 = [number, number, number];

type BlockProps = {
  size: Vec3;
  position: Vec3;
  color: string;
  rotation?: Vec3;
  /** Corner rounding. Keep below half of the smallest side. */
  radius?: number;
  roughness?: number;
};

// A rounded box that casts and receives shadows. Most furniture is built from it.
export function Block({
  size,
  position,
  color,
  rotation,
  radius = 0.03,
  roughness = 0.75,
}: BlockProps) {
  return (
    <RoundedBox
      args={size}
      radius={radius}
      smoothness={3}
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial color={color} roughness={roughness} />
    </RoundedBox>
  );
}

type CylinderProps = {
  /** [top radius, bottom radius, height] */
  size: Vec3;
  position: Vec3;
  color: string;
  glow?: string;
};

export function Cylinder({ size, position, color, glow }: CylinderProps) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <cylinderGeometry args={[...size, 32]} />
      <meshStandardMaterial
        color={color}
        roughness={0.6}
        emissive={glow ?? "#000000"}
        emissiveIntensity={glow ? 0.8 : 0}
      />
    </mesh>
  );
}

const leafAngles = [0, 51, 102, 154, 205, 257, 308];

// Potted plant: a pot with long leaves fanned around it.
export function Plant({ position, scale = 1 }: { position: Vec3; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <Cylinder size={[0.24, 0.17, 0.42]} position={[0, 0.21, 0]} color="#efe7da" />
      {leafAngles.map((degrees, i) => (
        <group key={degrees} rotation={[0, (degrees * Math.PI) / 180, 0]}>
          <mesh
            position={[0.17, 0.72 + (i % 3) * 0.08, 0]}
            rotation={[0, 0, -0.45 - (i % 2) * 0.2]}
            scale={[0.55, 2.7, 0.22]}
            castShadow
          >
            <sphereGeometry args={[0.13, 20, 16]} />
            <meshStandardMaterial color={i % 2 ? "#2f8a4a" : "#1f6b3a"} roughness={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
