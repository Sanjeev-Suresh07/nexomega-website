import Link from "next/link";
import SpaceIcon from "@/components/brand/SpaceIcon";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/data/company";

export default function Services() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-section">
      <SectionHeading eyebrow="What we offer" title="One ecosystem, three services" />
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {services.map((service) => (
          <li key={service.title}>
            <Link
              href={service.href}
              className="group flex h-full flex-col rounded-card border border-mint/10 bg-forest/50 p-6 transition hover:-translate-y-1 hover:border-lime/60"
            >
              <SpaceIcon name={service.icon} />
              <h3 className="mt-5 text-heading font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mint/75">{service.summary}</p>
              <span className="mt-auto pt-5 text-sm font-semibold text-lime">
                {service.linkLabel}{" "}
                <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
