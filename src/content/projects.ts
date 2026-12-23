import { z } from "zod";
import { ProjectSchema } from "@/lib/validation/schemas";
import type { Project } from "@/types";

export const projects: Project[] = z.array(ProjectSchema).parse([
  {
    slug: "feed-the-homeless",
    number: "01",
    pillar: "Emergency Hunger Relief",
    title: "Feeding the Homeless & Poor",
    shortTitle: "Feeding the Hungry",
    tagline: "A hot meal today for someone who hasn’t eaten.",
    summary:
      "Runaway food inflation has turned a single daily meal into a luxury. Your gift puts a hot, freshly cooked meal and clean water into hungry hands today.",
    beneficiaries: ["Unhoused people", "Hungry elders", "Families in crisis"],
    heroPhoto: {
      src: "/media/photos/feeding-platters.jpg",
      alt: "Rows of stainless steel platters filled with freshly cooked Ethiopian injera, lentil stew, yellow split peas, and vegetables",
      caption: "Freshly cooked platters prepared at dawn for hungry neighbors.",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/media/photos/feeding-platters.jpg",
        alt: "Dozens of stainless steel trays prepared with fresh injera, misir wot, shiro, cabbage, and potatoes",
        caption: "Prepared fresh at dawn: hot platters ready for distribution.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-sharing.jpg",
        alt: "Close-up of hands breaking injera and eating a hot meal together",
        caption: "For many guests, this is the only meal they will eat all day.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-plate-detail.jpg",
        alt: "Close-up detail of a filling plate of injera topped with warm stews and cooked vegetables",
        caption: "Hearty injera, protein-rich lentil stews, and cooked vegetables.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-waiting.jpg",
        alt: "Seated community members holding clean bottled drinking water before meal service begins",
        caption: "Clean, sealed drinking water served with every plate.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-community.jpg",
        alt: "Community feeding tent where hungry elders and unhoused neighbors gather for hot meals, blurred for privacy",
        caption: "Frontline community meal service (faces blurred for privacy).",
        aspect: "landscape",
      },
    ],
    video: {
      fullSrc: "/media/videos/feeding-full.mp4",
      loopSrc: "/media/videos/feeding-loop.mp4",
      poster: "/media/photos/feeding-platters.jpg",
      duration: "0:46",
      title: "Inside a Frontline Meal Kitchen in Ethiopia",
      description:
        "See dozens of hot meals cooked from scratch and served with clean water to elders and people surviving on the street.",
      privacyNote: "Wide crowd shots are blurred to protect the privacy of guests receiving meals.",
    },
    needHeading: "No one should go an entire day on an empty stomach.",
    needParagraphs: [
      "Across Ethiopia, the price of teff, lentils, cooking oil, and bread has surged out of reach—forcing homeless neighbors and frail elders through entire days without eating.",
      "Every morning, our local kitchens buy fresh market staples, cook hot meals from scratch, and serve full portions and sealed water to people with nowhere else to turn.",
    ],
    whatWeProvide: [
      "Hot injera, lentil stews & cooked vegetables",
      "Sealed bottled drinking water with every plate",
      "Priority relief for hungry elders, mothers & kids",
      "100% receipt-verified local market purchases",
    ],
    deliverySteps: [
      {
        title: "Dawn Market Buy",
        detail: "Fresh teff, lentils, oil & vegetables bought locally.",
      },
      {
        title: "Cooked From Scratch",
        detail: "Prepared hot the same morning in local kitchens.",
      },
      {
        title: "Empty Plates Filled",
        detail: "Full hot portions & clean water served to the hungry.",
      },
      {
        title: "Every Meal Verified",
        detail: "Receipts, meal counts & field video logged.",
      },
    ],
    impactTiers: [
      {
        amount: 25,
        frequency: "either",
        title: "Fill Empty Plates Today",
        detail: "Puts hot meals and clean water in front of hungry elders and unhoused people.",
      },
      {
        amount: 50,
        frequency: "either",
        title: "Stock the Morning Kitchen",
        detail: "Buys fresh market teff, lentils, vegetables, oil, and bottled water.",
      },
      {
        amount: 100,
        frequency: "either",
        title: "Power a Community Feeding",
        detail: "Feeds dozens of hungry people with freshly cooked platters and clean water.",
      },
      {
        amount: 250,
        frequency: "either",
        title: "Sustain Frontline Hunger Relief",
        detail: "Funds multi-day hot meal outreach for neighborhoods in acute hunger.",
      },
    ],
    recommendedFrequency: "one-time",
    suggestedAmounts: [25, 50, 100, 250, 500],
  },
  {
    slug: "shelter-elders-and-poor",
    number: "02",
    pillar: "Urgent Shelter Rescue",
    title: "Sheltering Elders & the Poor",
    shortTitle: "Sheltering Elders",
    tagline: "Pulling frail elders out of the rain and cold.",
    summary:
      "Frail elders are sleeping under caving roofs and torn tarps as rains flood their floors. Your gift rebuilds solid walls, tin roofs, and locking doors.",
    beneficiaries: ["Frail elders", "Isolated seniors", "Destitute households"],
    heroPhoto: {
      src: "/media/photos/shelter-elder-portrait.jpg",
      alt: "An elderly Ethiopian mother wearing a white woven netela shawl inside her newly rebuilt, dry home",
      caption: "Safe from the rain: an elderly mother inside her rebuilt home.",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/media/photos/shelter-elder-portrait.jpg",
        alt: "Portrait of an elderly Ethiopian woman in a white netela shawl inside her newly repaired room",
        caption: "Dry walls, a solid roof, and warmth restored.",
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
        caption: "After: sealed ceiling, dry walls, and warm new bedding.",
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
      title: "Before & After: Rescuing an Elder From a Collapsing Shack",
      description:
        "Watch a rain-flooded shack (የድሮው ቤት) transformed into a dry, secure home (የታደሰው ቤት).",
    },
    beforeAfter: {
      heading: "From Collapsing Shack to Safe, Dry Home",
      summary:
        "Local builders tear out rotting wood and tarps and rebuild from roof to floor.",
      before: {
        label: "Before Rescue",
        src: "/media/photos/shelter-before-repair.jpg",
        alt: "Fractured roof beams, torn plastic sheeting, and crumbling mud wall before home repair",
        caption: "Rotting beams, leaking tarps, and caving mud walls.",
        aspect: "portrait",
      },
      afterExterior: {
        label: "After · Sealed Exterior",
        src: "/media/photos/shelter-renovated-doorway.jpg",
        alt: "Freshly cemented exterior wall and painted steel door of the rebuilt elder home",
        caption: "Reinforced cement walls, new tin roof, and steel door.",
        aspect: "portrait",
      },
      afterInterior: {
        label: "After · Dry & Warm",
        src: "/media/photos/shelter-renovated-interior.jpg",
        alt: "Freshly painted interior walls and a clean bed made with new blankets and quilt",
        caption: "Dry walls, finished ceiling, and clean warm blankets.",
        aspect: "landscape",
      },
    },
    needHeading: "A collapsing roof turns heavy rain and cold nights deadly.",
    needParagraphs: [
      "Isolated elders with zero income are trapped in rotting mud-and-tarp shacks that flood whenever storms hit—unable to afford a single sheet of tin or bag of cement.",
      "Our local masons tear out caving roofs, seal walls against wind and rain, hang a locking steel door, and provide a dry mattress and heavy blankets.",
    ],
    whatWeProvide: [
      "Corrugated tin roof & waterproof ceiling",
      "Reinforced cement walls & dry flooring",
      "Lockable steel door & weather-tight windows",
      "Clean mattress & heavy warm blankets",
    ],
    deliverySteps: [
      {
        title: "Find Urgent Risk",
        detail: "Locate elders trapped in caving, rain-flooded shacks.",
      },
      {
        title: "Local Masons & Tin",
        detail: "Source roofing sheets, cement & steel doors locally.",
      },
      {
        title: "Roof-to-Floor Rebuild",
        detail: "Seal the roof, walls & door; add a warm bed.",
      },
      {
        title: "Filmed Before & After",
        detail: "Every rebuilt home verified on camera with the elder.",
      },
    ],
    impactTiers: [
      {
        amount: 50,
        frequency: "either",
        title: "Dry Mattress & Warm Blankets",
        detail: "Gets a frail elder off a cold damp floor into warm bedding.",
      },
      {
        amount: 100,
        frequency: "either",
        title: "Stop the Rain From Flooding In",
        detail: "Buys corrugated tin roofing sheets and waterproof cement plaster.",
      },
      {
        amount: 250,
        frequency: "either",
        title: "Solid Walls & Locking Door",
        detail: "Funds masonry reinforcement, local builders, and a secure steel door.",
      },
      {
        amount: 500,
        frequency: "either",
        title: "Rescue an Elder’s Home",
        detail: "Anchors a roof-to-floor rebuild keeping a frail elder dry and safe.",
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
    tagline: "Stopping hunger and eviction before a family hits the street.",
    summary:
      "A widowed mother shouldn’t have to choose between feeding her child or losing her room. Monthly support covers food and rent before a family hits the street.",
    beneficiaries: ["At-risk children", "Widowed mothers", "Frail elders", "Families facing eviction"],
    heroPhoto: {
      src: "/media/photos/sponsorship-families.jpg",
      alt: "Widowed mothers, elders, and young children gathered with local coordinators during intake, blurred for privacy",
      caption: "Mothers, children, and elders receiving monthly food and rent lifelines.",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/media/photos/sponsorship-families.jpg",
        alt: "Group of mothers, children, and elders gathered outside a local center during intake, blurred for privacy",
        caption: "Families pushed to the edge by runaway food and rent prices.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/sponsorship-mother-child.jpg",
        alt: "A child standing beside a community advocate reviewing household survival needs, blurred for privacy",
        caption: "Stepping in early so children stay fed, housed, and in school.",
        aspect: "landscape",
      },
      {
        src: "/media/photos/sponsorship-mother-interview.jpg",
        alt: "A widowed mother in a white netela shawl explaining her struggle with food and rent costs, blurred for privacy",
        caption: "Widowed mothers fighting to keep a roof over their children.",
        aspect: "landscape",
      },
    ],
    video: {
      fullSrc: "/media/videos/sponsorship-full.mp4",
      loopSrc: "/media/videos/sponsorship-loop.mp4",
      poster: "/media/photos/sponsorship-families.jpg",
      duration: "6:33",
      title: "“Eat Today, or Lose Our Room”: Mothers on the Brink",
      description:
        "Hear widowed mothers and elders explain how crushing prices pushed them to the edge—and how monthly aid keeps their children off the street.",
      privacyNote: "Faces are blurred to protect the safety and privacy of children and mothers.",
    },
    needHeading: "One missed rent payment puts a mother and her children on the pavement.",
    needParagraphs: [
      "When a breadwinner dies and food prices double, widowed mothers and frail elders face an impossible choice: buy food for tonight, or pay rent on a single room.",
      "Your monthly sponsorship steps in before eviction happens—delivering staple grain, cooking oil, room rent, urgent medicine, and school supplies every single month.",
    ],
    whatWeProvide: [
      "Monthly grain, lentils, oil & child food staples",
      "Emergency room rent that stops street eviction",
      "Urgent clinic care & essential medicine",
      "Shoes & school basics so kids stay off the street",
    ],
    deliverySteps: [
      {
        title: "Verify Urgent Crisis",
        detail: "Meet widows, kids & elders facing imminent eviction.",
      },
      {
        title: "Monthly Food + Rent",
        detail: "Deliver staple food & pay room rent every month.",
      },
      {
        title: "Health & School Check",
        detail: "Keep kids fed in school and elders treated.",
      },
      {
        title: "Receipt-Backed Proof",
        detail: "Every monthly payout logged while protecting privacy.",
      },
    ],
    impactTiers: [
      {
        amount: 35,
        frequency: "monthly",
        title: "Keep Food on the Table",
        detail: "Delivers monthly grain, lentils, and oil so a child or elder eats daily.",
      },
      {
        amount: 75,
        frequency: "monthly",
        title: "Save Someone From the Street",
        detail: "Covers monthly food and rent support for a child, elder, or widowed mother.",
      },
      {
        amount: 150,
        frequency: "monthly",
        title: "Protect an Entire Family",
        detail: "Keeps a widowed mother and her children fed, housed, and in school.",
      },
      {
        amount: 300,
        frequency: "either",
        title: "Emergency Eviction Rescue",
        detail: "Pays urgent back rent and food supplies to stop an immediate eviction.",
      },
    ],
    recommendedFrequency: "monthly",
    suggestedAmounts: [35, 75, 150, 300, 500],
  },
]);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
