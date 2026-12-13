import ComplianceBadges from "@/components/sections/ComplianceBadges";
import CtaBanner from "@/components/sections/CtaBanner";
import PageHero from "@/components/sections/PageHero";
import Services from "@/components/sections/Services";
import SectionHeading from "@/components/ui/SectionHeading";
import { brand } from "@/lib/brand";

export const metadata = {
  title: "About",
  description: "Nexomega is a premium hospitality brand for co-living, co-working and vacation homes in Dubai.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Nexomega"
        title="Redefining urban living."
        lead="A premium hospitality brand merging modern co-living, co-working and vacation-home management under one seamless ecosystem."
        image={{
          src: "/images/about/lounge.jpg",
          alt: "A warm shared lounge with wooden furniture, plants and a work shelf",
          note: "Concept image",
        }}
      />

      <Services />
      <ComplianceBadges />

      <section className="mx-auto max-w-6xl px-4 py-section">
        <SectionHeading
          eyebrow="Operator"
          title={brand.operator}
          lead={`Based in ${brand.address}`}
        />
      </section>

      <CtaBanner title="Meet the team" text="The people behind Nexomega." action="Our team" href="/team" />
    </>
  );
}
