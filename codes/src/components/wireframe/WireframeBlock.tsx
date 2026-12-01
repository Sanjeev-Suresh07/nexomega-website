import type { Block, BlockKind } from "@/data/wireframes";

const kindLabels: Record<BlockKind, string> = {
  hero: "Opening",
  scene: "3D moment",
  cards: "Cards",
  split: "Image + list",
  badges: "Trust points",
  steps: "Steps",
  form: "Form",
  media: "Wide image",
  text: "Text",
  cta: "Call to action",
};

// Grey placeholder shapes. The @sm: classes react to the width of the
// frame (not the screen), so one definition draws both phone and desktop.
function Bar({ width = "w-full" }: { width?: string }) {
  return <span className={`block h-1.5 rounded-full bg-mint/20 ${width}`} />;
}

function ImageBox({ label, className = "h-20" }: { label: string; className?: string }) {
  return (
    <span className={`flex items-center justify-center rounded-md bg-mint/10 text-[10px] text-mint/60 ${className}`}>
      {label}
    </span>
  );
}

function Buttons({ action, secondary }: Pick<Block, "action" | "secondary">) {
  if (!action && !secondary) return null;
  return (
    <span className="flex flex-col items-center gap-2 @sm:flex-row @sm:justify-center">
      {action && (
        <span className="rounded-full bg-coral px-3 py-1.5 text-[10px] font-semibold text-deep">
          {action}
        </span>
      )}
      {secondary && (
        <span className="rounded-full border border-mint/40 px-3 py-1.5 text-[10px] font-semibold">
          {secondary}
        </span>
      )}
    </span>
  );
}

function Visual({ block }: { block: Block }) {
  const items = block.items ?? [];

  switch (block.kind) {
    case "hero":
      return (
        <div
          className={`flex flex-col items-center gap-2 rounded-md px-3 py-6 ${
            block.threeD ? "border border-dashed border-lime/70" : "bg-mint/5"
          }`}
        >
          {block.threeD && <span className="text-[10px] text-lime">3D background</span>}
          <span className="block h-3 w-3/4 rounded-full bg-mint/45" />
          <Bar width="w-1/2" />
          <Buttons action={block.action} secondary={block.secondary} />
        </div>
      );
    case "scene":
      return (
        <div className="flex min-h-32 flex-col items-center justify-center gap-3 rounded-md border border-dashed border-lime/70 p-3">
          <span className="text-[10px] text-lime">Interactive 3D</span>
          <span className="flex flex-wrap justify-center gap-1.5">
            {items.map((item) => (
              <span key={item} className="rounded-full border border-lime/50 px-2 py-0.5 text-[10px]">
                {item}
              </span>
            ))}
          </span>
        </div>
      );
    case "cards":
      return (
        <ul className="grid gap-2 @sm:grid-cols-3">
          {items.map((item) => (
            <li key={item} className="space-y-1.5 rounded-md border border-mint/20 p-2">
              <ImageBox label="Image or icon" className="h-10" />
              <p className="text-[11px] font-semibold">{item}</p>
              <Bar width="w-2/3" />
            </li>
          ))}
        </ul>
      );
    case "split":
      return (
        <div className="grid gap-3 @sm:grid-cols-2">
          <ImageBox label="Photo" />
          <div className="flex flex-col justify-center gap-1.5">
            <ul className="space-y-1">
              {items.map((item) => (
                <li key={item} className="text-[11px]">
                  • {item}
                </li>
              ))}
            </ul>
            <Buttons action={block.action} secondary={block.secondary} />
          </div>
        </div>
      );
    case "badges":
      return (
        <ul className="grid gap-2 @sm:grid-cols-3">
          {items.map((item) => (
            <li key={item} className="rounded-full bg-mint/10 px-2 py-1.5 text-center text-[10px]">
              {item}
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="grid gap-2 @sm:grid-cols-2">
          {items.map((item, i) => (
            <li key={item} className="flex items-center gap-2 text-[11px]">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-lime/70 text-[10px] text-lime">
                {i + 1}
              </span>
              {item}
            </li>
          ))}
        </ol>
      );
    case "form":
      return (
        <div className="space-y-2">
          <div className="grid gap-2 @sm:grid-cols-2">
            {items.map((item) => (
              <span key={item} className="rounded-md border border-mint/25 px-2 py-1.5 text-[10px] text-mint/60">
                {item}
              </span>
            ))}
          </div>
          <Buttons action={block.action} secondary={block.secondary} />
        </div>
      );
    case "media":
      return <ImageBox label={block.title} className="h-24" />;
    case "text":
      return (
        <div className="space-y-1.5">
          <Bar />
          <Bar width="w-11/12" />
          <Bar width="w-4/5" />
        </div>
      );
    case "cta":
      return (
        <div className="flex flex-col items-center gap-2 rounded-md bg-forest px-3 py-4">
          <span className="block h-2.5 w-1/2 rounded-full bg-mint/40" />
          <Buttons action={block.action} secondary={block.secondary} />
        </div>
      );
  }
}

export default function WireframeBlock({ block, number }: { block: Block; number: number }) {
  return (
    <div className="space-y-2 border-b border-mint/15 p-3">
      <div>
        <p className="font-condensed text-xs font-semibold uppercase tracking-wider text-lime">
          {number}. {kindLabels[block.kind]}
        </p>
        <p className="text-sm font-semibold">{block.title}</p>
        <p className="text-[11px] leading-snug text-mint/65">{block.note}</p>
      </div>
      <Visual block={block} />
    </div>
  );
}
