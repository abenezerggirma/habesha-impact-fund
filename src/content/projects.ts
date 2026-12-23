import { z } from "zod";
import { ProjectSchema } from "@/lib/validation/schemas";
import type { Project } from "@/types";

export const projects: Project[] = z.array(ProjectSchema).parse([
  {
    slug: "feed-the-homeless",
    number: "01",
    pillar: "Immediate Nourishment",
    title: "Feeding the Homeless & Poor",
    shortTitle: "Feeding the Hungry",
    tagline: "Freshly cooked hot meals and clean drinking water served with dignity.",
    summary:
      "Providing freshly prepared Ethiopian meals and clean bottled drinking water to people living on the streets, hungry elders, and impoverished households facing acute food insecurity.",
    beneficiaries: ["Unhoused neighbors", "Impoverished elders", "Food-insecure families"],
    heroPhoto: {
      src: "/media/photos/feeding-platters.jpg",
      alt: "Rows of stainless steel platters filled with freshly cooked Ethiopian injera, lentil stew, yellow split peas, and vegetables ready to be served",
      caption: "Freshly cooked platters of injera, protein-rich stews, and vegetables prepared for community meal service.",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/media/photos/feeding-platters.jpg",
        alt: "Dozens of stainless steel trays prepared with fresh injera, misir wot, shiro, cabbage, and potatoes",
        caption: "Kitchen preparation: balanced, freshly cooked meals portioned onto clean stainless steel platters.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-sharing.jpg",
        alt: "Close-up of hands breaking injera and sharing a warm meal together",
        caption: "Guests breaking bread together—restoring both physical nourishment and community fellowship.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-plate-detail.jpg",
        alt: "Close-up detail of a nourishing plate of injera topped with warm stews and cooked vegetables",
        caption: "Every meal combines traditional staples, plant proteins, and fresh market vegetables.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-waiting.jpg",
        alt: "Seated community members holding clean bottled drinking water before meal service begins",
        caption: "Clean, sealed drinking water is distributed alongside every hot meal.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-community.jpg",
        alt: "Community feeding tent where elders and unhoused neighbors in white shawls gather for hot meals, softly blurred for privacy",
        caption: "Seated community meal gathering (faces softly blurred to honor guest dignity and privacy).",
        aspect: "landscape",
      },
    ],
    video: {
      fullSrc: "/media/videos/feeding-full.mp4",
      loopSrc: "/media/videos/feeding-loop.mp4",
      poster: "/media/photos/feeding-platters.jpg",
      duration: "0:46",
      title: "Inside a Community Meal Service in Ethiopia",
      description:
        "Watch how fresh local ingredients are cooked, plated onto dozens of traditional platters, and served alongside clean drinking water to unhoused neighbors and elders.",
      privacyNote:
        "Wide crowd shots are gently soft-focused to protect the personal dignity of guests receiving meals.",
    },
    needHeading: "No neighbor should go through the day without a warm meal and clean water.",
    needParagraphs: [
      "For individuals living on the street and families pushed to the edge by rising food costs, hunger is an immediate daily crisis. Many elders and day laborers go entire days without dependable nutrition or safe drinking water.",
      "Through vetted local community kitchens and outreach teams in Ethiopia, this program purchases fresh ingredients directly from neighborhood markets, prepares hot, nutrient-dense traditional meals the same morning, and serves guests in a clean, welcoming setting.",
    ],
    whatWeProvide: [
      "Hot, freshly cooked traditional meals (injera, lentil & split-pea stews, and fresh vegetables)",
      "Clean, sealed drinking water served with every meal",
      "Seated, dignified community service prioritizing elders, women, and unhoused individuals",
      "Local market ingredient sourcing that supports neighborhood farmers and vendors",
    ],
    deliverySteps: [
      {
        title: "Local Market Sourcing",
        detail:
          "Registered local partners purchase teff, lentils, split peas, cooking oil, and fresh vegetables directly from local Ethiopian markets with itemized receipts.",
      },
      {
        title: "Same-Day Fresh Preparation",
        detail:
          "Community cooks prepare large batches fresh each morning so every platter served is hot, hygienic, and nutritionally balanced.",
      },
      {
        title: "Dignified Seated Service",
        detail:
          "Guests are welcomed off the street into shaded seating, offered clean water for drinking and handwashing, and served full portions with respect.",
      },
      {
        title: "Meal Count & Receipt Verification",
        detail:
          "Every outreach day logs total meals served, market purchase receipts, and visual documentation reported back to Habesha Impact Fund.",
      },
    ],
    impactTiers: [
      {
        amount: 25,
        frequency: "either",
        title: "Nourish a Table of Neighbors",
        detail: "Provides freshly cooked hot meals and clean drinking water for unhoused individuals and hungry elders.",
      },
      {
        amount: 50,
        frequency: "either",
        title: "Sustained Street Meal Outreach",
        detail: "Funds fresh market ingredients—injera, lentils, vegetables, and clean water—for extended community feeding.",
      },
      {
        amount: 100,
        frequency: "either",
        title: "Sponsor a Community Feeding Session",
        detail: "Supports full kitchen preparation, cooking fuel, clean drinking water, and seated meal distribution for dozens of guests.",
      },
      {
        amount: 250,
        frequency: "either",
        title: "Anchor Multi-Day Hunger Relief",
        detail: "Underwrites recurring hot meal outreach days serving vulnerable elders, mothers, and people living on the street.",
      },
    ],
    recommendedFrequency: "one-time",
    suggestedAmounts: [25, 50, 100, 250, 500],
  },
  {
    slug: "shelter-elders-and-poor",
    number: "02",
    pillar: "Safe & Dignified Haven",
    title: "Sheltering Elders & the Poor",
    shortTitle: "Sheltering Elders",
    tagline: "Restoring collapsing, leaking dwellings into safe, weatherproof homes.",
    summary:
      "Repairing and rebuilding unsafe, deteriorating shelters for vulnerable elders and impoverished families—replacing leaking roofs, crumbling walls, and broken doors with secure, dry, dignified homes.",
    beneficiaries: ["Vulnerable elders", "Homebound seniors", "Impoverished households"],
    heroPhoto: {
      src: "/media/photos/shelter-elder-portrait.jpg",
      alt: "An elderly Ethiopian mother wearing a traditional white woven netela shawl standing inside her newly restored, warm-painted home",
      caption: "Inside a newly restored home: safe walls, dry shelter, and restored peace of mind for an elderly homeowner.",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/media/photos/shelter-elder-portrait.jpg",
        alt: "Portrait of an elderly Ethiopian woman in a white netela shawl inside her freshly painted restored room",
        caption: "An elderly resident speaking inside her newly renovated home after structural and interior restoration.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/shelter-renovated-doorway.jpg",
        alt: "Newly cemented exterior wall and sturdy painted green metal door with the elderly homeowner standing in the entrance",
        caption: "Restored exterior: weatherproof cement plastering and a secure steel door frame.",
        aspect: "portrait",
      },
      {
        src: "/media/photos/shelter-renovated-interior.jpg",
        alt: "Clean new pink quilt and warm blankets on a bed against freshly painted cream walls",
        caption: "Restored interior: dry walls, clean ceiling panels, and warm new bedding.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/shelter-before-repair.jpg",
        alt: "Broken timber beams, torn plastic tarp, and crumbling mud wall of the dwelling before restoration",
        caption: "Before restoration: fractured roof timbers and torn tarps left the home exposed to rain and cold.",
        aspect: "portrait",
      },
    ],
    video: {
      fullSrc: "/media/videos/sheltering-full.mp4",
      loopSrc: "/media/videos/sheltering-loop.mp4",
      poster: "/media/photos/shelter-elder-portrait.jpg",
      duration: "0:30",
      title: "Before & After: Restoring an Elder’s Home",
      description:
        "See the real transformation from a collapsing, rain-damaged structure (የድሮው ቤት — the old house) to a newly plastered, clean, secure home (የታደሰው ቤት — the renovated house).",
    },
    beforeAfter: {
      heading: "Documented Transformation: From Collapsing Shelter to Safe Home",
      summary:
        "Many elderly residents live alone in decades-old mud-and-tarp structures that flood during heavy rains and offer no protection from cold nights. Local builders restore structural safety while keeping elders rooted in their own neighborhood.",
      before: {
        label: "Before Restoration",
        src: "/media/photos/shelter-before-repair.jpg",
        alt: "Fractured roof beams, torn plastic sheeting, and crumbling mud wall before home repair",
        caption: "Rotting roof timbers, leaking tarps, and unstable walls exposed to wind and rain.",
        aspect: "portrait",
      },
      afterExterior: {
        label: "After · Secure Exterior",
        src: "/media/photos/shelter-renovated-doorway.jpg",
        alt: "Freshly cemented exterior wall and painted steel door of the renovated elder home",
        caption: "Reinforced masonry plaster, weatherproof roofing, and a lockable steel door.",
        aspect: "portrait",
      },
      afterInterior: {
        label: "After · Warm Interior",
        src: "/media/photos/shelter-renovated-interior.jpg",
        alt: "Freshly painted interior walls and a clean bed made with new blankets and quilt",
        caption: "Finished ceiling, dry painted interior walls, and clean new mattress and bedding.",
        aspect: "landscape",
      },
    },
    needHeading: "Safe shelter protects an elder’s health, safety, and lifelong community ties.",
    needParagraphs: [
      "Across low-income neighborhoods in Ethiopia, frail elders without family income often live in severely deteriorated single-room dwellings—with broken roof beams, torn plastic sheeting, damp earthen floors, and doors that no longer close.",
      "Rather than uprooting elders from the neighbors who know and care for them, our shelter initiative works with vetted local partners and skilled tradespeople to rebuild dilapidated dwellings into dry, sturdy, lockable homes complete with clean interiors and warm bedding.",
    ],
    whatWeProvide: [
      "Structural roof replacement, waterproof sheeting, and sound ceiling installation",
      "Exterior cement plastering, interior wall finishing, and clean dry flooring",
      "Secure, lockable steel doors and weather-tight window frames",
      "Clean mattresses, warm blankets, and essential household furnishings for elders",
    ],
    deliverySteps: [
      {
        title: "Home Safety Assessment",
        detail:
          "Local partners identify elders and destitute households living in hazardous or collapsing structures and document pre-repair conditions.",
      },
      {
        title: "Material Procurement & Local Builders",
        detail:
          "Roofing sheets, timber, cement, doors, and paint are purchased locally, employing neighborhood masons and carpenters.",
      },
      {
        title: "Structural & Interior Restoration",
        detail:
          "Crews rebuild the roof, plaster and seal walls against rain and cold, install secure doors, and furnish clean bedding.",
      },
      {
        title: "Before-and-After Verification",
        detail:
          "Completed homes are inspected alongside the resident and documented with before-and-after video and photo records.",
      },
    ],
    impactTiers: [
      {
        amount: 50,
        frequency: "either",
        title: "Warm Bedding & Interior Essentials",
        detail: "Helps equip a restored elder room with clean blankets, bedding, and dry interior finishing materials.",
      },
      {
        amount: 100,
        frequency: "either",
        title: "Weatherproofing & Roofing Materials",
        detail: "Contributes toward corrugated roofing, ceiling panels, and cement plaster to seal out rain and cold.",
      },
      {
        amount: 250,
        frequency: "either",
        title: "Secure Doors, Walls & Masonry",
        detail: "Supports structural wall reinforcement, a lockable steel entrance door, and local skilled builder labor.",
      },
      {
        amount: 500,
        frequency: "either",
        title: "Major Home Restoration Contribution",
        detail: "Anchors a comprehensive room-to-roof shelter restoration keeping a vulnerable elder safe, dry, and housed.",
      },
    ],
    recommendedFrequency: "one-time",
    suggestedAmounts: [50, 100, 250, 500, 1000],
  },
  {
    slug: "sponsor-vulnerable-families",
    number: "03",
    pillar: "Homelessness Prevention",
    title: "Sponsoring Children, Elders & Widowed Mothers",
    shortTitle: "Family & Elder Sponsorship",
    tagline: "Dependable monthly food and shelter support keeping vulnerable households off the street.",
    summary:
      "Standing beside vulnerable children, elders, widowed mothers, and families in crisis with consistent food staples, rent and shelter stability, healthcare, and schooling—stopping homelessness before it starts.",
    beneficiaries: ["Orphaned & at-risk children", "Widowed mothers", "Destitute elders", "Families on the brink"],
    heroPhoto: {
      src: "/media/photos/sponsorship-families.jpg",
      alt: "Widowed mothers, elders, and young children gathered with local community coordinators during sponsorship intake, softly blurred to protect family privacy",
      caption: "Families, widowed mothers, elders, and children participating in local sponsorship intake (identities protected for dignity).",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/media/photos/sponsorship-families.jpg",
        alt: "Group of mothers, children, and elders gathered outside a local community center during sponsorship assessment, softly blurred for privacy",
        caption: "Community sponsorship intake bringing together vulnerable households identified by local partners.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/sponsorship-mother-child.jpg",
        alt: "A child standing beside a community advocate in a white and blue Ethiopian shawl reviewing household needs, softly blurred for privacy",
        caption: "Assessing each child and caregiver’s monthly food, housing, and school needs individually.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/sponsorship-mother-interview.jpg",
        alt: "A widowed mother wearing a traditional white netela shawl sharing her family’s circumstances during intake, softly blurred for privacy",
        caption: "Listening directly to widowed mothers and elders so support addresses the exact pressures threatening their housing.",
        aspect: "landscape",
      },
    ],
    video: {
      fullSrc: "/media/videos/sponsorship-full.mp4",
      loopSrc: "/media/videos/sponsorship-loop.mp4",
      poster: "/media/photos/sponsorship-families.jpg",
      duration: "6:33",
      title: "Voices of Mothers, Elders & Children Seeking Stability",
      description:
        "In this 6-minute field recording from Ethiopia, widowed mothers, caregivers, and elders share what losing a breadwinner means—and how steady food and rent support keeps their children off the street.",
      privacyNote:
        "Faces in this documentary interview are intentionally blurred to protect the privacy, safety, and dignity of children, widowed mothers, and vulnerable families.",
    },
    needHeading: "Preventing homelessness is the most compassionate—and effective—way to protect a family.",
    needParagraphs: [
      "Homelessness rarely begins overnight. When a father passes away, when an elder can no longer work, or when a widowed mother cannot cover both basic food and a modest room rent, one crisis pushes an entire household onto the street.",
      "Our sponsorship program intervenes before families lose their footing. By pairing ongoing donor support with vetted local caseworkers in Ethiopia, we provide dependable monthly life essentials—food staples, rent and shelter continuity, basic medical care, and school supplies—so children stay in school and elders and widowed mothers stay safely housed.",
    ],
    whatWeProvide: [
      "Monthly household food staples (grains, legumes, cooking essentials, and nutrition for children & elders)",
      "Modest rent and shelter stabilization to prevent eviction onto the street",
      "Essential healthcare visits, hygiene necessities, and emergency family relief",
      "School uniforms, shoes, and notebooks so sponsored children remain enrolled in class",
    ],
    deliverySteps: [
      {
        title: "Verified Household Intake",
        detail:
          "Registered local partners conduct in-person assessments with widowed mothers, orphaned children’s guardians, and isolated elders facing imminent displacement.",
      },
      {
        title: "Monthly Food & Shelter Support",
        detail:
          "Each enrolled household receives consistent monthly food provisions and basic rent/shelter stabilization tailored to keep them safely indoors.",
      },
      {
        title: "Child Schooling & Elder Care Check-Ins",
        detail:
          "Local coordinators follow up regularly to verify children remain healthy and in school and elderly beneficiaries receive medical attention.",
      },
      {
        title: "Privacy-First Progress Reporting",
        detail:
          "Partners document distributions and household stability milestones while safeguarding beneficiary identities from public exposure.",
      },
    ],
    impactTiers: [
      {
        amount: 35,
        frequency: "monthly",
        title: "Monthly Essential Food Support",
        detail: "Helps supply dependable monthly food staples for a vulnerable child, elder, or widowed mother.",
      },
      {
        amount: 75,
        frequency: "monthly",
        title: "Sponsor a Child, Elder, or Widowed Mother",
        detail: "Sustains monthly food, basic shelter stability, and health or school essentials that prevent street homelessness.",
      },
      {
        amount: 150,
        frequency: "monthly",
        title: "Stabilize an Entire Vulnerable Household",
        detail: "Supports a widowed mother and her children with ongoing food parcels, rent continuity, and educational essentials.",
      },
      {
        amount: 300,
        frequency: "either",
        title: "Emergency Eviction & Crisis Prevention",
        detail: "Provides multi-month food and shelter stabilization for a family or elder at immediate risk of ending up on the street.",
      },
    ],
    recommendedFrequency: "monthly",
    suggestedAmounts: [35, 75, 150, 300, 500],
  },
]);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
