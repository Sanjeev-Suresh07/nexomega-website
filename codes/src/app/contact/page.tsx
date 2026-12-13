import PreviewForm from "@/components/forms/PreviewForm";
import DetailsList from "@/components/sections/DetailsList";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { enquiryFields } from "@/data/forms";
import { brand } from "@/lib/brand";

export const metadata = {
  title: "Contact",
  description: "Ask Nexomega about co-living, co-working or listing a property in Dubai.",
};

const ways = [
  { label: "Call us", value: brand.phone, href: `tel:${brand.phone.replace(/-/g, "")}` },
  { label: "Email us", value: brand.email, href: `mailto:${brand.email}` },
  {
    label: "Visit us",
    value: brand.address,
    // A plain link: no map is loaded from another company until it is clicked.
    href: "https://www.google.com/maps/search/?api=1&query=Hor+Al+Anz%2C+Deira%2C+Dubai",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to us."
        lead="Ask about a stay, a co-work desk or listing your property."
        action={{ label: "Send an enquiry", href: "#enquiry" }}
        image={{
          src: "/images/contact/reception.jpg",
          alt: "A Nexomega reception desk with the illuminated logo, beside a green armchair",
          // the logo is on the right; phones show the seating side instead
          position: "object-[18%_center] md:object-top",
          textSide: "left",
          note: "Concept image",
        }}
      />

      <section className="mx-auto max-w-6xl px-4 py-section">
        <SectionHeading eyebrow="Reach us directly" title="Call, email or visit" />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {ways.map((way) => (
            <li key={way.label}>
              <a
                href={way.href}
                {...(way.href.startsWith("https") && { target: "_blank", rel: "noopener noreferrer" })}
                className="block h-full rounded-card border border-mint/15 bg-forest/50 p-6 transition hover:-translate-y-1 hover:border-coral"
              >
                <span className="text-sm text-lime">{way.label}</span>
                <span className="mt-2 block text-lg font-semibold break-words">{way.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="enquiry" className="mx-auto max-w-3xl scroll-mt-24 px-4">
        <SectionHeading eyebrow="Enquiry" title="Send us a message" />
        <PreviewForm fields={enquiryFields} submitLabel="Send enquiry" />
      </section>

      <DetailsList
        eyebrow="Good to know"
        title="Before you visit"
        details={[{ label: "Office hours" }, { label: "WhatsApp number" }]}
      />
    </>
  );
}
