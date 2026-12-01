import DeskExplorer from "@/components/cowork/DeskExplorer";
import DeskRequestForm from "@/components/cowork/DeskRequestForm";
import SpaceIcon from "@/components/brand/SpaceIcon";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { etiquette, reasons } from "@/data/cowork";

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
      />

      <section className="mx-auto max-w-6xl px-4 py-section">
        <SectionHeading eyebrow="Take a look" title="Your desk, up close" />
        <DeskExplorer />
      </section>

      <section className="border-y border-mint/10 bg-forest/30">
        <div className="mx-auto max-w-6xl px-4 py-section">
          <SectionHeading eyebrow="Why work here" title="Built for productive days" />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {reasons.map((reason) => (
              <li key={reason.title} className="rounded-card border border-mint/10 bg-forest/50 p-6">
                <SpaceIcon name={reason.icon} />
                <h3 className="mt-5 text-heading font-semibold">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mint/75">{reason.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-section">
        <SectionHeading eyebrow="Work etiquette" title="Community. Productivity. Comfort." />
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {etiquette.map((rule, i) => (
            <li key={rule} className="flex items-center gap-4 rounded-card border border-mint/10 p-5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-lime font-semibold text-lime">
                {i + 1}
              </span>
              {rule}
            </li>
          ))}
        </ol>
      </section>

      <section id="request" className="mx-auto max-w-3xl scroll-mt-24 px-4 pb-section">
        <SectionHeading eyebrow="Get started" title="Request a desk" />
        <DeskRequestForm />
      </section>
    </>
  );
}
