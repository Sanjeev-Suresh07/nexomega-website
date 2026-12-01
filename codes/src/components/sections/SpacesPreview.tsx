import SectionHeading from "@/components/ui/SectionHeading";
import SpaceCard from "@/components/ui/SpaceCard";
import { spaces } from "@/data/spaces";

export default function SpacesPreview() {
  return (
    <section className="border-y border-mint/10 bg-forest/30">
      <div className="mx-auto max-w-6xl px-4 py-section">
        <SectionHeading eyebrow="Inside our spaces" title="Designed around your day" />
        {/* flex + centring keeps the last row balanced with five cards */}
        <ul className="mt-10 flex flex-wrap justify-center gap-4">
          {spaces.map((space) => (
            <li
              key={space.slug}
              className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.6875rem)]"
            >
              <SpaceCard space={space} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
