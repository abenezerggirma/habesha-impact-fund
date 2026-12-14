import { Reveal } from "@/components/v2/reveal";
import { organizationContent } from "@/content/organization";

export function HowWeWork() {
  return (
    <section
      id="accountability"
      className="hv-how"
      aria-label="How donations are verified and tracked"
    >
      <div className="hv-how-inner">
        <header className="hv-how-head">
          <Reveal as="span" className="hv-eyebrow hv-reveal">
            Governance &amp; verification · three commitments
          </Reveal>
          <Reveal as="h2" className="hv-display hv-how-title">
            <span
              className="hv-line"
              style={{ ["--hv-line-delay" as never]: "60ms" }}
            >
              <span>Tracked from your hands</span>
            </span>
            <span
              className="hv-line"
              style={{ ["--hv-line-delay" as never]: "180ms" }}
            >
              <span>
                to <em>the people served.</em>
              </span>
            </span>
          </Reveal>
          <Reveal as="p" className="hv-how-lede hv-reveal" delay={120}>
            {organizationContent.boardGovernance}
          </Reveal>
        </header>

        <ol className="hv-how-list">
          {organizationContent.accountabilitySteps.map((step, i) => (
            <Reveal
              key={step.number}
              as="li"
              className="hv-how-item hv-reveal"
              delay={i * 120}
            >
              <span className="hv-how-num hv-num">{step.number}</span>
              <div className="hv-how-row">
                <h3 className="hv-how-step-title hv-display">{step.title}</h3>
                <p className="hv-how-body">{step.body}</p>
                <p className="hv-how-aside">
                  <span className="hv-how-aside-mark" aria-hidden="true" />
                  <span>{step.aside}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
