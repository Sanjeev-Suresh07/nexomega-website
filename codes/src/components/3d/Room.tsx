import { colors } from "@/lib/brand";
import { Block, Cylinder, Plant } from "./parts";

// A miniature co-live / co-work room, built from simple shapes so nothing has
// to be downloaded. Materials follow the company's interior concept images:
// light wood, black pallet frames, cream linen and green velvet.
const material = {
  floor: "#c49765",
  plank: "#b08352",
  wall: "#efe6d6",
  wood: "#a9713f",
  pallet: "#252a28",
  linen: "#f5efe4",
  blanket: "#cbb08a",
  leather: "#a45f34",
  metal: "#2c302f",
  sofa: "#3a4743",
};

function Shell() {
  return (
    <group>
      <Block size={[6.3, 0.14, 5.3]} position={[0, -0.39, 0]} color={colors.leaf} />
      <Block size={[6.2, 0.32, 5.2]} position={[0, -0.16, 0]} color={material.floor} />
      {Array.from({ length: 11 }, (_, i) => (
        <mesh key={i} position={[-2.75 + i * 0.55, 0.002, 0]} receiveShadow>
          <boxGeometry args={[0.014, 0.002, 5.1]} />
          <meshStandardMaterial color={material.plank} />
        </mesh>
      ))}
      {/* back wall and left wall */}
      <Block size={[6.2, 2.9, 0.16]} position={[0, 1.45, -2.56]} color={material.wall} />
      <Block size={[0.16, 2.9, 5.2]} position={[-3.06, 1.45, 0]} color={colors.teal} />
    </group>
  );
}

// Window with a simple Dubai skyline at sunset.
function SkylineWindow() {
  const towers: [x: number, width: number, height: number][] = [
    [-0.72, 0.2, 0.55],
    [-0.46, 0.17, 0.82],
    [-0.2, 0.24, 0.42],
    [0.38, 0.19, 0.7],
    [0.66, 0.26, 0.5],
  ];

  return (
    <group position={[0.75, 1.9, -2.46]}>
      <Block size={[2.06, 1.46, 0.05]} position={[0, 0, 0]} color={material.metal} radius={0.02} />
      <mesh position={[0, 0, 0.03]}>
        <planeGeometry args={[1.92, 1.32]} />
        <meshBasicMaterial color="#f8cfa0" toneMapped={false} />
      </mesh>
      {towers.map(([x, width, height]) => (
        <mesh key={x} position={[x, -0.66 + height / 2, 0.04]}>
          <planeGeometry args={[width, height]} />
          <meshBasicMaterial color="#8fa3a4" toneMapped={false} />
        </mesh>
      ))}
      {/* tall tapered tower */}
      <mesh position={[0.08, -0.12, 0.045]}>
        <cylinderGeometry args={[0.008, 0.11, 1.08, 3, 1]} />
        <meshBasicMaterial color="#6f878b" toneMapped={false} />
      </mesh>
      <Block size={[0.035, 1.34, 0.03]} position={[0.5, 0, 0.08]} color={material.metal} radius={0.01} />
    </group>
  );
}

function Bed() {
  return (
    <group position={[-1.98, 0, -0.92]}>
      {/* slatted headboard */}
      {[-0.56, -0.28, 0, 0.28, 0.56].map((x, i) => (
        <Block
          key={x}
          size={[0.22, 0.95, 0.09]}
          position={[x, 0.75, -1.46]}
          color={i % 2 ? material.wood : material.pallet}
        />
      ))}
      <Block size={[1.62, 0.26, 2.62]} position={[0, 0.14, 0]} color={material.pallet} />
      <Block size={[1.5, 0.28, 2.5]} position={[0, 0.41, 0]} color={material.linen} radius={0.12} />
      <Block size={[1.54, 0.3, 1.45]} position={[0, 0.43, 0.54]} color={material.blanket} radius={0.12} />
      <Block size={[0.95, 0.2, 0.44]} position={[0, 0.62, -0.86]} color="#fffaf1" radius={0.09} />
      <Block
        size={[0.48, 0.48, 0.16]}
        position={[0.22, 0.76, -0.66]}
        rotation={[-0.35, -0.12, 0.08]}
        color={colors.leaf}
        radius={0.07}
      />
    </group>
  );
}

