import CtaBanner from "@/components/sections/CtaBanner";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { team } from "@/data/company";

export const metadata = {
  title: "Team",
  description: "The people behind Nexomega.",
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our team"
        title="The people behind it."
        lead="Meet the team building a better way to live and work in Dubai."
        image={{
          src: "/images/cowork/shared-workspace.jpg",
          alt: "People working at a long shared desk beside a lounge",
          note: "Concept image",
        }}
      />

      {/* Personal phone numbers and emails are left out until each person agrees. */}
      <section className="mx-auto max-w-5xl px-4 py-section">
        <SectionHeading eyebrow="People" title="Who you will deal with" />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {team.map((person) => (
            <li key={person.name} className="rounded-card border border-mint/10 bg-forest/50 p-6 text-center">
              <span
                aria-hidden="true"
                className="mx-auto flex size-20 items-center justify-center rounded-full border-2 border-lime text-2xl font-semibold text-lime"
              >
                {initials(person.name)}
              </span>
              <h3 className="mt-5 text-heading font-semibold">{person.name}</h3>
              <p className="mt-1 text-sm text-mint/75">{person.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <CtaBanner title="Talk to us" text="Tell us what you need and ask for the right person." action="Contact us" />
    </>
  );
}
