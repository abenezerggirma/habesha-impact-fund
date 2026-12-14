import type { Metadata } from "next";
import { DonationWidget } from "@/components/donations/donation-widget";
import { getAllShowcases } from "@/content/showcases";
import { organizationContent } from "@/content/organization";
import { Building2, CheckCircle2, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Make a 100% direct, tax-deductible 501(c)(3) donation to Habesha Impact Fund by credit card, or request corporate banking details at donation@habeshaimpact.org.",
  alternates: {
    canonical: "/donate",
  },
};

interface DonatePageProps {
  searchParams: Promise<{ focus?: string; project?: string }>;
}

export default async function DonatePage({ searchParams }: DonatePageProps) {
  const { focus, project } = await searchParams;
  const showcases = getAllShowcases();

  return (
    <div className="bg-[#f6f4ee]/60">
      <div className="v2-shell">
        <header className="mb-10 grid max-w-2xl gap-3">
          <span className="hv-eyebrow">
            U.S. 501(c)(3) Tax-Exempt · 100% Direct Impact
          </span>
          <h1 className="hv-display text-[clamp(36px,4.6vw,58px)]">
            Give with <em>complete confidence.</em>
          </h1>
          <p className="text-[16.5px] leading-relaxed text-[#2d3531]">
            Zero fees or costs are deducted from your contribution. Every dollar
            is tracked through approved nonprofit partners in Ethiopia, and you
            receive an official U.S. tax-deductible receipt.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Credit Card Giving */}
          <div className="lg:col-span-7">
            <DonationWidget
              showcases={showcases}
              initialFocusSlug={focus || project}
            />
          </div>

          {/* Right Column: Corporate / Bank Details & Donor Assurances */}
          <div className="grid gap-6 lg:col-span-5">
            <div
              id="corporate"
              className="rounded-2xl border border-[#1f4d36]/25 bg-[#0d1410] p-7 text-[#f4f7f3] shadow-sm"
            >
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d8c79c]">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>Corporate &amp; Institutional Giving</span>
              </div>

              <h2 className="hv-display mt-3 text-2xl text-white">
                Company Donations &amp; Bank Transfers
              </h2>

              <p className="mt-3 text-[14.5px] leading-relaxed text-white/80">
                For corporate donations, employer matching programs, foundation
                grants, or direct ACH/wire transfers, we provide official bank
                details and U.S. 501(c)(3) verification documents upon request.
              </p>

              <div className="mt-5 rounded-xl border border-white/15 bg-white/[0.06] p-4">
                <span className="block text-[11px] uppercase tracking-[0.18em] text-white/60">
                  Corporate &amp; Bank Inquiries
                </span>
                <a
                  href={`mailto:${organizationContent.contact.donationEmail}?subject=${encodeURIComponent(
                    "Corporate Donation / Bank Transfer Details Request"
                  )}`}
                  className="mt-1 inline-flex items-center gap-2 text-[15.5px] font-medium text-[#d8c79c] underline underline-offset-4 hover:text-white"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{organizationContent.contact.donationEmail}</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e6e2d6] bg-white p-7">
              <h3 className="hv-display text-xl text-[#0d1410]">
                Our Promise to Every Donor
              </h3>
              <ul className="mt-4 grid gap-3.5 text-[14px] leading-relaxed text-[#2d3531]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1f4d36]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>100% Reaches People in Need:</strong> No cost or fee
                    is deducted from your donation.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1f4d36]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Tax-Deductible Receipt:</strong> Approved by the
                    U.S. government under 501(c)(3) and compliant with all
                    federal and state regulations.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1f4d36]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Verified Impact &amp; Annual Reports:</strong>{" "}
                    Tracked through structured agreements with approved
                    Ethiopian nonprofits, with impact reports shared with donors
                    and published annually.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
