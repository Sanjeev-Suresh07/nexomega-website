"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { withBase } from "@/lib/paths";

// Shared loading and fallback rules for every 3D scene on the site:
// still image first, 3D only if the device supports it, paused when off-screen,
// and no automatic motion when the visitor has asked for reduced motion.

export type SceneState = {
  animate: boolean;
  visible: boolean;
  onReady: () => void;
};

let webglSupport: boolean | undefined;

function hasWebGL() {
  if (webglSupport === undefined) {
    const canvas = document.createElement("canvas");
    webglSupport = Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  }
  return webglSupport;
}

const noSubscription = () => () => {};

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

type SceneShellProps = {
  className?: string;
  /** Renders the 3D canvas once the browser is ready for it. */
  children: (state: SceneState) => React.ReactNode;
  /** Extra HTML drawn above the canvas, shown only when 3D is ready. */
  overlay?: React.ReactNode;
};

export default function SceneShell({ className = "", children, overlay }: SceneShellProps) {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  // On the server both are false, so the still image is rendered first.
  const webgl = useSyncExternalStore(noSubscription, hasWebGL, () => false);
  const reducedMotion = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className={`relative ${className}`}>
      {/* Still image: shown while loading, and kept if 3D is not supported */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        <Image
          src={withBase("/images/brand/nexomega-mark.svg")}
          alt=""
          width={160}
          height={121}
          unoptimized
          className="h-auto w-40 opacity-60"
        />
      </div>

      {webgl && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          {children({ animate: !reducedMotion, visible, onReady: () => setReady(true) })}
          {ready && overlay}
        </div>
      )}
    </div>
  );
}
