import SpaceIcon from "@/components/brand/SpaceIcon";
import CtaBanner from "@/components/sections/CtaBanner";
import PageHero from "@/components/sections/PageHero";
import { spaces } from "@/data/spaces";

export const metadata = {
  title: "Spaces",
  description: "The shared kitchen, bathrooms, sleep spaces, lounge and co-work zone at Nexomega.",
};

export default function SpacesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our spaces"
        title="Every corner, considered."
        lead="Five shared spaces, each designed for comfort and easy living."
        image={{
          src: "/images/spaces/living-room.jpg",
          alt: "A furnished living room with a sofa, a television wall and a long work desk",
          note: "Concept image",
        }}
      />

      <nav aria-label="Spaces" className="mx-auto max-w-6xl px-4 pt-16">
        <ul className="flex flex-wrap justify-center gap-3">
          {spaces.map((space) => (
            <li key={space.slug}>
              <a
                href={`#${space.slug}`}
                className="inline-block rounded-full border border-mint/30 px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-coral hover:bg-coral hover:text-deep"
              >
                {space.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {spaces.map((space, i) => (
        <section
          key={space.slug}
          id={space.slug}
          className="mx-auto grid max-w-6xl scroll-mt-24 items-stretch gap-6 px-4 pt-16 md:grid-cols-2"
        >
          {/* picture side swaps on every other row */}
          <div
            className={`bg-brand-gradient flex min-h-56 flex-col items-center justify-center gap-5 rounded-card border border-mint/15 p-8 text-center ${
              i % 2 ? "md:order-2" : ""
            }`}
          >
            <SpaceIcon name={space.icon} className="size-28" />
            <h2 className="text-title font-semibold">{space.name}</h2>
          </div>

          <div className="rounded-card border border-mint/10 bg-forest/40 p-8">
            <p className="text-lead">{space.summary}</p>
            <h3 className="mt-6 font-semibold text-lime">What is there</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-mint/85">
              {space.inside.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3 className="mt-6 font-semibold text-lime">House tips</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-mint/85">
              {space.tips.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <div className="pt-section">
        <CtaBanner
          title="Like what you see?"
          text="Ask us about a place to live or a desk to work from."
          action="Enquire now"
        />
      </div>
    </>
  );
}
