import { OrganizationProfile } from "@/types";

export const organizationContent: OrganizationProfile = {
  name: "Habesha Impact Fund",
  legalName: "Habesha Impact Fund",
  legalJurisdiction: "State of California, United States",
  organizationType: "California Nonprofit Public Benefit Corporation",
  irs501c3Verified: process.env.NEXT_PUBLIC_IRS_501C3_VERIFIED === "true",
  taxId: process.env.NEXT_PUBLIC_ORGANIZATION_EIN || undefined,
  taxStatusNotice:
    "Habesha Impact Fund is incorporated in the State of California as a nonprofit public benefit corporation dedicated to educational infrastructure, youth support, and community development initiatives.",
  tagline: "Together, We Can Create Lasting Impact.",
  mission:
    "To support charitable initiatives benefiting underserved communities—particularly in Ethiopia and within the broader diaspora—through thoughtful fundraising, transparent partnerships, and sustained community engagement.",
  vision:
    "A world where every child and community has access to safe learning environments, essential resources, and opportunities to thrive with dignity and self-reliance.",
  description:
    "Habesha Impact Fund connects donors, institutional partners, and members of the Ethiopian and Habesha diaspora with structured, accountable charitable programs focused on education, child well-being, and community resilience.",
  story: [
    "Habesha Impact Fund was established in California as a nonprofit public benefit corporation rooted in a shared commitment to service, educational access, and long-term community uplift.",
    "Across the Ethiopian and Habesha diaspora, individuals, families, and professionals share a deep commitment to giving back to underserved communities through a transparent, well-governed foundation that connects collective generosity with clearly defined charitable programs.",
    "Our organization bridges that commitment with structured execution: prioritizing careful project selection, responsible stewardship of funds, clear documentation of project milestones, and transparent reporting at every stage.",
  ],
  approach: [
    {
      title: "Community-Centered Selection",
      description:
        "We focus on practical initiatives identified in collaboration with local educators, community leaders, and qualified charitable partners on the ground.",
    },
    {
      title: "Phased & Accountable Funding",
      description:
        "Programs are structured around clear budgets, defined scopes, and verifiable milestones as funds are committed and disbursed.",
    },
    {
      title: "Transparent Reporting",
      description:
        "We provide clear visibility into project budgets, implementation phases, and documented field updates from inception through completion.",
    },
    {
      title: "Diaspora & Institutional Engagement",
      description:
        "We unite individual donors, workplace giving programs, volunteers, and community advocates to mobilize resources for lasting educational and social impact.",
    },
  ],
  values: [
    {
      title: "Compassion",
      description:
        "We center empathy, human dignity, and care for underserved children and families in every initiative we design.",
      iconName: "Heart",
    },
    {
      title: "Integrity",
      description:
        "We uphold rigorous ethical standards, truthful representation, and faithful stewardship of community trust.",
      iconName: "ShieldCheck",
    },
    {
      title: "Transparency",
      description:
        "We commit to clear visibility into campaign status, project budgets, partner roles, and progress updates.",
      iconName: "Eye",
    },
    {
      title: "Community",
      description:
        "We believe lasting change grows from collective action—uniting the Habesha diaspora, local communities, and philanthropic allies.",
      iconName: "Users",
    },
    {
      title: "Sustainability",
      description:
        "We prioritize durable educational infrastructure and programs that strengthen local capacity over the long term.",
      iconName: "Sprout",
    },
  ],
  governanceStatement:
    "Habesha Impact Fund operates as a California nonprofit public benefit corporation governed by a Board of Directors dedicated to fiduciary oversight, conflict-of-interest compliance, and mission alignment.",
  transparencyCommitment:
    "We are committed to high standards of nonprofit stewardship. Every program is structured with a clear budget allocation framework, defined implementation milestones, and direct accountability to our supporters and institutional partners.",
  contact: {
    email: "info@habeshaimpact.org",
    generalInquiriesEmail: "info@habeshaimpact.org",
    partnershipsEmail: "partnerships@habeshaimpact.org",
    location: "California, United States",
    mailingAddressNote:
      "Official corporate correspondence, institutional grant inquiries, and partnership requests may be directed through our contact channels below.",
  },
  socialMedia: {},
};
