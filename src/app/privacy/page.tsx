import type { Metadata } from "next";
import { organization } from "@/content/organization";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Habesha Impact Fund protects donor and visitor privacy.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="border-b border-stone-deep/80 bg-alabaster pt-14 pb-14 md:pt-20 md:pb-16">
        <div className="container-wide">
          <p className="eyebrow">Legal & Donor Trust</p>
          <h1 className="mt-3">Privacy Policy</h1>
          <p className="lead mt-4 max-w-2xl">
            We respect the privacy of every donor, visitor, and humanitarian beneficiary.
          </p>
        </div>
      </section>

      <div className="container-wide py-16 md:py-22">
        <div className="grid max-w-3xl gap-10">
          <section>
            <h2 className="!text-2xl">Information We Collect</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              We collect only the contact and gift information you voluntarily provide when making a
              donation, requesting a 501(c)(3) tax receipt, or submitting an inquiry. We never sell,
              rent, or trade donor lists or personal information.
            </p>
          </section>

          <section>
            <h2 className="!text-2xl">Payment Security</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Online card transactions, when processed via hosted checkout providers, are handled
              directly by PCI-DSS compliant payment processors over encrypted HTTPS connections.
              Habesha Impact Fund never stores credit card numbers on its servers.
            </p>
          </section>

          <section>
            <h2 className="!text-2xl">Beneficiary Dignity & Privacy</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              To safeguard vulnerable children, widowed mothers, elders, and unhoused individuals in
              Ethiopia, we obscure faces or withhold full names where public identification could
              compromise personal dignity or safety.
            </p>
          </section>

          <section>
            <h2 className="!text-2xl">Contact</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              For privacy questions or donor record requests, write to{" "}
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
