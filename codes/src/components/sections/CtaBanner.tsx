import Button from "@/components/ui/Button";

type CtaBannerProps = {
  title: string;
  text: string;
  action: string;
  href?: string;
};

// Closing call to action, reused across pages.
export default function CtaBanner({ title, text, action, href = "/contact" }: CtaBannerProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-section">
      <div className="bg-brand-gradient flex flex-col items-center rounded-card border border-mint/15 px-6 py-16 text-center">
        <h2 className="text-title font-semibold">{title}</h2>
        <p className="mt-4 max-w-xl text-lead text-mint/85">{text}</p>
        <Button href={href} className="mt-8">
          {action}
        </Button>
      </div>
    </section>
  );
}
