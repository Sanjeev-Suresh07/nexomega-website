import { compliance } from "@/data/company";

export default function ComplianceBadges() {
  return (
    <section aria-label="Compliance" className="mx-auto max-w-6xl px-4 pt-section">
      <ul className="grid gap-3 md:grid-cols-3">
        {compliance.map((item) => (
          <li
            key={item}
            className="flex items-center justify-center gap-3 rounded-full border border-lime/40 px-5 py-4 font-semibold"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0 fill-none stroke-lime">
              <path d="M5 13l4 4L19 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
