"use client";

import { useRef, useState, type ComponentType, type PointerEvent } from "react";
import SceneShell, { type SceneState } from "@/components/3d/SceneShell";
import type { ExplorerState } from "@/components/3d/ExplorerCanvas";
import type { Hotspot } from "@/lib/scene";

// A 3D scene with numbered points: pick one to zoom in, drag to turn.

const TURN_STEP = 0.3; // one press of an arrow button, in radians

// Same lively coral hover as the main menu.
const pill =
  "rounded-full border px-4 py-2.5 text-sm font-semibold transition duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:scale-105 hover:border-coral hover:bg-coral hover:text-deep active:scale-100";

type SceneExplorerProps = {
  Scene: ComponentType<SceneState & ExplorerState>;
  hotspots: Hotspot[];
  /** description of the picture for screen readers */
  label: string;
  /** button that returns to the whole model */
  resetLabel: string;
  intro: { title: string; text: string };
  /** small honesty note under the panel */
  note: string;
  /** how far the view can be dragged either way, in radians */
  turnLimit: number;
};

export default function SceneExplorer({
  Scene,
  hotspots,
  label,
  resetLabel,
  intro,
  note,
  turnLimit,
}: SceneExplorerProps) {
  const [active, setActive] = useState<string | null>(null);
  const [turn, setTurn] = useState(0);
  const markersRef = useRef<(HTMLButtonElement | null)[]>([]);
  const drag = useRef<{ pointer: number; x: number; turn: number } | null>(null);
  const selected = hotspots.find((spot) => spot.id === active);

  const clampTurn = (value: number) => Math.min(turnLimit, Math.max(-turnLimit, value));

  const show = (id: string | null) => {
    setActive(id);
    setTurn(0);
  };

  // Sideways drag turns the view; up and down still scrolls the page.
  const startDrag = (event: PointerEvent) => {
    if (event.button !== 0) return;
    drag.current = { pointer: event.pointerId, x: event.clientX, turn };
  };

  const moveDrag = (event: PointerEvent) => {
    const start = drag.current;
    if (!start || start.pointer !== event.pointerId) return;
    const distance = event.clientX - start.x;
    if (Math.abs(distance) < 5) return; // a tap, not a drag
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    setTurn(clampTurn(start.turn - distance * 0.006));
  };

  const endDrag = () => {
    drag.current = null;
  };

  return (
    <div className="mt-10 grid gap-5 lg:grid-cols-[2fr_1fr]">
      <div className="bg-brand-gradient relative overflow-hidden rounded-card border border-mint/15">
        <div
          role="group"
          aria-label={label}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="cursor-grab touch-pan-y select-none active:cursor-grabbing"
        >
          <SceneShell
            className="h-[22rem] sm:h-[30rem] lg:h-[34rem]"
            overlay={hotspots.map((spot, i) => (
              // Pointer shortcut only: keyboard users have the buttons beside the scene.
              <button
                key={spot.id}
                ref={(element) => {
                  markersRef.current[i] = element;
                }}
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                title={spot.title}
                onClick={() => show(spot.id)}
                className="group invisible absolute top-0 left-0 flex size-11 items-center justify-center"
              >
                <span
                  className={`flex size-8 items-center justify-center rounded-full border-2 text-sm font-bold shadow-lg transition group-hover:scale-125 group-hover:border-coral group-hover:bg-coral group-hover:text-deep ${
                    active === spot.id
                      ? "scale-125 border-coral bg-coral text-deep"
                      : "border-lime bg-deep/90 text-mint"
                  }`}
                >
                  {i + 1}
                </span>
              </button>
            ))}
          >
            {(scene) => (
              <Scene {...scene} active={active} turn={turn} markersRef={markersRef} />
            )}
          </SceneShell>
        </div>

        <div className="absolute right-3 bottom-3 flex gap-2">
          {[
            { label: "Turn view left", step: -TURN_STEP, path: "M14 6l-6 6 6 6" },
            { label: "Turn view right", step: TURN_STEP, path: "M10 6l6 6-6 6" },
          ].map((arrow) => (
            <button
              key={arrow.label}
              type="button"
              aria-label={arrow.label}
              onClick={() => setTurn((value) => clampTurn(value + arrow.step))}
              className="flex size-11 items-center justify-center rounded-full border border-mint/30 bg-deep/80 transition hover:scale-110 hover:border-coral hover:bg-coral hover:text-deep"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current">
                <path d={arrow.path} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <ul className="flex flex-wrap gap-2 lg:flex-col">
          {hotspots.map((spot, i) => (
            <li key={spot.id}>
              <button
                type="button"
                aria-pressed={active === spot.id}
                onClick={() => show(spot.id)}
                className={`${pill} lg:w-full lg:text-left ${
                  active === spot.id ? "border-coral bg-coral text-deep" : "border-mint/30"
                }`}
              >
                {i + 1}. {spot.title}
              </button>
            </li>
          ))}
          <li>
            <button
              type="button"
              aria-pressed={active === null}
              onClick={() => show(null)}
              className={`${pill} border-mint/30 lg:w-full lg:text-left`}
            >
              {resetLabel}
            </button>
          </li>
        </ul>

        <div aria-live="polite" className="min-h-36 rounded-card border border-lime/30 bg-forest/50 p-5">
          <h3 className="text-heading font-semibold">
            {selected ? (selected.heading ?? selected.title) : intro.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-mint/80">
            {selected?.text ?? intro.text}
          </p>
        </div>

        <p className="text-xs text-mint/60">{note}</p>
      </div>
    </div>
  );
}
