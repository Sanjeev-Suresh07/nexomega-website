import { spaceIcons, type SpaceIconName } from "./artwork";

export type IconName = SpaceIconName | "coffee";

type SpaceIconProps = {
  name: IconName;
  className?: string;
};

// Icons taken from the Nexomega signage, shown in the same rounded lime frame.
// "coffee" is not on the signage: it is a simple drawing in the same style.
// Decorative: always pair with a visible text label.
export default function SpaceIcon({ name, className = "size-16" }: SpaceIconProps) {
  const icon = name === "coffee" ? null : spaceIcons[name];

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-2xl border-2 border-lime ${className}`}
    >
      {icon ? (
        <svg viewBox={`0 0 ${icon.width} ${icon.height}`} className="size-3/5">
          {icon.paths.map((path, i) => (
            <path
              key={i}
              d={path.d}
              className={path.tone === "accent" ? "fill-lime" : "fill-mint"}
            />
          ))}
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="size-3/5 fill-lime">
          <path d="M3 9h13v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM17 10h1.5a3.5 3.5 0 0 1 0 7H16.8c.1-.4.2-.9.2-1.4h1.5a2.1 2.1 0 0 0 0-4.2H17zM6.5 3h1.6v4H6.5zM10.7 3h1.6v4h-1.6z" />
        </svg>
      )}
    </span>
  );
}
