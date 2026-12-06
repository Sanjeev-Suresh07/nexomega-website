import { memo } from "react";
import { colors } from "@/lib/brand";
import { Block, Cylinder, Plant } from "./parts";

// Sample co-living unit seen from above: an illustration, not a real layout.
// x runs left to right, z runs back (negative) to front (positive).
const material = {
  wood: "#c49765",
  timber: "#a9713f",
  tile: "#cfd9d4",
  bathTile: "#b9d2cc",
  wall: "#efe6d6",
  black: "#252a28",
  metal: "#2c302f",
  white: "#fbfaf6",
  linen: "#f5efe4",
  blanket: "#cbb08a",
  leather: "#a45f34",
  sofa: "#3a4743",
  silver: "#c9ced1",
};

const highlight = "#a9d35f"; // floor of the selected room

type Area = [x1: number, x2: number, z1: number, z2: number];

const roomFloors: { id: string; color: string; areas: Area[] }[] = [
  { id: "sleep", color: material.wood, areas: [[-4, -0.8, -3, 0.2]] },
  { id: "bathroom", color: material.bathTile, areas: [[-4, -1.8, 0.2, 3]] },
  { id: "desk", color: "#b98a58", areas: [[-0.8, 1.45, -3, -0.9]] },
  { id: "kitchen", color: material.tile, areas: [[1.45, 4, -3, -0.35]] },
  {
    id: "lounge",
    color: "#cfa472",
    areas: [
      [-0.8, 1.45, -0.9, -0.35],
      [-1.8, -0.8, 0.2, 3],
      [-0.8, 4, -0.35, 3],
    ],
  },
];

function Floors({ active }: { active: string | null }) {
  return (
    <group>
      <Block size={[8.35, 0.18, 6.35]} position={[0, -0.24, 0]} color={colors.leaf} />
      {roomFloors.map((room) =>
        room.areas.map(([x1, x2, z1, z2]) => (
          <mesh key={`${room.id}${x1}${z1}`} position={[(x1 + x2) / 2, -0.08, (z1 + z2) / 2]} receiveShadow>
            <boxGeometry args={[x2 - x1, 0.16, z2 - z1]} />
            <meshStandardMaterial color={active === room.id ? highlight : room.color} roughness={0.8} />
          </mesh>
        )),
      )}
    </group>
  );
}

// A low wall between two floor points, along x or along z.
function Wall({ from, to, height = 0.7 }: { from: [number, number]; to: [number, number]; height?: number }) {
  const width = Math.abs(to[0] - from[0]) + 0.12;
  const depth = Math.abs(to[1] - from[1]) + 0.12;
  return (
    <Block
      size={[width, height, depth]}
      position={[(from[0] + to[0]) / 2, height / 2, (from[1] + to[1]) / 2]}
      color={material.wall}
      radius={0.025}
    />
  );
}

function Walls() {
  return (
    <group>
      {/* outside walls, with the front door left open */}
      <Wall from={[-4, -3]} to={[4, -3]} />
      <Wall from={[-4, -3]} to={[-4, 3]} />
      <Wall from={[4, -3]} to={[4, 3]} />
      <Wall from={[-4, 3]} to={[2.35, 3]} height={0.42} />
      <Wall from={[3.45, 3]} to={[4, 3]} height={0.42} />
      {/* inside walls */}
      <Wall from={[-4, 0.2]} to={[-1.8, 0.2]} />
      <Wall from={[-0.8, -3]} to={[-0.8, -0.9]} />
      <Wall from={[-1.8, 0.2]} to={[-1.8, 0.75]} />
      <Wall from={[-1.8, 1.75]} to={[-1.8, 3]} />
    </group>
  );
}

function Bed({ z }: { z: number }) {
  return (
    <group position={[-2.95, 0, z]}>
      <Block size={[0.14, 0.62, 1.02]} position={[-0.92, 0.31, 0]} color={material.timber} />
      <Block size={[1.75, 0.18, 0.96]} position={[0, 0.1, 0]} color={material.black} />
      <Block size={[1.68, 0.18, 0.9]} position={[0, 0.28, 0]} color={material.linen} radius={0.08} />
      <Block size={[0.95, 0.2, 0.93]} position={[0.37, 0.29, 0]} color={material.blanket} radius={0.08} />
      <Block size={[0.34, 0.14, 0.6]} position={[-0.58, 0.42, 0]} color={material.white} radius={0.06} />
      <Block size={[0.12, 0.26, 0.28]} position={[-0.4, 0.5, 0.12]} rotation={[0, 0, 0.4]} color={colors.leaf} radius={0.05} />
    </group>
  );
}

