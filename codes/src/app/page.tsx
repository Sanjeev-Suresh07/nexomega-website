import ComplianceBadges from "@/components/sections/ComplianceBadges";
import CtaBanner from "@/components/sections/CtaBanner";
import Hero from "@/components/sections/Hero";
import LandlordFeature from "@/components/sections/LandlordFeature";
import Services from "@/components/sections/Services";
import SpacesPreview from "@/components/sections/SpacesPreview";

// Section order follows the approved wireframe (see /wireframes).
export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <SpacesPreview />
      <ComplianceBadges />
      <LandlordFeature />
      <CtaBanner
        title="Come and see it"
        text="Ask us about co-living, co-working or listing your property."
        action="Enquire now"
      />
    </>
  );
}
