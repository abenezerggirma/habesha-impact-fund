import { OrganizationProfile } from "@/types";

export const organizationContent: OrganizationProfile = {
  name: "Habesha Impact Fund",
  legalName: "Habesha Impact Fund",
  origin: "Founded in the USA",
  legalStatus: "Approved U.S. 501(c)(3) Tax-Exempt Nonprofit Organization",
  taxId: process.env.NEXT_PUBLIC_ORGANIZATION_EIN || undefined,
  tagline: "Every dollar reaches people in need.",
  mission:
    "Habesha Impact Fund is a U.S.-founded 501(c)(3) nonprofit connecting compassionate donors with verified humanitarian relief and family self-reliance initiatives in Ethiopia.",
  boardGovernance:
    "Habesha Impact Fund is governed by an independent Board of Directors composed of highly accredited professionals. We operate in strict compliance with all U.S. federal and state nonprofit regulations, holding official U.S. 501(c)(3) and state tax-exempt approvals.",
  hundredPercentPromise:
    "100% of every donation goes directly to people in need. No administrative costs or platform fees are deducted from donor contributions.",
  taxDeductibilityNotice:
    "Habesha Impact Fund is an approved U.S. 501(c)(3) tax-exempt organization. Contributions are tax-deductible for U.S. donors to the fullest extent permitted by law, and official tax receipts are provided for every gift.",
  ethiopiaPartnershipModel:
    "We work exclusively with legally registered, approved nonprofit partners in Ethiopia under structured written agreements, milestone controls, and continuous follow-up—ensuring assistance reaches the designated recipients.",
  annualReportingCommitment:
    "Every contribution is tracked and verified. We report documented impact directly back to our donors and publish annual reports for complete public transparency.",
  accountabilitySteps: [
    {
      number: "01",
      title: "100% tax-deductible giving",
      body: "Give by credit card or corporate bank transfer. Zero fees or overhead are deducted from your donation—every dollar is dedicated to people in need, and you receive an official U.S. 501(c)(3) tax receipt.",
      aside: "0% fee deducted · U.S. 501(c)(3) receipt",
    },
    {
      number: "02",
      title: "Approved partners in Ethiopia",
      body: "Funds are deployed exclusively through vetted, legally approved nonprofits in Ethiopia under structured agreements, clear scope definitions, and continuous follow-up.",
      aside: "structured agreements · vetted local NGOs",
    },
    {
      number: "03",
      title: "Verified tracking & annual reports",
      body: "We verify that assistance reaches the designated beneficiaries, share clear impact updates directly with donors, and publish annual reports.",
      aside: "donor impact reports · annual reports",
    },
  ],
  contact: {
    donationEmail: "donation@habeshaimpact.org",
    generalEmail: "info@habeshaimpact.org",
    location: "United States",
  },
};