function SleepArea() {
  return (
    <group>
      <Bed z={-2.35} />
      <Bed z={-0.55} />
      {/* bedside table and reading light between the beds */}
      <Block size={[0.42, 0.4, 0.42]} position={[-3.68, 0.2, -1.45]} color={material.timber} />
      <Cylinder size={[0.09, 0.15, 0.16]} position={[-3.68, 0.6, -1.45]} color="#fff0d2" glow="#ffcf87" />
      {/* lockers */}
      {[-1.85, -1.4, -0.95].map((z) => (
        <group key={z}>
          <Block size={[0.42, 0.92, 0.42]} position={[-1.12, 0.46, z - 0.65]} color={material.timber} />
          <Block size={[0.03, 0.14, 0.05]} position={[-1.35, 0.55, z - 0.65]} color={colors.lime} radius={0.01} />
        </group>
      ))}
    </group>
  );
}

function Bathroom() {
  return (
    <group>
      {/* bathtub */}
      <Block size={[0.9, 0.44, 1.75]} position={[-3.42, 0.22, 1.98]} color={material.white} radius={0.16} />
      <Block size={[0.64, 0.04, 1.46]} position={[-3.42, 0.445, 1.98]} color="#8fc6cf" radius={0.015} roughness={0.2} />
      <Cylinder size={[0.03, 0.03, 0.3]} position={[-3.42, 0.55, 1.2]} color={material.silver} />
      {/* toilet */}
      <Block size={[0.46, 0.55, 0.2]} position={[-2.25, 0.28, 2.82]} color={material.white} radius={0.06} />
      <Cylinder size={[0.23, 0.17, 0.34]} position={[-2.25, 0.17, 2.5]} color={material.white} />
      {/* basin, mirror and towel */}
      <Block size={[0.85, 0.5, 0.42]} position={[-2.9, 0.25, 0.48]} color={material.timber} />
      <Cylinder size={[0.17, 0.13, 0.1]} position={[-2.9, 0.55, 0.48]} color={material.white} />
      <Block size={[0.55, 0.42, 0.03]} position={[-2.9, 0.84, 0.29]} color="#bfe3ea" radius={0.012} roughness={0.15} />
      <Block size={[0.07, 0.34, 0.45]} position={[-1.9, 0.45, 2.3]} color={colors.leaf} radius={0.03} />
      <Block size={[0.75, 0.03, 0.48]} position={[-2.5, 0.015, 1.5]} color={colors.leaf} radius={0.012} />
    </group>
  );
}

function Kitchen() {
  return (
    <group>
      {/* fridge */}
      <Block size={[0.66, 1.3, 0.62]} position={[1.85, 0.65, -2.6]} color={material.silver} radius={0.05} roughness={0.35} />
      <Block size={[0.04, 0.45, 0.04]} position={[2.08, 0.85, -2.27]} color={material.metal} radius={0.015} />
      {/* L-shaped counter */}
      <Block size={[1.7, 0.62, 0.58]} position={[3.06, 0.31, -2.62]} color={material.timber} />
      <Block size={[1.74, 0.07, 0.62]} position={[3.06, 0.655, -2.62]} color={material.black} />
      <Block size={[0.58, 0.62, 1.55]} position={[3.62, 0.31, -1.55]} color={material.timber} />
      <Block size={[0.62, 0.07, 1.58]} position={[3.62, 0.655, -1.55]} color={material.black} />
      {/* hob, sink and coffee machine */}
      {[
        [2.66, -2.74],
        [2.96, -2.74],
        [2.66, -2.48],
        [2.96, -2.48],
      ].map(([x, z]) => (
        <Cylinder key={`${x}${z}`} size={[0.09, 0.09, 0.02]} position={[x, 0.7, z]} color="#6b7270" />
      ))}
      <Block size={[0.4, 0.03, 0.5]} position={[3.62, 0.7, -1.2]} color={material.silver} radius={0.012} roughness={0.25} />
      <Block size={[0.3, 0.36, 0.28]} position={[3.6, 0.87, -2.0]} color={material.metal} radius={0.05} />
      <Block size={[0.02, 0.05, 0.12]} position={[3.44, 0.94, -2.0]} color={colors.lime} radius={0.008} />
      {/* breakfast bar and stools */}
      <Block size={[1.3, 0.07, 0.45]} position={[2.35, 0.62, -0.85]} color={material.timber} />
      {[1.82, 2.88].map((x) => (
        <Block key={x} size={[0.08, 0.6, 0.38]} position={[x, 0.3, -0.85]} color={material.black} radius={0.02} />
      ))}
      {[2.05, 2.65].map((x) => (
        <group key={x}>
          <Cylinder size={[0.035, 0.035, 0.42]} position={[x, 0.21, -0.38]} color={material.metal} />
          <Cylinder size={[0.17, 0.17, 0.07]} position={[x, 0.45, -0.38]} color={material.leather} />
        </group>
      ))}
    </group>
  );
}

