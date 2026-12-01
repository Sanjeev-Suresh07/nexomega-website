import type { Metadata } from "next";
import WireframeFrame from "@/components/wireframe/WireframeFrame";
import Eyebrow from "@/components/ui/Eyebrow";
import { wireframes } from "@/data/wireframes";

// Internal review page for page layouts. Not linked in the menu.
export const metadata: Metadata = {
  title: "Wireframes",
  robots: { index: false, follow: false },
};

export default function WireframesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-32 pb-16">
      <Eyebrow>Phase 2</Eyebrow>
      <h1 className="mt-2 text-title font-semibold">Page wireframes</h1>
      <p className="mt-4 max-w-2xl text-lead text-mint/80">
        What goes on each page and in what order. These are rough layouts, not
        the final design. Coral marks the main action and dashed lime marks 3D.
      </p>

      <nav aria-label="Wireframe pages" className="mt-8">
        <ul className="flex flex-wrap gap-2">
          {wireframes.map((page) => (
            <li key={page.slug}>
              <a
                href={`#${page.slug}`}
                className="inline-block rounded-full border border-mint/30 px-4 py-2 text-sm hover:border-lime hover:text-lime"
              >
                {page.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {wireframes.map((page) => (
        <section
          key={page.slug}
          id={page.slug}
          className="mt-16 scroll-mt-24 border-t border-mint/10 pt-10"
        >
          <h2 className="text-title font-semibold">{page.name}</h2>
          <p className="mt-1 text-sm text-mint/70">
            <span className="font-mono text-lime">{page.path}</span> · {page.goal}
          </p>

          <div className="mt-6 grid items-start gap-4 md:grid-cols-[1fr_18rem]">
            <WireframeFrame page={page} device="Desktop" className="hidden md:block" />
            <WireframeFrame page={page} device="Phone" className="mx-auto w-full max-w-72" />
          </div>

          <div className="mt-6 rounded-card border border-lime/30 p-5">
            <h3 className="font-semibold">Needed from the company</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-mint/80">
              {page.needed.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
