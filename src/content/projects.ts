import { z } from "zod";
import { ProjectSchema } from "@/lib/validation/schemas";
import type { Project } from "@/types";

export const projects: Project[] = z.array(ProjectSchema).parse([
  {
    slug: "feed-the-homeless",
    number: "01",
    pillar: "Daily Hunger Relief",
    title: "Feeding the Homeless & Poor",
    shortTitle: "Feeding the Hungry",
    tagline: "Hot cooked meals + clean water for people going all day without food.",
    summary:
      "Soaring food prices leave homeless people and poor elders struggling to eat even once a day. We serve freshly cooked hot meals and clean bottled water.",
    beneficiaries: ["Homeless people", "Hungry elders", "Families without food"],
    heroPhoto: {
      src: "/media/photos/feeding-platters.jpg",
      alt: "Rows of stainless steel platters filled with freshly cooked Ethiopian injera, lentil stew, yellow split peas, and vegetables",
      caption: "Freshly cooked platters of injera, lentils, and vegetables.",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/media/photos/feeding-platters.jpg",
        alt: "Dozens of stainless steel trays prepared with fresh injera, misir wot, shiro, cabbage, and potatoes",
        caption: "Morning kitchen prep: hot meals portioned onto clean steel platters.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-sharing.jpg",
        alt: "Close-up of hands breaking injera and eating a hot meal together",
        caption: "Sharing a hot meal—often the only meal many guests eat all day.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-plate-detail.jpg",
        alt: "Close-up detail of a filling plate of injera topped with warm stews and cooked vegetables",
        caption: "Injera, protein-rich lentil stews, and fresh cooked vegetables.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-waiting.jpg",
        alt: "Seated community members holding clean bottled drinking water before meal service begins",
        caption: "Sealed bottled water handed out with every meal.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-community.jpg",
        alt: "Community feeding tent where hungry elders and unhoused neighbors gather for hot meals, blurred for privacy",
        caption: "Community meal tent (faces blurred for personal privacy).",
        aspect: "landscape",
      },
    ],
    video: {
      fullSrc: "/media/videos/feeding-full.mp4",
      loopSrc: "/media/videos/feeding-loop.mp4",
      poster: "/media/photos/feeding-platters.jpg",
      duration: "0:46",
      title: "Feeding People Who Struggle to Eat Once a Day",
      description:
        "Dozens of hot platters cooked fresh in the morning and served with clean water to hungry elders and people on the street.",
      privacyNote: "Crowd shots are blurred to protect the privacy of people receiving food.",
    },
    needHeading: "Thousands are struggling to eat even one meal a day.",
    needParagraphs: [
      "Basic staples in Ethiopia—teff, lentils, oil, and bread—have become too expensive for people on the street and elders with zero income.",
      "Local partner kitchens buy straight from neighborhood markets, cook fresh that morning, and put hot food and clean water directly in front of hungry people.",
    ],
    whatWeProvide: [
      "Hot cooked injera, lentil stews & vegetables",
      "Sealed bottled drinking water with every plate",
      "Priority seating for hungry elders, mothers & kids",
      "Itemized local market receipts for every batch",
    ],
    deliverySteps: [
      {
        title: "Market Purchase",
        detail: "Teff, lentils, oil, and vegetables bought locally with receipts.",
      },
      {
        title: "Morning Kitchen",
        detail: "Cooked fresh the same morning in large clean batches.",
      },
      {
        title: "Hot Meal & Water",
        detail: "Full plates and sealed water served to hungry people.",
      },
      {
        title: "Receipt & Video Proof",
        detail: "Meal counts, receipts, and field footage logged.",
      },
    ],
    impactTiers: [
      {
        amount: 25,
        frequency: "either",
        title: "Feed Hungry People Today",
        detail: "Hot cooked meals and clean water for people who haven’t eaten.",
      },
      {
        amount: 50,
        frequency: "either",
        title: "Kitchen Market Staples",
        detail: "Teff, lentils, vegetables, oil, and bottled water.",
      },
      {
        amount: 100,
        frequency: "either",
        title: "Full Feeding Session",
        detail: "Ingredients, fuel, water, and hot meals for dozens of people.",
      },
      {
        amount: 250,
        frequency: "either",
        title: "Multi-Day Hunger Relief",
        detail: "Recurring hot meal days for elders and people on the street.",
      },
    ],
    recommendedFrequency: "one-time",
    suggestedAmounts: [25, 50, 100, 250, 500],
  },
  {
    slug: "shelter-elders-and-poor",
    number: "02",
    pillar: "Emergency Shelter",
    title: "Sheltering Elders & the Poor",
    shortTitle: "Sheltering Elders",
    tagline: "Rebuilding caving, rain-soaked shacks into dry, lockable homes.",
    summary:
      "Frail elders with no money are trapped in collapsing mud-and-tarp rooms that flood when it rains. We rebuild roofs, walls, and doors so they survive indoors.",
    beneficiaries: ["Frail elders", "Homebound seniors", "Destitute households"],
    heroPhoto: {
      src: "/media/photos/shelter-elder-portrait.jpg",
      alt: "An elderly Ethiopian mother wearing a white woven netela shawl inside her newly rebuilt, dry home",
      caption: "Inside a rebuilt elder home: dry walls and a solid roof overhead.",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/media/photos/shelter-elder-portrait.jpg",
        alt: "Portrait of an elderly Ethiopian woman in a white netela shawl inside her newly repaired room",
        caption: "An elderly mother inside her repaired home.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/shelter-renovated-doorway.jpg",
        alt: "Newly cemented exterior wall and painted green metal door with the elderly homeowner standing in the entrance",
        caption: "After: weatherproof cement walls and a locking steel door.",
        aspect: "portrait",
      },
      {
        src: "/media/photos/shelter-renovated-interior.jpg",
        alt: "Clean new pink quilt and warm blankets on a bed against freshly painted cream walls",
        caption: "After: dry walls, sealed ceiling, and warm new blankets.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/shelter-before-repair.jpg",
        alt: "Broken timber beams, torn plastic tarp, and crumbling mud wall before repair",
        caption: "Before: rotting roof beams and torn tarps open to pouring rain.",
        aspect: "portrait",
      },
    ],
    video: {
      fullSrc: "/media/videos/sheltering-full.mp4",
      loopSrc: "/media/videos/sheltering-loop.mp4",
      poster: "/media/photos/shelter-elder-portrait.jpg",
      duration: "0:30",
      title: "Before & After: Saving an Elder’s Collapsing Home",
      description:
        "From a rain-flooded shack (የድሮው ቤት) to a dry, sealed, lockable home (የታደሰው ቤት).",
    },
    beforeAfter: {
      heading: "From Collapsing Roof to Dry, Safe Shelter",
      summary:
        "Local masons tear out rotting timber and tarps and rebuild from roof to floor.",
      before: {
        label: "Before Repair",
        src: "/media/photos/shelter-before-repair.jpg",
        alt: "Fractured roof beams, torn plastic sheeting, and crumbling mud wall before home repair",
        caption: "Leaking tarps and caving mud walls.",
        aspect: "portrait",
      },
      afterExterior: {
        label: "After · Sealed Exterior",
        src: "/media/photos/shelter-renovated-doorway.jpg",
        alt: "Freshly cemented exterior wall and painted steel door of the rebuilt elder home",
        caption: "Cement plaster, tin roof, and steel door.",
        aspect: "portrait",
      },
      afterInterior: {
        label: "After · Dry & Warm",
        src: "/media/photos/shelter-renovated-interior.jpg",
        alt: "Freshly painted interior walls and a clean bed made with new blankets and quilt",
        caption: "Dry walls, sealed ceiling, and warm bedding.",
        aspect: "landscape",
      },
    },
    needHeading: "When a roof caves in, rain and cold become life-threatening.",
    needParagraphs: [
      "Poor elders without income survive inside single-room shacks patched with plastic tarps—unable to afford a single sheet of tin or bag of cement.",
      "Local builders replace the roof, seal crumbling walls, hang a locking steel door, and set up a dry mattress and heavy blankets.",
    ],
    whatWeProvide: [
      "New corrugated tin roof & sealed ceiling",
      "Weatherproof cement walls & dry flooring",
      "Lockable steel door & tight window frames",
      "Clean mattress & heavy warm blankets",
    ],
    deliverySteps: [
      {
        title: "Urgent Inspection",
        detail: "Find elders living in caving, flooded rooms.",
      },
      {
        title: "Local Materials",
        detail: "Buy tin sheets, cement, timber, and steel doors locally.",
      },
      {
        title: "Roof-to-Floor Build",
        detail: "Neighborhood masons seal roof, walls, door, and bed.",
      },
      {
        title: "Before/After Proof",
        detail: "Inspected with the elder and filmed before & after.",
      },
    ],
    impactTiers: [
      {
        amount: 50,
        frequency: "either",
        title: "Warm Blankets & Bedding",
        detail: "Clean mattress and heavy blankets for a frail elder.",
      },
      {
        amount: 100,
        frequency: "either",
        title: "Roofing Tin & Cement",
        detail: "Metal roof sheets and plaster to seal out pouring rain.",
      },
      {
        amount: 250,
        frequency: "either",
        title: "Walls & Locking Steel Door",
        detail: "Masonry reinforcement, steel door, and builder labor.",
      },
      {
        amount: 500,
        frequency: "either",
        title: "Anchor a Home Rebuild",
        detail: "Major roof-to-floor rebuild keeping an elder dry and safe.",
      },
    ],
    recommendedFrequency: "one-time",
    suggestedAmounts: [50, 100, 250, 500, 1000],
  },
  {
    slug: "sponsor-vulnerable-families",
    number: "03",
    pillar: "Food & Rent Survival",
    title: "Sponsoring Children, Elders & Widowed Mothers",
    shortTitle: "Family & Elder Sponsorship",
    tagline: "Monthly food + room rent keeping kids, elders, and widows off the street.",
    summary:
      "Skyrocketing food and rent force widowed mothers to choose between eating once a day or eviction. Monthly aid covers food staples and rent before homelessness hits.",
    beneficiaries: ["Hungry children", "Widowed mothers", "Poor elders", "Families facing eviction"],
    heroPhoto: {
      src: "/media/photos/sponsorship-families.jpg",
      alt: "Widowed mothers, elders, and young children gathered with local coordinators during intake, blurred for privacy",
      caption: "Mothers, elders, and children enrolling for monthly food and rent aid.",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/media/photos/sponsorship-families.jpg",
        alt: "Group of mothers, children, and elders gathered outside a local center during intake, blurred for privacy",
        caption: "Families struggling with soaring food and room rent.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/sponsorship-mother-child.jpg",
        alt: "A child standing beside a community advocate reviewing household survival needs, blurred for privacy",
        caption: "Checking each child and mother’s urgent food and rent needs.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/sponsorship-mother-interview.jpg",
        alt: "A widowed mother in a white netela shawl explaining her struggle with food and rent costs, blurred for privacy",
        caption: "Widowed mothers facing hunger and eviction.",
        aspect: "landscape",
      },
    ],
    video: {
      fullSrc: "/media/videos/sponsorship-full.mp4",
      loopSrc: "/media/videos/sponsorship-loop.mp4",
      poster: "/media/photos/sponsorship-families.jpg",
      duration: "6:33",
      title: "Mothers, Elders & Kids Fighting Soaring Costs",
      description:
        "Widowed mothers and elders share how impossible food and rent have become—and how monthly aid keeps their kids off the street.",
      privacyNote: "Faces are blurred to protect the privacy and safety of children and mothers.",
    },
    needHeading: "One missed rent payment pushes a mother and her kids onto the street.",
    needParagraphs: [
      "When a breadwinner dies or food prices double, widowed mothers and frail elders cannot pay both daily food and single-room rent.",
      "Monthly sponsorship delivers grain, oil, room rent, medicine, and school basics through vetted local coordinators so families stay fed and indoors.",
    ],
    whatWeProvide: [
      "Monthly grain, lentils, oil & child nutrition",
      "Room rent support preventing street eviction",
      "Urgent clinic visits & basic medicine",
      "School supplies & shoes so kids stay in class",
    ],
    deliverySteps: [
      {
        title: "Crisis Intake",
        detail: "Verify widows, kids, and elders facing hunger or eviction.",
      },
      {
        title: "Food + Rent Aid",
        detail: "Deliver monthly food staples and room rent support.",
      },
      {
        title: "Monthly Check-In",
        detail: "Confirm kids eat daily, attend school, and elders get care.",
      },
      {
        title: "Verified Receipts",
        detail: "Log every food and rent payout while protecting privacy.",
      },
    ],
    impactTiers: [
      {
        amount: 35,
        frequency: "monthly",
        title: "Monthly Food Staples",
        detail: "Grain, lentils, and cooking oil so someone eats daily.",
      },
      {
        amount: 75,
        frequency: "monthly",
        title: "Sponsor a Person in Need",
        detail: "Monthly food + rent aid keeping a child, elder, or widow housed.",
      },
      {
        amount: 150,
        frequency: "monthly",
        title: "Keep a Family Fed & Housed",
        detail: "Monthly food, room rent, and basics for a mother and kids.",
      },
      {
        amount: 300,
        frequency: "either",
        title: "Eviction & Hunger Rescue",
        detail: "Urgent back rent and food for a family facing the street.",
      },
    ],
    recommendedFrequency: "monthly",
    suggestedAmounts: [35, 75, 150, 300, 500],
  },
]);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
