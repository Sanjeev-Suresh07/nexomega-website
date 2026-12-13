import DeskExplorer from "@/components/cowork/DeskExplorer";
import PreviewForm from "@/components/forms/PreviewForm";
import DetailsList from "@/components/sections/DetailsList";
import FeatureCards from "@/components/sections/FeatureCards";
import PageHero from "@/components/sections/PageHero";
import Steps from "@/components/sections/Steps";
import SectionHeading from "@/components/ui/SectionHeading";
import { deskDetails, etiquette, reasons } from "@/data/cowork";
import { deskFields } from "@/data/forms";

export const metadata = {
  title: "Co-work",
  description:
    "Dedicated, high-speed co-work desks built into Nexomega's living spaces in Dubai.",
};

// Section order follows the approved wireframe (see /wireframes).
export default function CoWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Co-work"
        title="Work where you live."
        lead="Dedicated, high-speed co-work desks built directly into the living space."
        action={{ label: "Book a co-work desk", href: "#request" }}
        image={{
          src: "/images/cowork/shared-workspace.jpg",
          alt: "People working at a long shared desk beside a lounge with sofas and plants",
          // phones crop the sides, so keep the desk side in view
          position: "object-[18%_center] md:object-center",
          note: "Concept image",
        }}
      />

      <section className="mx-auto max-w-6xl px-4 py-section">
        <SectionHeading eyebrow="Take a look" title="Your desk, up close" />
        <DeskExplorer />
      </section>

      <FeatureCards eyebrow="Why work here" title="Built for productive days" items={reasons} />

      <DetailsList eyebrow="Good to know" title="Desk details" details={deskDetails} />

      <div className="border-t border-mint/10">
        <Steps eyebrow="Work etiquette" title="Community. Productivity. Comfort." items={etiquette} />
      </div>

      <section id="request" className="mx-auto max-w-3xl scroll-mt-24 px-4 pb-section">
        <SectionHeading eyebrow="Get started" title="Request a desk" />
        <PreviewForm fields={deskFields} submitLabel="Send request" />
      </section>
    </>
  );
}
