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
    tagline: "Hot cooked meals and clean water for people struggling to eat even once a day.",
    summary:
      "With food prices skyrocketing across Ethiopia, people sleeping on the street, poor elders, and destitute families often go an entire day without eating. We serve freshly cooked hot meals and clean bottled water so hungry people get real food today.",
    beneficiaries: ["Homeless people", "Hungry elders", "Families unable to afford food"],
    heroPhoto: {
      src: "/media/photos/feeding-platters.jpg",
      alt: "Rows of stainless steel platters filled with freshly cooked Ethiopian injera, lentil stew, yellow split peas, and vegetables ready to feed hungry people",
      caption: "Freshly cooked platters of injera, lentil stews, and vegetables prepared for hungry neighbors.",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/media/photos/feeding-platters.jpg",
        alt: "Dozens of stainless steel trays prepared with fresh injera, misir wot, shiro, cabbage, and potatoes",
        caption: "Morning kitchen preparation: hot, filling meals portioned onto clean stainless steel platters.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-sharing.jpg",
        alt: "Close-up of hands breaking injera and eating a hot meal together",
        caption: "Sharing a full hot meal—often the only cooked food many guests will eat all day.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-plate-detail.jpg",
        alt: "Close-up detail of a filling plate of injera topped with warm stews and cooked vegetables",
        caption: "Every platter combines filling traditional staples, lentil proteins, and cooked vegetables.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-waiting.jpg",
        alt: "Seated community members holding clean bottled drinking water before meal service begins",
        caption: "Clean, sealed drinking water is handed out alongside every hot meal.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-community.jpg",
        alt: "Community feeding tent where hungry elders and unhoused neighbors gather for hot meals, softly blurred for privacy",
        caption: "Community meal distribution tent (faces blurred to protect personal privacy).",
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
        "Watch local cooks prepare dozens of hot platters of injera, lentils, and vegetables and serve them with clean drinking water to hungry elders and people living on the street.",
      privacyNote:
        "Wide crowd shots are blurred to protect the privacy of people receiving food.",
    },
    needHeading: "Life has become so expensive that thousands struggle to eat even one meal a day.",
    needParagraphs: [
      "Across Ethiopia, the price of basic food staples—teff, lentils, cooking oil, and bread—has climbed far out of reach for the poorest people. For those living on the street, frail elders with zero income, and families in deep poverty, eating even once a day has become a daily fight for survival.",
      "Working through registered local kitchens in Ethiopia, this program buys ingredients directly from neighborhood markets, cooks large batches of hot traditional food fresh that same morning, and puts a full meal and clean drinking water in front of people who would otherwise go hungry.",
    ],
    whatWeProvide: [
      "Full, hot plates of freshly cooked Ethiopian food (injera, lentil & split-pea stews, and cooked vegetables)",
      "Clean, sealed bottled drinking water with every meal",
      "Direct meal service prioritizing homeless people, hungry elders, widowed mothers, and children",
      "Local market food purchases backed by itemized receipts",
    ],
    deliverySteps: [
      {
        title: "Market Food Purchases",
        detail:
          "Registered local partners buy teff, lentils, split peas, cooking oil, and vegetables directly from Ethiopian markets with itemized receipts.",
      },
      {
        title: "Same-Morning Cooking",
        detail:
          "Community cooks prepare large batches fresh each morning so every platter served is hot, filling, and safe.",
      },
      {
        title: "Direct Meal Service",
        detail:
          "Hungry people from the streets and surrounding poor neighborhoods sit down out of the sun, receive clean drinking water, and eat a full meal.",
      },
      {
        title: "Meal Count & Receipt Proof",
        detail:
          "Every outreach day logs total people fed, market purchase receipts, and field video/photo proof reported back to Habesha Impact Fund.",
      },
    ],
    impactTiers: [
      {
        amount: 25,
        frequency: "either",
        title: "Feed Hungry People Today",
        detail: "Puts freshly cooked hot meals and clean drinking water in front of homeless people and elders who haven’t eaten.",
      },
      {
        amount: 50,
        frequency: "either",
        title: "Buy Staples for the Kitchen",
        detail: "Covers teff, lentils, split peas, vegetables, cooking oil, and bottled water for community feeding.",
      },
      {
        amount: 100,
        frequency: "either",
        title: "Fund a Community Feeding Session",
        detail: "Covers market ingredients, cooking fuel, clean drinking water, and hot meals for dozens of hungry people.",
      },
      {
        amount: 250,
        frequency: "either",
        title: "Sustain Multi-Day Hunger Relief",
        detail: "Underwrites recurring hot meal outreach days feeding hungry elders, mothers, and people surviving on the street.",
      },
    ],
    recommendedFrequency: "one-time",
    suggestedAmounts: [25, 50, 100, 250, 500],
  },
  {
    slug: "shelter-elders-and-poor",
    number: "02",
    pillar: "Emergency Shelter Repair",
    title: "Sheltering Elders & the Poor",
    shortTitle: "Sheltering Elders",
    tagline: "Rebuilding collapsing, rain-soaked shacks so frail elders survive in a dry, safe home.",
    summary:
      "Frail elders and destitute families with zero money are trapped inside collapsing mud-and-tarp rooms where rain pours onto the floor—and soaring building costs make repairs impossible on their own. We rebuild caving roofs, crumbling walls, and broken doors so they survive out of the rain and cold.",
    beneficiaries: ["Frail elders", "Homebound seniors", "Destitute households"],
    heroPhoto: {
      src: "/media/photos/shelter-elder-portrait.jpg",
      alt: "An elderly Ethiopian mother wearing a traditional white woven netela shawl standing inside her newly rebuilt, dry home",
      caption: "Inside a rebuilt elder home: dry walls, a solid roof overhead, and protection from rain and cold.",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/media/photos/shelter-elder-portrait.jpg",
        alt: "Portrait of an elderly Ethiopian woman in a white netela shawl inside her newly repaired room",
        caption: "An elderly mother inside her repaired home after local builders replaced her collapsing roof and walls.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/shelter-renovated-doorway.jpg",
        alt: "Newly cemented exterior wall and sturdy painted green metal door with the elderly homeowner standing in the entrance",
        caption: "After repair: weatherproof cement walls and a lockable steel door keeping out rain, wind, and danger.",
        aspect: "portrait",
      },
      {
        src: "/media/photos/shelter-renovated-interior.jpg",
        alt: "Clean new pink quilt and warm blankets on a bed against freshly painted cream walls",
        caption: "After repair: dry walls, sealed ceiling panels, and a clean bed with warm blankets.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/shelter-before-repair.jpg",
        alt: "Broken timber beams, torn plastic tarp, and crumbling mud wall of the dwelling before restoration",
        caption: "Before repair: rotting roof timbers and torn tarps left the room open to pouring rain and freezing nights.",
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
        "See the real transformation from a caving, rain-soaked shack (የድሮው ቤት — the old house) to a dry, sealed, lockable home (የታደሰው ቤት — the rebuilt house).",
    },
    beforeAfter: {
      heading: "Before & After: From Collapsing Roof to Dry, Safe Shelter",
      summary:
        "Many poor elders survive alone in crumbling mud-and-tarp rooms that flood during heavy rains and freeze at night. Local builders rebuild the structure from roof to floor so the elder stays dry, warm, and safely housed.",
      before: {
        label: "Before Repair",
        src: "/media/photos/shelter-before-repair.jpg",
        alt: "Fractured roof beams, torn plastic sheeting, and crumbling mud wall before home repair",
        caption: "Rotting roof timbers, leaking tarps, and caving walls exposed to wind and rain.",
        aspect: "portrait",
      },
      afterExterior: {
        label: "After · Sealed Exterior",
        src: "/media/photos/shelter-renovated-doorway.jpg",
        alt: "Freshly cemented exterior wall and painted steel door of the rebuilt elder home",
        caption: "Weatherproof cement plaster, solid roofing, and a lockable steel door.",
        aspect: "portrait",
      },
      afterInterior: {
        label: "After · Dry & Warm Inside",
        src: "/media/photos/shelter-renovated-interior.jpg",
        alt: "Freshly painted interior walls and a clean bed made with new blankets and quilt",
        caption: "Sealed ceiling, dry walls, and a clean mattress with warm blankets.",
        aspect: "landscape",
      },
    },
    needHeading: "When a roof caves in and an elder has nothing, exposure to rain and cold becomes life-threatening.",
    needParagraphs: [
      "In poor neighborhoods across Ethiopia, elderly mothers and fathers with no income or family support are surviving inside single-room shacks held together by broken timber and torn plastic tarps. When rain pours through the ceiling onto damp dirt floors and nights turn cold, illness sets in fast—and soaring prices mean they cannot afford a single sheet of tin or bag of cement.",
      "Instead of leaving frail elders exposed to the elements or forced out onto the street, our local builders tear out collapsing roofs, plaster and seal crumbling walls, hang lockable steel doors, and supply a dry mattress and warm blankets so elders can survive safely indoors.",
    ],
    whatWeProvide: [
      "Full roof replacement, waterproof corrugated sheeting, and sealed ceiling panels",
      "Exterior cement plastering, dry interior walls, and clean solid flooring",
      "Lockable steel doors and weather-tight window frames for basic safety at night",
      "Clean mattresses and warm blankets so frail elders aren’t sleeping in the cold",
    ],
    deliverySteps: [
      {
        title: "Urgent Shelter Check",
        detail:
          "Local partners find elders and poor households surviving inside caving or flooded structures and document conditions before work begins.",
      },
      {
        title: "Local Materials & Builders",
        detail:
          "Roofing tin, timber, cement, steel doors, and paint are bought locally and built by neighborhood masons and carpenters.",
      },
      {
        title: "Roof-to-Floor Rebuild",
        detail:
          "Crews replace the roof, seal walls against rain and cold, install a locking door, and set up a clean bed and warm blankets.",
      },
      {
        title: "Before-and-After Proof",
        detail:
          "Finished homes are inspected with the resident and verified through before-and-after video and photo records.",
      },
    ],
    impactTiers: [
      {
        amount: 50,
        frequency: "either",
        title: "Warm Blankets & Dry Bedding",
        detail: "Equips a frail elder’s repaired room with a clean mattress, heavy blankets, and dry interior materials.",
      },
      {
        amount: 100,
        frequency: "either",
        title: "Roofing Tin & Waterproofing",
        detail: "Buys corrugated metal roofing sheets, ceiling boards, and cement to stop rain from flooding in.",
      },
      {
        amount: 250,
        frequency: "either",
        title: "Solid Walls & Lockable Steel Door",
        detail: "Covers masonry reinforcement, a sturdy locking steel entrance door, and local builder labor.",
      },
      {
        amount: 500,
        frequency: "either",
        title: "Anchor an Elder Home Rebuild",
        detail: "Funds a major roof-to-floor shelter rebuild keeping a frail elder dry, warm, and off the street.",
      },
    ],
    recommendedFrequency: "one-time",
    suggestedAmounts: [50, 100, 250, 500, 1000],
  },
  {
    slug: "sponsor-vulnerable-families",
    number: "03",
    pillar: "Survival & Homelessness Prevention",
    title: "Sponsoring Children, Elders & Widowed Mothers",
    shortTitle: "Family & Elder Sponsorship",
    tagline: "Monthly food and rent survival support keeping kids, elders, and widowed mothers off the street.",
    summary:
      "With food and rent costs skyrocketing in Ethiopia, widowed mothers, hungry children, and frail elders are one missed rent payment away from sleeping on the pavement. Monthly sponsorship covers basic survival needs—food staples and rent—so families survive indoors instead of becoming homeless.",
    beneficiaries: ["Hungry & at-risk children", "Widowed mothers", "Poor elders", "Families facing eviction"],
    heroPhoto: {
      src: "/media/photos/sponsorship-families.jpg",
      alt: "Widowed mothers, elders, and young children gathered with local community coordinators during sponsorship intake, blurred to protect family privacy",
      caption: "Widowed mothers, elders, and children registering for monthly food and rent survival support (faces blurred for privacy).",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/media/photos/sponsorship-families.jpg",
        alt: "Group of mothers, children, and elders gathered outside a local community center during sponsorship assessment, blurred for privacy",
        caption: "Local intake session with families struggling to afford daily food and room rent.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/sponsorship-mother-child.jpg",
        alt: "A child standing beside a community advocate in a white and blue Ethiopian shawl reviewing household survival needs, blurred for privacy",
        caption: "Checking each child and mother’s urgent food, rent, and health needs.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/sponsorship-mother-interview.jpg",
        alt: "A widowed mother wearing a traditional white netela shawl explaining her family’s struggle with food and rent costs, blurred for privacy",
        caption: "Listening directly to widowed mothers and elders facing hunger and eviction.",
        aspect: "landscape",
      },
    ],
    video: {
      fullSrc: "/media/videos/sponsorship-full.mp4",
      loopSrc: "/media/videos/sponsorship-loop.mp4",
      poster: "/media/photos/sponsorship-families.jpg",
      duration: "6:33",
      title: "Mothers, Elders & Children Fighting to Survive Rising Costs",
      description:
        "In this 6-minute field recording from Ethiopia, widowed mothers, caregivers, and elders describe how impossible food and rent have become—and how monthly support keeps their children fed and off the street.",
      privacyNote:
        "Faces in this interview are blurred to protect the privacy and safety of children, widowed mothers, and vulnerable families.",
    },
    needHeading: "With food and rent prices skyrocketing, one crisis pushes widowed mothers, kids, and elders onto the street.",
    needParagraphs: [
      "Life in Ethiopia has become overwhelmingly expensive. When a husband passes away, when an elder grows too weak to work, or when basic food prices double, a widowed mother is forced into an impossible choice: feed her children one meal today or pay rent on a single room. Miss rent, and the entire family is out on the street.",
      "Our sponsorship program steps in before a child, elder, or widowed mother becomes homeless. Through vetted local coordinators in Ethiopia, monthly gifts pay directly for survival basics—monthly food staples, modest room rent, urgent medicine, and school essentials—keeping vulnerable people alive, fed, and under a roof.",
    ],
    whatWeProvide: [
      "Monthly survival food staples (teff, grain, lentils, cooking oil, and basic nutrition for kids & elders)",
      "Basic room rent support so widowed mothers, children, and elders are not evicted onto the street",
      "Urgent clinic visits, basic medicine, and emergency crisis relief",
      "Basic school supplies and shoes so children aren’t forced to drop out and beg on the street",
    ],
    deliverySteps: [
      {
        title: "Household Survival Check",
        detail:
          "Registered local partners meet in person with widowed mothers, orphaned children’s caregivers, and isolated elders on the verge of hunger or eviction.",
      },
      {
        title: "Monthly Food & Rent Aid",
        detail:
          "Enrolled households receive dependable monthly food staples and rent support so they can eat daily and keep a roof overhead.",
      },
      {
        title: "Regular Family Check-Ins",
        detail:
          "Local coordinators check on each household monthly to make sure elders have medicine and children have food and remain in school.",
      },
      {
        title: "Verified Distribution Records",
        detail:
          "Partners log every food and rent disbursement with receipts while keeping vulnerable families’ identities private and safe.",
      },
    ],
    impactTiers: [
      {
        amount: 35,
        frequency: "monthly",
        title: "Monthly Survival Food Staples",
        detail: "Supplies essential monthly grain, lentils, and cooking oil so a hungry child, elder, or mother can eat every day.",
      },
      {
        amount: 75,
        frequency: "monthly",
        title: "Sponsor a Child, Elder, or Widowed Mother",
        detail: "Covers monthly food staples and basic rent/shelter support that stops someone in crisis from ending up homeless.",
      },
      {
        amount: 150,
        frequency: "monthly",
        title: "Keep a Whole Family Fed & Housed",
        detail: "Supports a widowed mother and her children each month with food, room rent, and basic health and school needs.",
      },
      {
        amount: 300,
        frequency: "either",
        title: "Emergency Eviction & Hunger Rescue",
        detail: "Covers urgent back rent and multi-month food supplies for a family or elder about to be forced onto the street.",
      },
    ],
    recommendedFrequency: "monthly",
    suggestedAmounts: [35, 75, 150, 300, 500],
  },
]);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
