import Image from "next/image";
import PreviewForm from "@/components/forms/PreviewForm";
import ComplianceBadges from "@/components/sections/ComplianceBadges";
import FeatureCards from "@/components/sections/FeatureCards";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { ownerBenefits, ownerFitOut } from "@/data/company";
import { propertyFields } from "@/data/forms";
import { withBase } from "@/lib/paths";

export const metadata = {
  title: "Landlords",
  description: "Nexomega is looking for premium 1BHK properties in Dubai's high-demand hubs.",
};

export default function LandlordsPage() {
  return (
    <>
      <PageHero
        eyebrow="For landlords"
        title="Partner with us."
        lead="We are looking for premium 1BHK properties in Dubai's high-demand hubs for our upcoming launch."
        action={{ label: "List your property", href: "#property" }}
        image={{
          src: "/images/spaces/concept-room-balcony.jpg",
          alt: "A furnished shared room beside a balcony overlooking the Dubai skyline",
          note: "Concept image",
        }}
      />

      <FeatureCards eyebrow="Why Nexomega" title="What owners and agents get" items={ownerBenefits} />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-section md:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Turnkey fit-out"
            title="What we build inside your property"
          />
          <ul className="mt-6 space-y-4">
            {ownerFitOut.map((item) => (
              <li key={item.title}>
                <h3 className="font-semibold text-lime">{item.title}</h3>
                <p className="text-sm leading-relaxed text-mint/80">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <figure>
          <Image
            src={withBase("/images/spaces/living-room.jpg")}
            alt="A furnished living room with a sofa, a television wall and a long work desk"
            width={1408}
            height={768}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-auto w-full rounded-card"
          />
          <figcaption className="mt-2 text-xs text-mint/60">Concept image</figcaption>
        </figure>
      </section>

      <ComplianceBadges />

      <section id="property" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-section">
        <SectionHeading eyebrow="List your property" title="Tell us about it" />
        <PreviewForm fields={propertyFields} submitLabel="Submit property" />
      </section>
    </>
  );
}
