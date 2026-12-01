import Eyebrow from "./Eyebrow";
import { brand } from "@/lib/brand";

type PagePlaceholderProps = {
  title: string;
  description: string;
};

// Shared shell for pages that are not built yet.
export default function PagePlaceholder({
  title,
  description,
}: PagePlaceholderProps) {
  return (
    <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-4 py-section pt-32">
      <Eyebrow>{brand.tagline}</Eyebrow>
      <h1 className="mt-2 text-title font-semibold">{title}</h1>
      <p className="mt-4 max-w-2xl text-lead text-mint/80">{description}</p>
    </section>
  );
}
