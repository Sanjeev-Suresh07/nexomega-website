import Eyebrow from "./Eyebrow";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  lead?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  lead,
}: SectionHeadingProps) {
  return (
    <header className="max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-2 text-title font-semibold">{title}</h2>
      {lead && <p className="mt-4 text-lead text-mint/80">{lead}</p>}
    </header>
  );
}
