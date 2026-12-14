import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use for the Habesha Impact Fund website.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsOfUsePage() {
  return (
    <div className="v2-shell-narrow">
      <span className="hv-eyebrow">Legal · Website Terms</span>
      <h1 className="hv-display mt-3 text-4xl sm:text-5xl">Terms of Use</h1>
      <p className="mt-2 text-sm text-[#6b736e]">
        Habesha Impact Fund · Founded in the USA · 501(c)(3) Nonprofit
      </p>

      <div className="mt-8 grid gap-6 rounded-2xl border border-[#e6e2d6] bg-white p-6 text-[14.5px] leading-relaxed text-[#2d3531] sm:p-8">
        <section className="grid gap-2">
          <h2 className="hv-display text-xl text-[#0d1410]">
            1. Organization Overview
          </h2>
          <p>
            Habesha Impact Fund is a U.S.-founded 501(c)(3) tax-exempt nonprofit
            organization operating in compliance with applicable U.S. federal
            and state regulations.
          </p>
        </section>

        <section className="grid gap-2">
          <h2 className="hv-display text-xl text-[#0d1410]">
            2. Contributions &amp; Tax Receipts
          </h2>
          <p>
            100% of donor contributions are dedicated to charitable assistance
            delivered through vetted nonprofit partners in Ethiopia. Official
            U.S. 501(c)(3) tax-deductible receipts are provided to donors in
            accordance with IRS guidelines.
          </p>
        </section>

        <section className="grid gap-2">
          <h2 className="hv-display text-xl text-[#0d1410]">
            3. Acceptable Use &amp; Governing Law
          </h2>
          <p>
            All original text and branding on this website belong to Habesha
            Impact Fund. Visitors agree not to misuse forms or interfere with
            site security. These Terms are governed by applicable laws of the
            United States.
          </p>
        </section>
      </div>
    </div>
  );
}
