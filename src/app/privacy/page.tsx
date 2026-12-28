import type { Metadata } from "next";
import { organization } from "@/content/organization";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Habesha Impact does with your information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="border-b border-stone-deep/80 bg-alabaster pt-14 pb-14 md:pt-20 md:pb-16">
        <div className="container-wide">
          <h1>Privacy policy</h1>
          <p className="lead mt-4 max-w-2xl">We respect the privacy of every donor and visitor.</p>
        </div>
      </section>

      <div className="container-wide py-16 md:py-22">
        <div className="grid max-w-3xl gap-10">
          <section>
            <h2 className="!text-2xl">What we collect</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Only what you give us when you donate, ask for a tax receipt or write to us. We never
              sell, rent or trade donor lists or personal information.
            </p>
          </section>

          <section>
            <h2 className="!text-2xl">How we use it</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              To process your gift, send your receipt and reply to you. We share only what is needed
              with the companies that process payments and send our messages.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              When you give online with your name, we show your name and gift on the project’s page.
              If you give anonymously, we show “Anonymous” instead. To remove your name later, write
              to us.
            </p>
          </section>

          <section>
            <h2 className="!text-2xl">Paying by card</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              When you pay online by card, you pay on our payment company’s secure page. Habesha
              Impact never stores your card number.
            </p>
          </section>

          <section>
            <h2 className="!text-2xl">Questions</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              To ask about privacy or your donor records, write to{" "}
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
