import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Habesha Impact Fund outlining donor privacy, data minimization, and security practices.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="v2-shell-narrow">
      <span className="hv-eyebrow">Legal · Donor Privacy</span>
      <h1 className="hv-display mt-3 text-4xl sm:text-5xl">Privacy Policy</h1>
      <p className="mt-2 text-sm text-[#6b736e]">
        Habesha Impact Fund · Founded in the USA · 501(c)(3) Nonprofit
      </p>

      <div className="mt-8 grid gap-6 rounded-2xl border border-[#e6e2d6] bg-white p-6 text-[14.5px] leading-relaxed text-[#2d3531] sm:p-8">
        <section className="grid gap-2">
          <h2 className="hv-display text-xl text-[#0d1410]">
            1. Commitment to Donor Privacy
          </h2>
          <p>
            Habesha Impact Fund, a U.S. 501(c)(3) tax-exempt nonprofit
            organization, respects the privacy of every donor, corporate
            partner, and visitor. We practice strict data minimization and
            collect only the information you voluntarily share when making a
            contribution or contacting our team.
          </p>
        </section>

        <section className="grid gap-2">
          <h2 className="hv-display text-xl text-[#0d1410]">
            2. Information &amp; Payment Security
          </h2>
          <p>
            Credit card donations are processed exclusively through PCI-compliant
            payment processors—we never store card numbers on our servers. We
            never sell, rent, or trade donor names or email addresses with third
            parties.
          </p>
        </section>

        <section className="grid gap-2">
          <h2 className="hv-display text-xl text-[#0d1410]">3. Contact</h2>
          <p>
            For privacy or donor record inquiries, contact{" "}
            <a
              href="mailto:info@habeshaimpact.org"
              className="font-medium text-[#1f4d36] underline underline-offset-4"
            >
              info@habeshaimpact.org
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
