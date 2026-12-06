import Image from "next/image";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { landlordBenefits } from "@/data/company";
import { withBase } from "@/lib/paths";

export default function LandlordFeature() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-section md:grid-cols-2">
      <figure>
        <Image
          src={withBase("/images/spaces/concept-room-balcony.jpg")}
          alt="A furnished shared room with work desks beside a balcony overlooking Dubai"
          width={1408}
          height={768}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-auto w-full rounded-card"
        />
        <figcaption className="mt-2 text-xs text-mint/60">Concept image</figcaption>
      </figure>

      <div>
        <SectionHeading
          eyebrow="For landlords"
          title="Premium 1BHK properties wanted"
          lead="We are looking for properties in Dubai's high-demand hubs for our upcoming launch."
        />
        <ul className="mt-6 space-y-3">
          {landlordBenefits.map((benefit) => (
            <li key={benefit} className="flex items-center gap-3">
              <span aria-hidden="true" className="size-2 rounded-full bg-lime" />
              {benefit}
            </li>
          ))}
        </ul>
        <Button href="/landlords" variant="outline" className="mt-8">
          List your property
        </Button>
      </div>
    </section>
  );
}
