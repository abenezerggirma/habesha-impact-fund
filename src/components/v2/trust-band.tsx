import { Reveal } from "@/components/v2/reveal";

const PILLARS = [
  {
    stat: "100%",
    title: "Direct to people in need",
    body: "No administrative costs or platform fees are deducted from donations. Every dollar serves families on the ground.",
  },
  {
    stat: "501(c)(3)",
    title: "U.S. tax-deductible",
    body: "Approved by U.S. federal and state authorities. Donors receive official tax-deductible receipts for every gift.",
  },
  {
    stat: "Verified",
    title: "Tracked & reported",
    body: "Delivered through approved Ethiopian nonprofits under formal agreements, continuous follow-up, and annual reports.",
  },
];

export function TrustBand() {
  return (
    <section
      aria-label="Accountability highlights"
      className="border-b border-[#e6e2d6] bg-[#f6f4ee] px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="mx-auto grid max-w-[1320px] gap-8 md:grid-cols-3 md:gap-12">
        {PILLARS.map((item, idx) => (
          <Reveal
            key={item.stat}
            as="div"
            className="hv-reveal grid gap-2"
            delay={idx * 100}
          >
            <div className="flex items-baseline gap-3">
              <span className="hv-display text-[32px] font-medium text-[#1f4d36] sm:text-[38px]">
                {item.stat}
              </span>
              <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#0d1410]">
                {item.title}
              </span>
            </div>
            <p className="max-w-[42ch] text-[14.5px] leading-relaxed text-[#2d3531]">
              {item.body}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
