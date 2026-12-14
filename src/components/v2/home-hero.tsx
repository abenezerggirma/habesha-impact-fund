import Image from "next/image";
import Link from "next/link";
import { MouseParallax } from "@/components/v2/mouse-parallax";

export function HomeHero() {
  return (
    <section className="hv-hero" aria-label="Habesha Impact Fund Hero">
      <div className="hv-hero-img-wrap">
        <Image
          src="/home/hero-elder.jpg"
          alt="An elder in a traditional white shawl photographed in warm natural light"
          fill
          priority
          sizes="100vw"
          className="hv-hero-img"
        />
        <div aria-hidden="true" className="hv-hero-vignette" />
      </div>

      <div className="hv-hero-overline" aria-hidden="true">
        <span>
          FOUNDED IN THE USA <em>· 501(c)(3)</em>
        </span>
        <span>verified humanitarian impact in Ethiopia</span>
      </div>

      <MouseParallax range={5} className="hv-hero-glass-anchor">
        <div className="hv-glass hv-hero-glass">
          <div className="hv-hero-chip">
            <span className="hv-chip-dot" aria-hidden="true" />
            <span>U.S. 501(c)(3) Approved · Tax-Deductible</span>
          </div>

          <h1 className="hv-display hv-hero-headline">
            <span className="hv-h-line">
              <span>Every dollar reaches</span>
            </span>
            <span className="hv-h-line">
              <span>
                <em>people in need.</em>
              </span>
            </span>
          </h1>

          <p className="hv-hero-sub">
            Founded in the USA and governed by an accredited Board of Directors.
            We partner with approved nonprofits in Ethiopia so{" "}
            <strong>100% of your donation</strong> goes directly to those who
            need it — <strong>0% fees deducted.</strong>
          </p>

          <div className="hv-hero-actions">
            <Link href="/donate" className="hv-btn-primary">
              <span>Donate now</span>
              <span aria-hidden="true" className="hv-arrow">
                →
              </span>
            </Link>
            <Link href="/about" className="hv-btn-ghost">
              <span>How we verify impact</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </MouseParallax>
    </section>
  );
}
