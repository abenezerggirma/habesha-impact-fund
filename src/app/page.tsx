import { HomeHero } from "@/components/v2/home-hero";
import { TrustBand } from "@/components/v2/trust-band";
import { ShowcaseTiles } from "@/components/v2/showcase-tiles";
import { HowWeWork } from "@/components/v2/how-we-work";
import { FinalCta } from "@/components/v2/final-cta";

export default function HomePage() {
  return (
    <div>
      <HomeHero />
      <TrustBand />
      <div className="hv-divider" aria-hidden="true" />
      <ShowcaseTiles />
      <div className="hv-divider" aria-hidden="true" />
      <HowWeWork />
      <FinalCta />
    </div>
  );
}
