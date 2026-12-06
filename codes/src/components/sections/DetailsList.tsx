import SectionHeading from "@/components/ui/SectionHeading";

/** Leave `value` empty until the company confirms it. */
export type Detail = { label: string; value?: string };

type DetailsListProps = {
  eyebrow: string;
  title: string;
  details: Detail[];
};

// Practical facts. Missing ones show a dashed "To be confirmed" placeholder.
export default function DetailsList({ eyebrow, title, details }: DetailsListProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-section">
      <SectionHeading eyebrow={eyebrow} title={title} />
      <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {details.map((detail) => (
          <div
            key={detail.label}
            className={`rounded-card border p-5 ${
              detail.value ? "border-mint/15 bg-forest/50" : "border-dashed border-mint/35"
            }`}
          >
            <dt className="text-sm text-mint/70">{detail.label}</dt>
            <dd className="mt-2 text-heading font-semibold">
              {detail.value ?? "To be confirmed"}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
