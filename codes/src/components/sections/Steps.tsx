import SectionHeading from "@/components/ui/SectionHeading";

type StepsProps = {
  eyebrow: string;
  title: string;
  items: string[];
  /** small line under the list */
  note?: string;
};

// A numbered sequence.
export default function Steps({ eyebrow, title, items, note }: StepsProps) {
  const columns = items.length === 4 ? "sm:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3";

  return (
    <section className="mx-auto max-w-6xl px-4 py-section">
      <SectionHeading eyebrow={eyebrow} title={title} />
      <ol className={`mt-10 grid gap-4 ${columns}`}>
        {items.map((item, i) => (
          <li key={item} className="flex items-center gap-4 rounded-card border border-mint/10 p-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-lime font-semibold text-lime">
              {i + 1}
            </span>
            {item}
          </li>
        ))}
      </ol>
      {note && <p className="mt-4 text-sm text-mint/70">{note}</p>}
    </section>
  );
}