function Workspace() {
  return (
    <group>
      {/* desk */}
      <Block size={[1.95, 0.09, 0.78]} position={[1.35, 0.94, -2.06]} color={material.wood} />
      {[
        [0.45, -2.38],
        [2.25, -2.38],
        [0.45, -1.74],
        [2.25, -1.74],
      ].map(([x, z]) => (
        <Block key={`${x}${z}`} size={[0.07, 0.9, 0.07]} position={[x, 0.45, z]} color={material.metal} radius={0.02} />
      ))}

      {/* laptop */}
      <Block size={[0.58, 0.03, 0.4]} position={[1.2, 1.0, -1.98]} color="#c9ced1" radius={0.01} />
      <group position={[1.2, 1.2, -2.19]} rotation={[-0.18, 0, 0]}>
        <Block size={[0.58, 0.38, 0.025]} position={[0, 0, 0]} color={material.metal} radius={0.01} />
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[0.52, 0.32]} />
          <meshBasicMaterial color="#c9ee9b" toneMapped={false} />
        </mesh>
      </group>

      {/* lamp and mug */}
      <Cylinder size={[0.11, 0.13, 0.04]} position={[2.08, 1.0, -2.2]} color={material.metal} />
      <Cylinder size={[0.018, 0.018, 0.46]} position={[2.08, 1.24, -2.2]} color={material.metal} />
      <Cylinder size={[0.09, 0.2, 0.2]} position={[2.08, 1.52, -2.2]} color="#fff0d2" glow="#ffcf87" />
      <pointLight position={[2.05, 1.35, -1.95]} color="#ffc27a" intensity={1.4} distance={2.6} />
      <Cylinder size={[0.07, 0.065, 0.15]} position={[0.65, 1.06, -1.9]} color={colors.lime} />

      {/* chair */}
      <group position={[1.22, 0, -1.22]} rotation={[0, -0.25, 0]}>
        <Cylinder size={[0.28, 0.3, 0.05]} position={[0, 0.04, 0]} color={material.metal} />
        <Cylinder size={[0.045, 0.045, 0.46]} position={[0, 0.3, 0]} color={material.metal} />
        <Block size={[0.64, 0.13, 0.62]} position={[0, 0.57, 0]} color={material.leather} radius={0.06} />
        <Block size={[0.62, 0.66, 0.12]} position={[0, 1.0, 0.3]} rotation={[0.08, 0, 0]} color={material.leather} radius={0.06} />
      </group>
    </group>
  );
}

function Shelves() {
  const books: [z: number, height: number, color: string][] = [
    [0.35, 0.34, colors.mint],
    [0.46, 0.28, material.blanket],
    [0.57, 0.36, colors.lime],
    [0.68, 0.3, material.leather],
  ];

  return (
    <group>
      <Block size={[0.34, 0.07, 1.5]} position={[-2.81, 1.62, 0.8]} color={material.wood} />
      <Block size={[0.34, 0.07, 1.1]} position={[-2.81, 2.28, 1.25]} color={material.wood} />
      {books.map(([z, height, color]) => (
        <Block key={z} size={[0.24, height, 0.08]} position={[-2.81, 1.66 + height / 2, z]} color={color} radius={0.01} />
      ))}
      <Plant position={[-2.8, 1.66, 1.2]} scale={0.38} />
      <Plant position={[-2.8, 2.32, 1.45]} scale={0.32} />
    </group>
  );
}

function Lounge() {
  return (
    <group>
      <Block size={[2.3, 0.035, 1.9]} position={[0.75, 0.02, 0.85]} color="#2f7d55" radius={0.015} />
      {/* pallet coffee table */}
      <Block size={[1.0, 0.22, 0.62]} position={[0.65, 0.17, 0.85]} color={material.pallet} />
      <Block size={[1.12, 0.1, 0.74]} position={[0.65, 0.34, 0.85]} color={material.wood} />
      <Cylinder size={[0.1, 0.07, 0.16]} position={[0.45, 0.47, 0.75]} color={colors.mint} />
      <Block size={[0.34, 0.05, 0.26]} position={[0.92, 0.42, 0.95]} rotation={[0, 0.35, 0]} color={colors.lime} radius={0.015} />
      {/* sofa */}
      <Block size={[0.86, 0.24, 1.86]} position={[2.42, 0.14, 0.9]} color={material.pallet} />
      <Block size={[0.82, 0.24, 1.8]} position={[2.42, 0.38, 0.9]} color={material.sofa} radius={0.1} />
      <Block size={[0.24, 0.62, 1.86]} position={[2.8, 0.66, 0.9]} color={material.sofa} radius={0.1} />
      <Block size={[0.18, 0.44, 0.48]} position={[2.58, 0.7, 0.4]} rotation={[0, 0, -0.2]} color={colors.leaf} radius={0.08} />
      <Block size={[0.18, 0.42, 0.46]} position={[2.58, 0.69, 1.45]} rotation={[0, 0, -0.2]} color={material.linen} radius={0.08} />
    </group>
  );
}

export default function Room() {
  return (
    <group>
      <Shell />
      <SkylineWindow />
      <Bed />
      <Workspace />
      <Shelves />
      <Lounge />
      <Plant position={[-2.5, 0, 1.95]} scale={1.15} />
      <Plant position={[2.68, 0, -2.1]} scale={0.95} />
    </group>
  );
}
