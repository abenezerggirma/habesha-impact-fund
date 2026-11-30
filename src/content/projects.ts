import { Project } from "@/types";

export const projectsContent: Project[] = [
  {
    id: "proj-sponsor-a-child",
    slug: "sponsor-a-child",
    title: "Sponsor a Child",
    shortDescription:
      "Supporting vulnerable, orphaned, and displaced children in Ethiopia with essential nutrition, clothing, healthcare, and school supplies so they can thrive within family care.",
    description:
      "Inspired by community-rooted child sponsorship models, our Sponsor a Child program provides sustained financial, educational, and basic-needs support for children in Ethiopia who have lost parents or face severe economic hardship. Rather than separating children from their communities, this initiative empowers extended family members and guardians to keep children safely at home and enrolled in school.",
    category: "Children and Youth",
    location: "Ethiopia (Underserved Urban & Rural Communities)",
    goal: 25000,
    verifiedAmountRaised: null,
    status: "Fundraising",
    publicationStatus: "published",
    isFeatured: true,
    coverImage: {
      src: "/images/projects/sponsor-a-child.svg",
      alt: "Sponsor a Child program illustration depicting family care, education, and child well-being",
      caption:
        "Sponsor a Child: Keeping vulnerable children in school and supported within caring family homes.",
      width: 1200,
      height: 800,
    },
    galleryImages: [
      {
        src: "/images/projects/sponsor-a-child.svg",
        alt: "Child sponsorship and family guardian support overview",
        caption:
          "Holistic child sponsorship covering nutrition, school enrollment, and guardian household stability.",
        width: 1200,
        height: 800,
      },
      {
        src: "/images/projects/supporting-children.svg",
        alt: "Educational kits, books, and learning supplies for sponsored students",
        caption:
          "School uniforms, notebooks, and foundational educational materials for sponsored children.",
        width: 1200,
        height: 800,
      },
    ],
    problemStatement:
      "Across underserved regions of Ethiopia, children who have lost one or both parents or whose families face displacement and extreme poverty are at high risk of dropping out of school, experiencing malnutrition, and losing stable family care.",
    proposedSolution:
      "Provide structured, recurring household and educational support delivered through vetted local community partners directly to the child's guardian—covering food staples, school uniforms, books, and basic medical care so the child remains safely in school.",
    beneficiaries:
      "Orphaned, displaced, and economically vulnerable children in Ethiopia living with extended family members or single-parent guardians.",
    projectGoals: [
      "Provide consistent monthly food, clothing, and basic healthcare support for sponsored children.",
      "Cover school uniforms, notebooks, stationery, and educational expenses to ensure uninterrupted school attendance.",
      "Support extended family guardians directly through accountable local partner disbursements.",
      "Maintain transparent progress tracking and annual educational updates for supporters.",
    ],
    transparencyNotes:
      "Sponsorship and program funds are batched and disbursed through vetted local partners directly to guardian households and school supply coordinators, with documented verification at every distribution cycle.",
    implementationPartner: "Local Child Welfare & Community Stewards",
    fundAllocation: [
      {
        category: "Direct Guardian & Child Living Support (Food & Basic Needs)",
        percentage: 55,
        description:
          "Monthly nutritional staples, household necessities, and clothing for the sponsored child.",
      },
      {
        category: "School Enrollment, Uniforms & Learning Supplies",
        percentage: 25,
        description:
          "School uniforms, shoes, backpacks, exercise books, and instructional materials.",
      },
      {
        category: "Basic Healthcare & Hygiene Support",
        percentage: 10,
        description:
          "Essential medical checkups, medication, and personal hygiene supplies.",
      },
      {
        category: "Local Partner Coordination & Verification",
        percentage: 10,
        description:
          "Family intake verification, guardian account transfers, and well-being follow-ups.",
      },
    ],
    donationLink: process.env.NEXT_PUBLIC_DONATION_CHILDREN_URL || "",
    updates: [
      {
        id: "upd-sponsor-child-01",
        projectId: "proj-sponsor-a-child",
        date: "2026-11-15",
        title: "Sponsor a Child Program Framework Established",
        content:
          "Habesha Impact Fund has structured the $25,000 Sponsor a Child initiative to provide holistic nutrition, school readiness, and guardian support for vulnerable children across underserved Ethiopian communities.",
      },
    ],
  },
  {
    id: "proj-homeless-street-outreach",
    slug: "homeless-street-outreach",
    title: "Homeless Street Outreach & Dignity Program",
    shortDescription:
      "Restoring dignity to unhoused individuals living on the streets through mobile hygiene and cleanup, fresh clothing, hot meals, and compassionate care.",
    description:
      "Our Homeless Street Outreach & Dignity Program brings immediate, compassionate care to vulnerable individuals living on the streets in Ethiopia. Through organized street outreach events, our teams and local volunteers provide mobile washing and grooming services, haircuts, clean clothing and shoes, nourishing hot meals, and basic medical first-aid—affirming the humanity and dignity of every person.",
    category: "Humanitarian Assistance",
    location: "Ethiopia (Underserved Urban & Rural Communities)",
    goal: 20000,
    verifiedAmountRaised: null,
    status: "Fundraising",
    publicationStatus: "published",
    isFeatured: true,
    coverImage: {
      src: "/images/projects/homeless-street-outreach.svg",
      alt: "Homeless Street Outreach program pillars: Hygiene and Cleanup, Fresh Clothing, and Hot Meals",
      caption:
        "Restoring human dignity on the streets through hygiene care, clean clothing, and nourishing food.",
      width: 1200,
      height: 800,
    },
    galleryImages: [
      {
        src: "/images/projects/homeless-street-outreach.svg",
        alt: "Overview of mobile hygiene, fresh clothing, and meal distribution",
        caption:
          "Integrated street outreach combining personal cleanup, fresh apparel, and hot meals.",
        width: 1200,
        height: 800,
      },
    ],
    problemStatement:
      "Unhoused children, youth, and adults living on the streets face severe deprivation—lacking access to clean water for washing, clean clothes, daily nutrition, and basic healthcare, which deepens social isolation and health risks.",
    proposedSolution:
      "Organize recurring mobile street outreach drives that provide warm water washing, haircuts and personal grooming, a complete change of clean clothing and footwear, hot nutritious meals, and pathways to community rehabilitation services.",
    beneficiaries:
      "Homeless individuals, street-connected youth, and destitute elderly adults living on the streets in underserved Ethiopian communities.",
    projectGoals: [
      "Deliver mobile hygiene, grooming, and personal cleanup services to unhoused individuals.",
      "Distribute clean clothing sets, undergarments, blankets, and durable footwear.",
      "Serve freshly prepared, nutritious meals and clean drinking water during outreach operations.",
      "Provide basic medical care, wound dressing, and referrals to local shelter and social support partners.",
    ],
    transparencyNotes:
      "90% of outreach funds go directly toward food preparation, hygiene supplies, clothing procurement, and basic medical kits used during street outreach drives.",
    implementationPartner: "Local Humanitarian Outreach Volunteers & Community Stewards",
    fundAllocation: [
      {
        category: "Hot Meals, Clean Water & Nutritional Packages",
        percentage: 40,
        description:
          "Freshly prepared meals, high-protein food packs, and clean water for outreach participants.",
      },
      {
        category: "Fresh Clothing, Footwear & Blankets",
        percentage: 30,
        description:
          "New and clean clothing, shoes, warm jackets, and sleeping blankets.",
      },
      {
        category: "Mobile Hygiene, Grooming & First-Aid Supplies",
        percentage: 20,
        description:
          "Soap, towels, grooming equipment, sanitation supplies, and basic medical first-aid.",
      },
      {
        category: "Outreach Logistics & Follow-Up Coordination",
        percentage: 10,
        description:
          "Mobile station transport and coordination with local social care services.",
      },
    ],
    donationLink: "",
    updates: [
      {
        id: "upd-street-outreach-01",
        projectId: "proj-homeless-street-outreach",
        date: "2026-11-15",
        title: "Street Outreach & Dignity Program Launched",
        content:
          "Habesha Impact Fund has established the $20,000 Homeless Street Outreach & Dignity Program to deliver mobile hygiene cleanup, fresh clothing, and hot meals to unhoused individuals in Ethiopia.",
      },
    ],
  },
  {
    id: "proj-empowering-vulnerable-mothers",
    slug: "empowering-vulnerable-mothers",
    title: "Empowering Vulnerable Mothers Through Small Business",
    shortDescription:
      "Enabling impoverished mothers to transition out of street begging into self-sustaining small businesses through seed capital, equipment, and mentorship.",
    description:
      "Many destitute mothers turn to street begging simply because they lack the modest startup capital or tools needed to earn a livelihood for their children. This economic empowerment program helps vulnerable mothers leave the streets permanently by providing micro-business seed grants, essential equipment (such as baking appliances, market stall supplies, or artisanal tools), initial inventory, and practical mentorship so they can generate steady income and sustain their families with dignity.",
    category: "Community Development",
    location: "Ethiopia (Underserved Urban & Rural Communities)",
    goal: 25000,
    verifiedAmountRaised: null,
    status: "Fundraising",
    publicationStatus: "published",
    isFeatured: true,
    coverImage: {
      src: "/images/projects/empowering-mothers-business.svg",
      alt: "Illustration of a community micro-enterprise market stall empowering vulnerable mothers",
      caption:
        "From street survival to self-reliance: equipping mothers with the tools and capital to run their own small businesses.",
      width: 1200,
      height: 800,
    },
    galleryImages: [
      {
        src: "/images/projects/empowering-mothers-business.svg",
        alt: "Micro-enterprise startup kits and small business stall overview",
        caption:
          "Seed capital, equipment, and startup inventory tailored to each mother's trade and local market.",
        width: 1200,
        height: 800,
      },
    ],
    problemStatement:
      "Single and impoverished mothers without access to formal employment or credit are often forced into begging on the streets with their young children just to survive day-to-day, trapping the entire family in generational poverty.",
    proposedSolution:
      "Partner with each participating mother to identify a viable local trade—such as food preparation, injera baking, coffee/tea service, produce vending, or small retail—and provide the startup equipment, initial working capital, and transitional family food support while her business takes root.",
    beneficiaries:
      "Impoverished and street-dependent mothers and their dependent children in underserved Ethiopian communities.",
    projectGoals: [
      "Provide tailored micro-enterprise seed grants and trade equipment for vulnerable mothers.",
      "Supply initial inventory and working capital so mothers can begin earning daily income immediately.",
      "Offer transitional food and basic household stabilization during the first months of business launch.",
      "Follow up with mentorship, basic bookkeeping guidance, and peer community support to ensure long-term self-sustainability.",
    ],
    transparencyNotes:
      "85% of program contributions directly fund micro-business startup equipment, working capital grants, and transitional household stabilization for participating mothers.",
    implementationPartner: "Local Women's Economic Empowerment & Community Coordinators",
    fundAllocation: [
      {
        category: "Micro-Enterprise Seed Capital & Trade Equipment",
        percentage: 55,
        description:
          "Direct purchase of business tools, cooking/baking equipment, market stall fixtures, and startup inventory.",
      },
      {
        category: "Transitional Family Food & Rent Stabilization",
        percentage: 25,
        description:
          "Short-term food and shelter support so mothers can focus on launching their business off the street.",
      },
      {
        category: "Business Skills Training & Local Mentorship",
        percentage: 10,
        description:
          "Practical coaching on pricing, savings, inventory management, and customer service.",
      },
      {
        category: "Program Oversight & Progress Documentation",
        percentage: 10,
        description:
          "Participant assessment, equipment procurement verification, and follow-up impact tracking.",
      },
    ],
    donationLink: "",
    updates: [
      {
        id: "upd-mothers-business-01",
        projectId: "proj-empowering-vulnerable-mothers",
        date: "2026-11-15",
        title: "Mothers Small Business & Self-Reliance Initiative Established",
        content:
          "Habesha Impact Fund has launched the $25,000 Empowering Vulnerable Mothers Through Small Business program to help mothers transition out of begging into sustainable livelihoods.",
      },
    ],
  },
];
