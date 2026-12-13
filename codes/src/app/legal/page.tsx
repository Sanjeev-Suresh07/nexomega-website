import DetailsList from "@/components/sections/DetailsList";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { brand } from "@/lib/brand";

export const metadata = {
  title: "Legal",
  description: "Draft privacy notice and terms for the Nexomega website preview.",
};

// DRAFT wording for review. The company or its lawyer must approve or replace
// it before launch, and it must be updated when the forms start sending data.
const documents = [
  {
    eyebrow: "Privacy",
    title: "Privacy notice",
    points: [
      "This is a preview website. Its forms do not send or store anything you type.",
      "The website does not use analytics, advertising trackers or its own cookies.",
      "The hosting provider may record technical details such as your IP address.",
      `For questions about your information, email ${brand.email}.`,
    ],
  },
  {
    eyebrow: "Terms",
    title: "Terms of use",
    points: [
      "Content on this preview is for information only and may change.",
      "Images marked as concept images, and the 3D views, are illustrations. Actual properties differ.",
      "Nothing on this website is a booking, offer or contract.",
      "Prices and availability are confirmed only in writing by Nexomega.",
    ],
  },
];

export default function LegalPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy and terms."
        lead="Draft wording for review. It is not yet approved by the company."
      />

      {documents.map((doc) => (
        <section key={doc.title} className="mx-auto max-w-3xl px-4 pt-section">
          <SectionHeading eyebrow={doc.eyebrow} title={doc.title} />
          <ul className="mt-6 list-disc space-y-3 pl-5 leading-relaxed text-mint/85">
            {doc.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      ))}

      <DetailsList
        eyebrow="Registrations"
        title={brand.operator}
        details={[{ label: "Trade licence" }, { label: "VAT number" }, { label: "Corporate Tax number" }]}
      />
    </>
  );
}
