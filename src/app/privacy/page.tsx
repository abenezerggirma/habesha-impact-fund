import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Habesha Impact Fund outlining data minimization, security practices, and donor privacy.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-serif text-3xl font-bold text-[#102A43] sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Effective Date: November 2026 • Habesha Impact Fund
      </p>

      <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-[#243746] sm:p-8">
        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[#102A43]">
            1. Overview & Commitment to Donor Privacy
          </h2>
          <p>
            Habesha Impact Fund (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;the
            Organization&rdquo;), a California nonprofit public benefit corporation, respects the
            privacy of every visitor, supporter, and community partner. We practice strict data
            minimization and collect only the information you voluntarily provide when contacting
            us or participating in our programs.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[#102A43]">
            2. Information We Collect
          </h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong>Contact & Partnership Inquiries:</strong> When you contact us, we process your
              name, email address, inquiry category, subject, and message content solely to respond
              to your request.
            </li>
            <li>
              <strong>Payment Security:</strong> We do not collect, process, or store credit card
              numbers, bank account details, or payment credentials directly on this website. Online
              contributions and workplace giving disbursements are processed through verified
              third-party payment and philanthropic platforms.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[#102A43]">
            3. How We Use & Protect Information
          </h2>
          <p>
            We never sell, rent, or trade supporter email addresses or personal information to
            third parties. We apply industry-standard security headers, input validation, and rate
            limiting to protect our digital properties.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[#102A43]">
            4. Contact Us
          </h2>
          <p>
            For questions regarding this Privacy Policy or your personal information, please
            contact{" "}
            <a
              href="mailto:info@habeshaimpact.org"
              className="font-semibold text-[#16856A] underline"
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
