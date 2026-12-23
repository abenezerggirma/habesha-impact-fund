import type { Metadata } from "next";
import { organization } from "@/content/organization";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use and charitable gift policies for Habesha Impact Fund.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <section className="border-b border-stone-deep/80 bg-alabaster pt-14 pb-14 md:pt-20 md:pb-16">
        <div className="container-wide">
          <p className="eyebrow">Legal & Governance</p>
          <h1 className="mt-3">Terms of Use</h1>
          <p className="lead mt-4 max-w-2xl">
            Terms governing use of the Habesha Impact Fund website and charitable contributions.
          </p>
        </div>
      </section>

      <div className="container-wide py-16 md:py-22">
        <div className="grid max-w-3xl gap-10">
          <section>
            <h2 className="!text-2xl">Organization Status</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Habesha Impact Fund is an approved U.S. 501(c)(3) tax-exempt public charity founded in
              the United States.
            </p>
          </section>

          <section>
            <h2 className="!text-2xl">Charitable Contributions & 100% Model</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              100% of public donations are allocated to humanitarian programs serving vulnerable
              communities in Ethiopia, while our Board of Directors covers administrative and
              platform expenses separately. Contributions are tax-deductible in the United States as
              permitted by law, and official tax receipts are issued for every gift.
            </p>
          </section>

          <section>
            <h2 className="!text-2xl">Program Designations</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Donors may express a preference for a specific humanitarian program—Feeding the
              Homeless & Poor, Sheltering Elders & the Poor, or Sponsoring Children, Elders &
              Widowed Mothers—or give to Where Most Needed. In accordance with U.S. 501(c)(3)
              charitable grantmaking standards, Habesha Impact Fund maintains variance oversight to
              ensure funds are deployed effectively through vetted local partners.
            </p>
          </section>

          <section>
            <h2 className="!text-2xl">Questions</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Questions regarding these terms may be directed to{" "}
              <a href={`mailto:${organization.generalEmail}`} className="link-underline">
                {organization.generalEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
