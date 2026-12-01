import SpaceIcon from "@/components/brand/SpaceIcon";
import type { Space } from "@/data/spaces";

export default function SpaceCard({ space }: { space: Space }) {
  return (
    <article className="h-full rounded-card border border-mint/10 bg-forest/50 p-6 transition hover:-translate-y-1 hover:border-lime/60">
      <SpaceIcon name={space.icon} />
      <h3 className="mt-5 text-heading font-semibold">{space.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-mint/75">{space.summary}</p>
    </article>
  );
}
