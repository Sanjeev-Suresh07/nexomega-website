import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";

// Shown for any address that does not exist. GitHub Pages uses it as 404.html.
export default function NotFound() {
  return (
    <section className="bg-brand-gradient">
      <div className="mx-auto flex min-h-[70svh] max-w-3xl flex-col items-center justify-center px-4 pt-32 pb-20 text-center">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="mt-4 text-title font-semibold">We could not find that page.</h1>
        <p className="mt-4 max-w-xl text-lead text-mint/85">
          The address may be wrong, or the page may have moved.
        </p>
        <Button href="/" className="mt-8">
          Back to home
        </Button>
      </div>
    </section>
  );
}