function CoWorkCorner() {
  return (
    <group>
      <Block size={[1.85, 0.07, 0.6]} position={[0.33, 0.62, -2.62]} color={material.timber} />
      {[-0.5, 1.15].map((x) => (
        <Block key={x} size={[0.07, 0.6, 0.5]} position={[x, 0.3, -2.62]} color={material.black} radius={0.02} />
      ))}
      {[-0.05, 0.75].map((x) => (
        <group key={x}>
          <Block size={[0.4, 0.025, 0.28]} position={[x, 0.67, -2.55]} color={material.silver} radius={0.008} />
          <Block size={[0.4, 0.27, 0.025]} position={[x, 0.82, -2.72]} rotation={[-0.2, 0, 0]} color={material.metal} radius={0.008} />
          <mesh position={[x, 0.82, -2.7]} rotation={[-0.2, 0, 0]}>
            <planeGeometry args={[0.35, 0.22]} />
            <meshBasicMaterial color="#c9ee9b" toneMapped={false} />
          </mesh>
          <Cylinder size={[0.035, 0.035, 0.36]} position={[x, 0.18, -2.0]} color={material.metal} />
          <Block size={[0.42, 0.09, 0.42]} position={[x, 0.4, -2.0]} color={material.leather} radius={0.04} />
          <Block size={[0.4, 0.36, 0.07]} position={[x, 0.62, -1.78]} color={material.leather} radius={0.03} />
        </group>
      ))}
    </group>
  );
}

function Lounge() {
  return (
    <group>
      <Block size={[2.7, 0.03, 2.35]} position={[1.55, 0.015, 1.25]} color="#2f7d55" radius={0.012} />
      {/* sofa facing the television */}
      <Block size={[0.85, 0.22, 2.3]} position={[0.05, 0.13, 1.25]} color={material.black} />
      <Block size={[0.8, 0.2, 2.24]} position={[0.07, 0.33, 1.25]} color={material.sofa} radius={0.09} />
      <Block size={[0.24, 0.55, 2.3]} position={[-0.33, 0.52, 1.25]} color={material.sofa} radius={0.09} />
      <Block size={[0.16, 0.34, 0.42]} position={[-0.13, 0.57, 0.55]} rotation={[0, 0, 0.2]} color={colors.leaf} radius={0.07} />
      <Block size={[0.16, 0.34, 0.42]} position={[-0.13, 0.57, 1.95]} rotation={[0, 0, 0.2]} color={material.linen} radius={0.07} />
      {/* coffee table */}
      <Block size={[0.6, 0.18, 1.0]} position={[1.4, 0.13, 1.25]} color={material.black} />
      <Block size={[0.7, 0.08, 1.12]} position={[1.4, 0.27, 1.25]} color={material.timber} />
      <Cylinder size={[0.08, 0.06, 0.13]} position={[1.35, 0.38, 0.95]} color={colors.mint} />
      {/* television wall */}
      <Block size={[0.42, 0.34, 1.7]} position={[3.68, 0.17, 1.25]} color={material.timber} />
      <Block size={[0.07, 0.72, 1.35]} position={[3.78, 0.82, 1.25]} color={material.metal} radius={0.02} />
      <mesh position={[3.74, 0.82, 1.25]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[1.25, 0.62]} />
        <meshBasicMaterial color="#17604a" toneMapped={false} />
      </mesh>
    </group>
  );
}

const Furniture = memo(function Furniture() {
  return (
    <group>
      <Walls />
      <SleepArea />
      <Bathroom />
      <Kitchen />
      <CoWorkCorner />
      <Lounge />
      <Plant position={[-1.35, 0, 2.55]} scale={0.75} />
      <Plant position={[3.55, 0, 2.5]} scale={0.7} />
      <Plant position={[1.15, 0, -1.25]} scale={0.55} />
    </group>
  );
});

export default function FloorPlan({ active }: { active: string | null }) {
  return (
    <group>
      <Floors active={active} />
      <Furniture />
    </group>
  );
}
