import { spaceIcons, type SpaceIconName } from "./artwork";

type SpaceIconProps = {
  name: SpaceIconName;
  className?: string;
};

// Icons taken from the Nexomega signage, shown in the same rounded lime frame.
// Decorative: always pair with a visible text label.
export default function SpaceIcon({ name, className = "size-16" }: SpaceIconProps) {
  const icon = spaceIcons[name];

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-2xl border-2 border-lime ${className}`}
    >
      <svg viewBox={`0 0 ${icon.width} ${icon.height}`} className="size-3/5">
        {icon.paths.map((path, i) => (
          <path
            key={i}
            d={path.d}
            className={path.tone === "accent" ? "fill-lime" : "fill-mint"}
          />
        ))}
      </svg>
    </span>
  );
}
