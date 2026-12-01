"use client";

import dynamic from "next/dynamic";
import SceneShell from "./SceneShell";

// The 3D code is downloaded only in the browser, after the page text shows.
const RoomScene = dynamic(() => import("./RoomScene"), { ssr: false });

export default function HeroVisual({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="A miniature Nexomega room with a bed, a work desk, a lounge and a view of Dubai"
      className={className}
    >
      <SceneShell className="size-full">
        {(scene) => <RoomScene {...scene} />}
      </SceneShell>
    </div>
  );
}
