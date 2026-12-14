import type { Metadata } from "next";
import {
  Fraunces,
  Schibsted_Grotesk,
  JetBrains_Mono,
  Noto_Serif_Ethiopic,
} from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/components/v2/site-nav";
import { SiteFooter } from "@/components/v2/site-footer";
import { siteConfig } from "@/config/site";
import { organizationContent } from "@/content/organization";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Schibsted_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const eth = Noto_Serif_Ethiopic({
  variable: "--font-eth",
  subsets: ["ethiopic", "latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Habesha Impact Fund",
    "US 501(c)(3) nonprofit",
    "Ethiopia humanitarian relief",
    "100% direct donation impact",
    "Habesha diaspora philanthropy",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/og-cover.svg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ["/images/og-cover.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: organizationContent.name,
    legalName: organizationContent.legalName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logos/habesha-impact-fund-mark.svg`,
    description: organizationContent.mission,
    nonprofitStatus: "Nonprofit501c3",
    foundingLocation: {
      "@type": "Country",
      name: "United States",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: organizationContent.contact.donationEmail,
      contactType: "Donor Relations & Corporate Giving",
    },
  };

  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} ${eth.variable} antialiased`}
    >
      <body className="home-v2 flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#1f4d36] focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteNav />
        <main id="main-content" className="flex flex-1 flex-col">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
