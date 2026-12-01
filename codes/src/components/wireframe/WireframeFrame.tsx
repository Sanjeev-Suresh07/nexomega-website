import type { Wireframe } from "@/data/wireframes";
import { navLinks } from "@/lib/brand";
import WireframeBlock from "./WireframeBlock";

type WireframeFrameProps = {
  page: Wireframe;
  device: "Desktop" | "Phone";
  className?: string;
};

export default function WireframeFrame({ page, device, className = "" }: WireframeFrameProps) {
  return (
    <figure className={className}>
      <figcaption className="mb-2 text-sm text-mint/70">{device}</figcaption>
      <div className="@container overflow-hidden rounded-xl border border-mint/25">
        {/* Top bar, repeated on every page */}
        <div className="flex items-center justify-between gap-2 border-b border-mint/15 bg-forest/60 px-3 py-2 text-[10px]">
          <span className="font-semibold">Logo</span>
          <span className="hidden gap-2 @sm:flex">
            {navLinks.map((link) => (
              <span key={link.href} className={link.href === page.path ? "text-lime" : "text-mint/75"}>
                {link.label}
              </span>
            ))}
          </span>
          <span className="flex items-center gap-2">
            <span className="rounded-full bg-coral px-2 py-0.5 font-semibold text-deep">Enquire</span>
            <span className="@sm:hidden">☰</span>
          </span>
        </div>

        {page.blocks.map((block, i) => (
          <WireframeBlock key={block.title} block={block} number={i + 1} />
        ))}

        <p className="bg-forest/60 px-3 py-3 text-center text-[10px] text-mint/70">
          Footer: logo, page links, contact details
        </p>
      </div>
    </figure>
  );
}
