import HeroVisual from "@/components/3d/HeroVisual";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";

// Phone: text first, 3D room below. Wider screens: side by side.
export default function Hero() {
  return (
    <section className="bg-brand-gradient relative overflow-hidden">
      <div className="mx-auto grid min-h-[100svh] max-w-7xl content-center items-center gap-6 px-4 pt-28 pb-10 md:grid-cols-[5fr_6fr]">
        <div className="text-center md:text-left">
          <Eyebrow>Redefining urban living &amp; working in Dubai</Eyebrow>
          <h1 className="mt-4 text-display font-semibold">
            Live. Work. <span className="text-lime">Belong.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lead text-mint/90 md:mx-0">
            Co-living, co-working and vacation-home management under one
            seamless ecosystem.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center md:justify-start">
            <Button href="/co-work#request">Book a co-work desk</Button>
            <Button href="/co-live" variant="outline">
              Explore co-living
            </Button>
          </div>
        </div>

        <HeroVisual className="h-[22rem] w-full sm:h-[28rem] md:h-[min(70svh,40rem)]" />
      </div>
    </section>
  );
}
