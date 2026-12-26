import type { Metadata } from "next";
import Link from "next/link";
import { HeartHandshake } from "lucide-react";
import { organization } from "@/content/organization";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false },
};

interface ThankYouPageProps {
  searchParams: Promise<{ gift?: string; text?: string }>;
}

export default async function ThankYouPage({ searchParams }: ThankYouPageProps) {
  const { gift, text } = await searchParams;
  return (
    <section className="bg-gradient-to-b from-alabaster to-canvas py-20 md:py-32">
      <div className="container-wide max-w-2xl text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-light bg-gold-tint text-gold-deep">
          <HeartHandshake className="h-7 w-7" aria-hidden="true" />
        </span>
        <h1 className="mt-6">Thank you for touching a life.</h1>
        <p className="lead mx-auto mt-4">
          Your gift will help someone back home{gift === "monthly" ? " every month" : ""}.
        </p>
        {/* Stripe can't send texts, so a person sends them. */}
        {text === "yes" ? (
          <p className="mt-4 font-semibold text-ink">We’ll text you ourselves within 2 days.</p>
        ) : null}
        <div className="mt-8 flex justify-center">
          <Link href="/transparency" className="btn-primary">
            Follow your gift
          </Link>
        </div>
        <p className="mt-8 text-sm text-muted">
          Questions? Write to{" "}
          <a href={`mailto:${organization.donationEmail}`} className="font-semibold underline">
            {organization.donationEmail}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
