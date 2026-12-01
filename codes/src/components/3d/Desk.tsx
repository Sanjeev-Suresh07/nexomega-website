import { memo, useMemo } from "react";
import { CatmullRomCurve3, Vector3 } from "three";
import { colors } from "@/lib/brand";
import { Block, Cylinder, Plant } from "./parts";

// A close-up co-work desk, built from simple shapes (nothing to download).
const material = {
  floor: "#c49765",
  wall: "#efe6d6",
  wood: "#a9713f",
  black: "#252a28",
  linen: "#f5efe4",
  leather: "#a45f34",
  metal: "#2c302f",
  silver: "#c9ced1",
};

// A flat coloured rectangle, used to draw things on the screens.
function Pixel({
  size,
  position,
  color,
}: {
  size: [number, number];
  position: [number, number, number];
  color: string;
}) {
  return (
    <mesh position={position}>
      <planeGeometry args={size} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

function RoomShell() {
  return (
    <group>
      <Block size={[5.5, 0.12, 3.9]} position={[0, -0.26, 0]} color={colors.leaf} />
      <Block size={[5.4, 0.2, 3.8]} position={[0, -0.1, 0]} color={material.floor} />
      <Block size={[5.4, 3.4, 0.16]} position={[0, 1.7, -1.9]} color={material.wall} />
      {/* slatted green panel behind the monitor */}
      {Array.from({ length: 9 }, (_, i) => (
        <Block
          key={i}
          size={[0.14, 1.9, 0.06]}
          position={[-0.76 + i * 0.19, 1.95, -1.8]}
          color={colors.forest}
          radius={0.02}
        />
      ))}
      <Block size={[3.2, 0.025, 1.8]} position={[0, 0.015, 0.35]} color="#2f7d55" radius={0.012} />
    </group>
  );
}

function Table() {
  return (
    <group>
      <Block size={[3.3, 0.1, 1.3]} position={[0, 1.0, -1.1]} color={material.wood} />
      {[
        [-1.55, -1.66],
        [1.55, -1.66],
        [-1.55, -0.54],
        [1.55, -0.54],
      ].map(([x, z]) => (
        <Block key={`${x}${z}`} size={[0.08, 0.95, 0.08]} position={[x, 0.475, z]} color={material.metal} radius={0.02} />
      ))}
      {/* drawers */}
      <Block size={[0.72, 0.74, 1.0]} position={[-1.08, 0.55, -1.14]} color={material.black} />
      {[0.78, 0.55, 0.32].map((y) => (
        <Block key={y} size={[0.28, 0.035, 0.03]} position={[-1.08, y, -0.625]} color={material.wood} radius={0.01} />
      ))}
    </group>
  );
}

function Monitor() {
  return (
    <group>
      <Block size={[0.48, 0.03, 0.3]} position={[0, 1.065, -1.45]} color={material.metal} radius={0.01} />
      <Block size={[0.09, 0.34, 0.06]} position={[0, 1.23, -1.5]} color={material.metal} radius={0.02} />
      <Block size={[1.42, 0.82, 0.06]} position={[0, 1.72, -1.47]} color={material.metal} radius={0.025} />
      <group position={[0, 1.72, -1.436]}>
        <Pixel size={[1.34, 0.74]} position={[0, 0, 0]} color="#0d3a29" />
        <Pixel size={[1.34, 0.08]} position={[0, 0.33, 0.001]} color="#14543b" />
        <Pixel size={[0.05, 0.035]} position={[-0.6, 0.33, 0.002]} color={colors.coral} />
        <Pixel size={[0.22, 0.025]} position={[-0.42, 0.33, 0.002]} color={colors.mint} />
        {[0.18, 0.09, 0, -0.09].map((y, i) => (
          <Pixel key={y} size={[0.5 - i * 0.07, 0.035]} position={[-0.36 - i * 0.035, y, 0.002]} color="#9fc9b4" />
        ))}
        {[0.16, 0.28, 0.21, 0.39, 0.32].map((height, i) => (
          <Pixel key={i} size={[0.075, height]} position={[0.12 + i * 0.11, -0.24 + height / 2, 0.002]} color={colors.lime} />
        ))}
      </group>
    </group>
  );
}

function Laptop() {
  return (
    <group position={[-1.08, 1.05, -1.08]} rotation={[0, 0.4, 0]}>
      <Block size={[0.62, 0.03, 0.43]} position={[0, 0.017, 0]} color={material.silver} radius={0.01} />
      <group position={[0, 0.22, -0.25]} rotation={[-0.2, 0, 0]}>
        <Block size={[0.62, 0.41, 0.025]} position={[0, 0, 0]} color={material.silver} radius={0.01} />
        <Pixel size={[0.56, 0.35]} position={[0, 0, 0.015]} color="#c9ee9b" />
      </group>
    </group>
  );
}

function Accessories() {
  return (
    <group>
      <Block size={[1.5, 0.012, 0.52]} position={[0.1, 1.057, -0.86]} color={colors.leaf} radius={0.005} />
      {/* keyboard and mouse */}
      <Block size={[0.82, 0.045, 0.29]} position={[-0.03, 1.083, -0.86]} color={material.black} radius={0.012} />
      {[-0.93, -0.86, -0.79].map((z) => (
        <Block key={z} size={[0.74, 0.012, 0.045]} position={[-0.03, 1.108, z]} color="#5d6764" radius={0.004} />
      ))}
      <mesh position={[0.6, 1.09, -0.85]} scale={[0.085, 0.045, 0.13]} castShadow>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color={material.linen} roughness={0.4} />
      </mesh>
      {/* mug and notebook */}
      <Cylinder size={[0.08, 0.072, 0.18]} position={[0.98, 1.14, -0.72]} color={colors.lime} />
      <Block size={[0.3, 0.04, 0.4]} position={[-0.6, 1.075, -0.7]} rotation={[0, -0.22, 0]} color={material.linen} radius={0.012} />
      {/* headphones */}
      <group position={[1.12, 1.05, -1.08]} rotation={[0, -0.45, 0]}>
        <mesh position={[0, 0.14, 0]} castShadow>
          <torusGeometry args={[0.17, 0.024, 12, 32, Math.PI]} />
          <meshStandardMaterial color={material.black} roughness={0.5} />
        </mesh>
        {[-0.17, 0.17].map((x) => (
          <mesh key={x} position={[x, 0.1, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.09, 0.09, 0.09, 32]} />
            <meshStandardMaterial color={material.black} roughness={0.5} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function LightAndPower() {
  const cable = useMemo(
    () =>
      new CatmullRomCurve3([
        new Vector3(1.42, 1.07, -1.6),
        new Vector3(1.7, 1.07, -1.74),
        new Vector3(1.88, 1.14, -1.77),
        new Vector3(1.95, 1.3, -1.78),
      ]),
    [],
  );

  return (
    <group>
      {/* lamp */}
      <Cylinder size={[0.16, 0.18, 0.05]} position={[1.38, 1.075, -1.45]} color={material.metal} />
      <mesh position={[1.45, 1.38, -1.45]} rotation={[0, 0, -0.245]} castShadow>
        <cylinderGeometry args={[0.022, 0.022, 0.58, 16]} />
        <meshStandardMaterial color={material.metal} />
      </mesh>
      <mesh position={[1.31, 1.78, -1.45]} rotation={[0, 0, 1.052]} castShadow>
        <cylinderGeometry args={[0.022, 0.022, 0.48, 16]} />
        <meshStandardMaterial color={material.metal} />
      </mesh>
      <mesh position={[1.05, 1.86, -1.45]} rotation={[0, 0, -0.5]} castShadow>
        <cylinderGeometry args={[0.065, 0.17, 0.19, 32]} />
        <meshStandardMaterial color="#fff0d2" emissive="#ffcf87" emissiveIntensity={0.8} />
      </mesh>
      <pointLight position={[0.95, 1.65, -1.25]} color="#ffc27a" intensity={1.6} distance={2.6} />

      {/* wall socket with USB ports */}
      <Block size={[0.54, 0.28, 0.05]} position={[2.05, 1.36, -1.8]} color="#ffffff" radius={0.02} />
      {[1.9, 2.07].map((x) => (
        <Block key={x} size={[0.1, 0.12, 0.02]} position={[x, 1.36, -1.77]} color={material.black} radius={0.008} />
      ))}
      {[1.41, 1.31].map((y) => (
        <Block key={y} size={[0.06, 0.03, 0.02]} position={[2.22, y, -1.77]} color={colors.lime} radius={0.006} />
      ))}
      <mesh castShadow>
        <tubeGeometry args={[cable, 32, 0.013, 8]} />
        <meshStandardMaterial color={material.black} />
      </mesh>
    </group>
  );
}

function RouterShelf() {
  return (
    <group>
      <Block size={[0.95, 0.07, 0.36]} position={[-1.55, 2.15, -1.66]} color={material.wood} />
      <Block size={[0.54, 0.13, 0.26]} position={[-1.55, 2.25, -1.66]} color="#ffffff" radius={0.05} />
      {[-1.77, -1.33].map((x) => (
        <Cylinder key={x} size={[0.016, 0.016, 0.36]} position={[x, 2.48, -1.72]} color={material.black} />
      ))}
      {[-1.67, -1.55, -1.43].map((x) => (
        <mesh key={x} position={[x, 2.25, -1.525]}>
          <sphereGeometry args={[0.018, 12, 12]} />
          <meshBasicMaterial color={colors.lime} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Chair() {
  return (
    <group position={[-0.95, 0, 0.45]} rotation={[0, 0.55, 0]}>
      <Cylinder size={[0.32, 0.34, 0.05]} position={[0, 0.04, 0]} color={material.metal} />
      <Cylinder size={[0.05, 0.05, 0.5]} position={[0, 0.32, 0]} color={material.metal} />
      <Block size={[0.72, 0.14, 0.68]} position={[0, 0.62, 0]} color={material.leather} radius={0.065} />
      <Block size={[0.68, 0.72, 0.13]} position={[0, 1.06, 0.33]} rotation={[0.08, 0, 0]} color={material.leather} radius={0.06} />
    </group>
  );
}

function WallShelf() {
  return (
    <group>
      <Block size={[0.9, 0.07, 0.32]} position={[1.55, 2.55, -1.68]} color={material.wood} />
      {[colors.mint, colors.lime, material.leather, colors.leaf].map((color, i) => (
        <Block key={color} size={[0.08, 0.34 - (i % 2) * 0.06, 0.22]} position={[1.25 + i * 0.1, 2.76 - (i % 2) * 0.03, -1.68]} color={color} radius={0.01} />
      ))}
      <Plant position={[1.82, 2.58, -1.68]} scale={0.34} />
    </group>
  );
}

// memo: the model never changes, so it is not redrawn while the camera moves.
const Desk = memo(function Desk() {
  return (
    <group>
      <RoomShell />
      <Table />
      <Monitor />
      <Laptop />
      <Accessories />
      <LightAndPower />
      <RouterShelf />
      <WallShelf />
      <Chair />
      <Plant position={[-2.3, 0, -0.75]} scale={1.2} />
      <Plant position={[2.35, 0, -0.55]} scale={0.9} />
    </group>
  );
});

export default Desk;
