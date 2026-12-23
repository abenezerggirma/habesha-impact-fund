export const organization = {
  name: "Habesha Impact Fund",
  legalName: "Habesha Impact Fund",
  legalStatus: "Approved U.S. 501(c)(3) Public Charity",
  origin: "Founded in the United States",
  ein: (process.env.NEXT_PUBLIC_ORGANIZATION_EIN || "").trim(),
  donationEmail: "donation@habeshaimpact.org",
  generalEmail: "info@habeshaimpact.org",
  promiseHeadline: "100% of your donation goes directly to food, shelter, and survival.",
  promiseSummary:
    "Our Board of Directors privately covers administrative overhead, filings, banking, and payment processing fees—so every public dollar goes straight to feeding the hungry, sheltering frail elders, and keeping vulnerable families off the street in Ethiopia.",
  taxNotice:
    "Habesha Impact Fund is a registered U.S. 501(c)(3) tax-exempt nonprofit organization. Contributions are tax-deductible in the United States to the fullest extent permitted by law, and official tax receipts are issued for every gift.",
};

export const stewardshipPillars = [
  {
    number: "01",
    title: "100% Direct-to-Program Allocation",
    summary:
      "Public donations are ring-fenced strictly for humanitarian programs—hot meals, safe elder housing, and monthly basic-needs sponsorship. Board contributions cover operational expenses separately.",
    tag: "Zero overhead deducted from public gifts",
  },
  {
    number: "02",
    title: "Vetted Ethiopian Implementing Partners",
    summary:
      "Funds are deployed exclusively through legally registered local nonprofit partners in Ethiopia under written grant agreements, defined scopes of work, and milestone verification.",
    tag: "Registered local NGOs & written controls",
  },
  {
    number: "03",
    title: "Receipts, Field Proof & Family Privacy",
    summary:
      "Every program is backed by market receipts, visual field proof, and partner reporting—while blurring faces when needed to protect the privacy and safety of children, widowed mothers, and elders.",
    tag: "Receipt-backed & privacy-protected",
  },
] as const;

export const boardCoveredExpenses = [
  "Payment processing and credit card platform fees",
  "U.S. banking, wire transfer, and compliance costs",
  "Federal IRS Form 990 and state charitable filings",
  "Website hosting, domain, and digital infrastructure",
] as const;

export const donorFundedWork = [
  "Fresh ingredients, clean water, and daily hot meal preparation",
  "Roofing, masonry, doors, walls, and clean bedding for elder shelter restoration",
  "Monthly food parcels, rent continuity, health checkups, and school essentials",
  "Direct local delivery to unhoused neighbors, elders, widowed mothers, and children",
] as const;
