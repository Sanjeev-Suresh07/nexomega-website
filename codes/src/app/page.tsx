import HeroScene from "@/components/3d/HeroScene";
import Button from "@/components/ui/Button";

export default function HomePage() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-24 text-center">
      <div className="absolute inset-0 -z-10">
        <HeroScene />
      </div>

      <p className="mb-4 text-sm uppercase tracking-[0.3em] text-lime">
        Redefining urban living &amp; working in Dubai
      </p>
      <h1 className="max-w-3xl text-5xl font-semibold leading-tight md:text-7xl">
        Live. Work. <span className="text-lime">Belong.</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-mint/80">
        Co-living, co-working and vacation-home management under one seamless
        ecosystem.
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Button href="/co-work">Book a co-work desk</Button>
        <Button href="/co-live" variant="outline">
          Explore co-living
        </Button>
      </div>
    </section>
  );
}
