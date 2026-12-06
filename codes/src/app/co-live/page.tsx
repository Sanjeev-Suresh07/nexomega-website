import Image from "next/image";
import FloorPlanExplorer from "@/components/colive/FloorPlanExplorer";
import CtaBanner from "@/components/sections/CtaBanner";
import DetailsList from "@/components/sections/DetailsList";
import FeatureCards from "@/components/sections/FeatureCards";
import PageHero from "@/components/sections/PageHero";
import Steps from "@/components/sections/Steps";
import SectionHeading from "@/components/ui/SectionHeading";
import { amenities, livingPoints, stayDetails, staySteps } from "@/data/colive";
import { withBase } from "@/lib/paths";

export const metadata = {
  title: "Co-live",
  description:
    "Fully furnished co-living in Dubai with equipped kitchens, a Smart TV lounge and built-in co-work desks.",
};

// Section order follows the approved wireframe (see /wireframes).
export default function CoLivePage() {
  return (
    <>
      <PageHero
        eyebrow="Co-live"
        title="Live well, together."
        lead="High-end, contemporary bedroom and living furnishings, curated for modern professionals."
        action={{ label: "Enquire about a stay", href: "/contact" }}
        image={{
          src: "/images/colive/shared-lounge.jpg",
          alt: "Two people relaxing and working in a warm shared lounge filled with plants",
          position: "object-[52%_center]",
          note: "Concept image",
        }}
      />

      <section className="mx-auto max-w-6xl px-4 py-section">
        <SectionHeading eyebrow="Explore a unit" title="See where you would live" />
        <FloorPlanExplorer />
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-section md:grid-cols-2">
        <figure>
          <Image
            src={withBase("/images/spaces/concept-room-balcony.jpg")}
            alt="A furnished shared bedroom with desks, next to a balcony lounge overlooking Dubai"
            width={1408}
            height={768}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-auto w-full rounded-card"
          />
          <figcaption className="mt-2 text-xs text-mint/60">Concept image</figcaption>
        </figure>
        <div>
          <SectionHeading eyebrow="Your space" title="Living and sleep spaces" />
          <ul className="mt-6 space-y-3">
            {livingPoints.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-lime" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FeatureCards eyebrow="Amenities" title="What is included" items={amenities} />

      <DetailsList eyebrow="Good to know" title="Stay details" details={stayDetails} />

      <div className="border-t border-mint/10">
        <Steps
          eyebrow="Your stay"
          title="From arrival to check-out"
          items={staySteps}
          note="Your access code is personal. It is never shown on this website."
        />
      </div>

      <CtaBanner
        title="Ready to move in?"
        text="Tell us when you need a place and we will take it from there."
        action="Enquire about a stay"
      />
    </>
  );
}
