import Image from "next/image";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import { withBase } from "@/lib/paths";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lead: string;
  action?: { label: string; href: string };
  /** Optional background photo. Without it the green gradient is shown. */
  image?: {
    src: string;
    alt: string;
    /** Which part stays in view when the sides are cropped, e.g. on phones. */
    position?: string;
    /** Small label in the corner, e.g. "Concept image". */
    note?: string;
    /**
     * "left" puts the text on the left on wider screens, for photos whose
     * subject is on the right. Phones always centre it.
     */
    textSide?: "center" | "left";
  };
};

// Opening block shared by the inner pages.
export default function PageHero({ eyebrow, title, lead, action, image }: PageHeroProps) {
  const left = image?.textSide === "left";

  return (
    <section className="bg-brand-gradient relative isolate overflow-hidden">
      {image && (
        <>
          {/* With left-hand text the photo starts below the menu bar, so its top stays visible */}
          <div className={`absolute inset-0 -z-20 ${left ? "md:top-20" : ""}`}>
            <Image
              src={withBase(image.src)}
              alt={image.alt}
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
              className={`object-cover ${image.position ?? ""}`}
            />
          </div>
          {/* Green veil: darkest behind the text, lighter towards the sides */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_65%_at_50%_55%,rgb(6_45_27/0.82),rgb(6_45_27/0.72)_55%,rgb(6_45_27/0.3))] ${
              left
                ? "md:bg-[linear-gradient(to_right,rgb(6_45_27/0.96),rgb(6_45_27/0.85)_32%,rgb(6_45_27/0.25)_54%,rgb(6_45_27/0))]"
                : ""
            }`}
          />
          {/* Blends the bottom edge into the page */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-deep to-transparent"
          />
        </>
      )}

      <div
        className={`mx-auto flex flex-col items-center px-4 pt-40 pb-20 text-center ${
          left ? "max-w-7xl md:items-start md:text-left" : "max-w-4xl"
        } ${image ? "min-h-[40rem] justify-center text-shadow-lg md:min-h-[88svh]" : ""}`}
      >
        {/* On a photo the small lime label needs its own dark backing */}
        <div className={image ? "rounded-full bg-deep/80 px-5 py-1.5" : ""}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <h1 className="mt-4 text-display font-semibold text-balance">{title}</h1>
        <p className={`mt-6 max-w-2xl text-lead text-balance text-mint ${left ? "md:max-w-md" : ""}`}>
          {lead}
        </p>
        {action && (
          <Button href={action.href} className="mt-8 text-shadow-none">
            {action.label}
          </Button>
        )}
      </div>

      {image?.note && (
        <p className="absolute right-4 bottom-3 text-xs text-mint/80">{image.note}</p>
      )}
    </section>
  );
}
