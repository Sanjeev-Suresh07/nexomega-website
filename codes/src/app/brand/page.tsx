import type { Metadata } from "next";
import Logo from "@/components/brand/Logo";
import SpaceIcon from "@/components/brand/SpaceIcon";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import SpaceCard from "@/components/ui/SpaceCard";
import { spaces } from "@/data/spaces";
import { colorRoles, colors, type ColorName } from "@/lib/brand";
import { contrastGrade, contrastRatio } from "@/lib/contrast";

// Internal review page for the brand kit. Not linked in the menu.
export const metadata: Metadata = {
  title: "Brand kit",
  robots: { index: false, follow: false },
};

// [text colour, background colour]
const pairs: [ColorName, ColorName][] = [
  ["mint", "deep"],
  ["mint", "forest"],
  ["mint", "leaf"],
  ["mint", "teal"],
  ["lime", "deep"],
  ["lime", "forest"],
  ["coral", "deep"],
  ["deep", "coral"],
  ["deep", "mint"],
  ["forest", "mint"],
  ["mint", "coral"],
  ["lime", "mint"],
];

const typeScale = [
  { name: "Display", token: "text-display", className: "text-display font-semibold", sample: "Live. Work. Belong." },
  { name: "Title", token: "text-title", className: "text-title font-semibold", sample: "Premium co-living in Dubai" },
  { name: "Heading", token: "text-heading", className: "text-heading font-semibold", sample: "The Recharge Sanctuary" },
  { name: "Lead", token: "text-lead", className: "text-lead", sample: "Co-living, co-working and vacation-home management under one seamless ecosystem." },
  { name: "Body", token: "text-base", className: "text-base", sample: "Fully equipped kitchen with premium appliances and utensils." },
  { name: "Eyebrow", token: "text-eyebrow", className: "font-condensed text-eyebrow font-semibold uppercase tracking-[0.2em] text-lime", sample: "Co-live & Co-work" },
];

function Section({ children }: { children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl border-t border-mint/10 px-4 py-16">
      {children}
    </section>
  );
}

export default function BrandPage() {
  return (
    <div className="pt-20">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h1 className="text-title font-semibold">Nexomega brand kit</h1>
        <p className="mt-4 max-w-2xl text-lead text-mint/80">
          Logo, colour, type and components used across the website. Review this
          page with the company before the main pages are built.
        </p>
      </div>

      <Section>
        <SectionHeading eyebrow="01" title="Logo" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <figure className="bg-brand-gradient flex flex-col items-center gap-4 rounded-card p-10">
            <Logo className="h-32" />
            <figcaption className="text-sm text-mint/80">English, on dark</figcaption>
          </figure>
          <figure className="bg-brand-gradient flex flex-col items-center gap-4 rounded-card p-10">
            <Logo language="ar" className="h-32" />
            <figcaption className="text-sm text-mint/80">Arabic, on dark</figcaption>
          </figure>
          <figure className="flex flex-col items-center gap-4 rounded-card bg-mint p-10">
            <Logo surface="light" className="h-32" />
            <figcaption className="text-sm text-forest">English, on light (proposed)</figcaption>
          </figure>
          <figure className="flex flex-col items-center gap-4 rounded-card bg-mint p-10">
            <Logo language="ar" surface="light" className="h-32" />
            <figcaption className="text-sm text-forest">Arabic, on light (proposed)</figcaption>
          </figure>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="02"
          title="Colour"
          lead="About 60% green, 30% mint and no more than 10% coral."
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(colors) as ColorName[]).map((name) => (
            <li key={name} className="overflow-hidden rounded-card border border-mint/15">
              <div className="h-28" style={{ background: colors[name] }} />
              <div className="p-4">
                <p className="font-semibold capitalize">{name}</p>
                <p className="font-mono text-sm text-lime">{colors[name]}</p>
                <p className="mt-2 text-xs leading-relaxed text-mint/75">{colorRoles[name]}</p>
              </div>
            </li>
          ))}
        </ul>

        <h3 className="mt-12 text-heading font-semibold">Readability check (WCAG)</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pairs.map(([text, background]) => {
            const ratio = contrastRatio(colors[text], colors[background]);
            return (
              <li
                key={`${text}-${background}`}
                className="rounded-xl border border-mint/15 p-4"
                style={{ background: colors[background], color: colors[text] }}
              >
                <p className="font-semibold capitalize">
                  {text} on {background}
                </p>
                <p className="mt-1 text-sm">
                  {ratio.toFixed(1)}:1 · {contrastGrade(ratio)}
                </p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="03"
          title="Typography"
          lead="Alexandria for headings and body (English and Arabic). Barlow Condensed for short labels."
        />
        <dl className="mt-8 space-y-8">
          {typeScale.map((style) => (
            <div key={style.name} className="grid gap-2 md:grid-cols-[10rem_1fr] md:items-baseline">
              <dt className="text-sm text-mint/70">
                {style.name}
                <span className="block font-mono text-xs">{style.token}</span>
              </dt>
              <dd className={style.className}>{style.sample}</dd>
            </div>
          ))}
        </dl>
        <p lang="ar" dir="rtl" className="mt-10 text-title font-semibold">
          نكس أوميغا
        </p>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="04"
          title="Buttons"
          lead="Coral is reserved for the one action we most want a visitor to take."
        />
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button href="/brand">Book a co-work desk</Button>
          <Button href="/brand" variant="outline">Explore co-living</Button>
          <Button href="/brand" size="md">Enquire</Button>
          <Button href="/brand" size="md" variant="outline">View spaces</Button>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="05" title="Icons and cards" />
        <ul className="mt-8 flex flex-wrap gap-6">
          {(["checkin", "checkout"] as const).map((name) => (
            <li key={name} className="flex flex-col items-center gap-2 text-sm capitalize">
              <SpaceIcon name={name} />
              {name === "checkin" ? "Check-in" : "Check-out"}
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {spaces.map((space) => (
            <SpaceCard key={space.slug} space={space} />
          ))}
        </div>
      </Section>
    </div>
  );
}
