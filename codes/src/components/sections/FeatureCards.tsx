import SpaceIcon, { type IconName } from "@/components/brand/SpaceIcon";
import SectionHeading from "@/components/ui/SectionHeading";

type FeatureCardsProps = {
  eyebrow: string;
  title: string;
  items: { title: string; summary: string; icon: IconName }[];
};

// A tinted band with three icon cards.
export default function FeatureCards({ eyebrow, title, items }: FeatureCardsProps) {
  return (
    <section className="border-y border-mint/10 bg-forest/30">
      <div className="mx-auto max-w-6xl px-4 py-section">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {items.map((item) => (
            <li key={item.title} className="rounded-card border border-mint/10 bg-forest/50 p-6">
              <SpaceIcon name={item.icon} />
              <h3 className="mt-5 text-heading font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mint/75">{item.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
