import type { Metadata } from "next";
import { organization } from "@/content/organization";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms for using this website and giving to Habesha Impact.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <section className="border-b border-stone-deep/80 bg-alabaster pt-14 pb-14 md:pt-20 md:pb-16">
        <div className="container-wide">
          <h1>Terms of use</h1>
          <p className="lead mt-4 max-w-2xl">
            The terms for using this website and giving to Habesha Impact.
          </p>
        </div>
      </section>

      <div className="container-wide py-16 md:py-22">
        <div className="grid max-w-3xl gap-10">
          <section>
            <h2 className="!text-2xl">Who we are</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              {organization.legalName} is a U.S. 501(c)(3) tax-exempt public charity, founded in the
              United States.
            </p>
          </section>

          <section>
            <h2 className="!text-2xl">Your gift</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              100% of your donation goes to our projects for people in need in Ethiopia. Our Board
              pays the platform fees and other business expenses. Your gift is tax-deductible in the
              United States as the law allows. Tax receipt available for every gift.
            </p>
          </section>

          <section>
            <h2 className="!text-2xl">Choosing a project</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              You can choose a project or give to the General Fund, which we use where it’s needed
              most. In line with U.S. 501(c)(3) standards, Habesha Impact keeps the final say over
              how gifts are used, so they go where they do the most good.
            </p>
          </section>

          <section>
            <h2 className="!text-2xl">Questions</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              To ask about these terms, write to{" "}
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
