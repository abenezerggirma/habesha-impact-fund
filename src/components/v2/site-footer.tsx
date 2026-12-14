import Link from "next/link";
import { BrandMark } from "@/components/v2/brand-mark";
import { organizationContent } from "@/content/organization";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="hv-footer">
      <div className="hv-footer-inner">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="grid max-w-md gap-4 md:col-span-6">
            <BrandMark size="lg" tone="hollow" className="text-[#f4f7f3]" />
            <p className="text-[14.5px] leading-relaxed text-white/75">
              {organizationContent.origin} ·{" "}
              {organizationContent.legalStatus}. 100% of every contribution goes
              directly to people in need, with 0% fees deducted and official
              tax-deductible receipts issued to donors.
            </p>
            <div className="pt-1 text-[13.5px] text-white/70">
              <span>Donations &amp; Corporate Giving: </span>
              <a
                href={`mailto:${organizationContent.contact.donationEmail}`}
                className="font-medium text-[#d8c79c] underline underline-offset-4 hover:text-white"
              >
                {organizationContent.contact.donationEmail}
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-4 text-[11.5px] font-medium uppercase tracking-[0.22em] text-white/50">
              Navigate
            </h4>
            <ul className="grid gap-2.5 text-[14.5px]">
              <li>
                <Link
                  href="/"
                  className="text-white/85 transition-colors hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-white/85 transition-colors hover:text-white"
                >
                  About &amp; How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/#showcases"
                  className="text-white/85 transition-colors hover:text-white"
                >
                  Initial Showcases
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-white/85 transition-colors hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-4 text-[11.5px] font-medium uppercase tracking-[0.22em] text-white/50">
              Give &amp; Verify
            </h4>
            <ul className="grid gap-2.5 text-[14.5px]">
              <li>
                <Link
                  href="/donate"
                  className="font-medium text-[#d8c79c] transition-colors hover:text-white"
                >
                  Donate by Credit Card
                </Link>
              </li>
              <li>
                <Link
                  href="/donate#corporate"
                  className="text-white/85 transition-colors hover:text-white"
                >
                  Corporate &amp; Bank Giving
                </Link>
              </li>
              <li>
                <Link
                  href="/about#accountability"
                  className="text-white/85 transition-colors hover:text-white"
                >
                  Annual Reports &amp; Tracking
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="my-12 h-px bg-white/12" aria-hidden="true" />

        <div className="flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-white/55">
          <span>
            &copy; {year} {organizationContent.legalName} ·{" "}
            <em className="font-serif italic text-white/75">
              Founded in the USA · 501(c)(3) Nonprofit
            </em>
          </span>
          <nav aria-label="Legal links" className="flex gap-5">
            <Link
              href="/privacy"
              className="text-white/70 transition-colors hover:text-white"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-white/70 transition-colors hover:text-white"
            >
              Terms
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
