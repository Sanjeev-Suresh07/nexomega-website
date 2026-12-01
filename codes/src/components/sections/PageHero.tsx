import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lead: string;
  action?: { label: string; href: string };
};

// Opening block shared by the inner pages.
export default function PageHero({ eyebrow, title, lead, action }: PageHeroProps) {
  return (
    <section className="bg-brand-gradient">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pt-40 pb-20 text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 text-display font-semibold">{title}</h1>
        <p className="mt-6 max-w-2xl text-lead text-mint/90">{lead}</p>
        {action && (
          <Button href={action.href} className="mt-8">
            {action.label}
          </Button>
        )}
      </div>
    </section>
  );
}
