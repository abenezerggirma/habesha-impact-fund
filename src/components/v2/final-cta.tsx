import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/v2/reveal";

export function FinalCta() {
  return (
    <section className="hv-cta" aria-label="Make a tax-deductible contribution">
      <div className="hv-cta-img-wrap">
        <Image
          src="/home/cta-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="hv-cta-img"
        />
        <div aria-hidden="true" className="hv-cta-shade" />
      </div>

      <div className="hv-cta-inner">
        <Reveal as="span" className="hv-eyebrow hv-cta-eyebrow hv-reveal">
          U.S. 501(c)(3) Nonprofit
        </Reveal>

        <Reveal as="h2" className="hv-display hv-cta-title">
          <span
            className="hv-line"
            style={{ ["--hv-line-delay" as never]: "60ms" }}
          >
            <span>Stand with a family</span>
          </span>
          <span
            className="hv-line"
            style={{ ["--hv-line-delay" as never]: "180ms" }}
          >
            <span>
              <em>in dignity,</em> today.
            </span>
          </span>
        </Reveal>

        <Reveal as="p" className="hv-cta-sub hv-reveal" delay={140}>
          Every donation is tracked, verified through approved nonprofit
          partners in Ethiopia, and reported back to donors — with official U.S.
          tax-deductible receipts and published annual reports.
        </Reveal>

        <Reveal as="div" className="hv-cta-actions hv-reveal" delay={200}>
          <Link href="/donate" className="hv-btn-primary hv-cta-btn">
            <span>Donate by credit card</span>
            <span aria-hidden="true" className="hv-arrow">
              →
            </span>
          </Link>
          <Link href="/donate#corporate" className="hv-cta-secondary">
            <span>Corporate &amp; bank giving</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>

        <Reveal as="p" className="hv-cta-fee hv-reveal" delay={260}>
          <span className="hv-cta-fee-num">0%</span>
          <span className="hv-cta-fee-label">
            fees deducted from donations, ever
          </span>
        </Reveal>
      </div>
    </section>
  );
}
