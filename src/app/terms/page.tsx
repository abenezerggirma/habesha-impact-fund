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
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-serif text-3xl font-bold text-[#102A43] sm:text-4xl">
        Terms of Use
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Effective Date: November 2026 • Habesha Impact Fund
      </p>

      <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-[#243746] sm:p-8">
        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[#102A43]">
            1. Organizational Purpose
          </h2>
          <p>
            The Habesha Impact Fund website provides information regarding our mission, governance,
            and charitable initiatives supporting education, youth well-being, and community
            development.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[#102A43]">
            2. Contributions & Third-Party Platforms
          </h2>
          <p>
            Contributions made through external payment links or workplace giving portals are
            processed by those respective platforms in accordance with their terms and security
            standards.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[#102A43]">
            3. Intellectual Property & Acceptable Use
          </h2>
          <p>
            All original text, branding, and visual materials on this website are the property of
            Habesha Impact Fund. Visitors agree not to misuse forms, attempt automated scraping, or
            interfere with site security.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[#102A43]">
            4. Governing Law
          </h2>
          <p>
            These Terms of Use are governed by the laws of the State of California, where Habesha
            Impact Fund is incorporated as a nonprofit public benefit corporation.
          </p>
        </section>
      </div>
    </div>
  );
}
