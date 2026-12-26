import { z } from "zod";
import { ProjectSchema } from "@/lib/validation/schemas";
import type { ImpactTier, Project } from "@/types";

/** What one hot meal costs, in USD. Every "feeds N people" figure comes from this. */
export const MEAL_COST = 1.25;

/** What follows the price. Only Sponsor sets a frequency: $10 a month, or $120 once for a year. */
export const TIER_PERIOD: Record<ImpactTier["frequency"], string> = {
  monthly: " a month",
  "one-time": " for a year",
  either: "",
};

export const projects: Project[] = z.array(ProjectSchema).parse([
  {
    slug: "sponsor-vulnerable-families",
    number: "01",
    pillar: "$10 a month, or $120 for a year",
    title: "Sponsor a child or an elder",
    shortTitle: "Sponsor",
    tagline: "$10 a month helps a child, an elder or someone in need get by.",
    summary:
      "One-to-one support. Your $10 a month will help one child or one elder in Ethiopia with food, school or medicine.",
    heroPhoto: {
      src: "/media/photos/sponsorship-families.jpg",
      alt: "Mothers, elders and children standing together, faces blurred",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/media/photos/sponsorship-mother-child.jpg",
        alt: "Children and mothers gathered outside a building, faces blurred",
        aspect: "landscape",
      },
      {
        src: "/media/photos/sponsorship-mother-interview.jpg",
        alt: "A mother in a white netela speaking, face blurred",
        aspect: "landscape",
      },
    ],
    video: {
      fullSrc: "/media/videos/sponsorship-full.mp4",
      loopSrc: "/media/videos/sponsorship-loop.mp4",
      poster: "/media/photos/sponsorship-families.jpg",
      duration: "4:53",
      title: "Mothers, children and elders who need someone.",
    },
    needHeading: "Some people have no one to lean on.",
    needParagraphs: [
      "$10 a month helps an orphaned child eat, get clothes, go to school and see a doctor. It gives them a second chance.",
      "It can help an elder with food and medicine, a mother with a new baby, or someone too sick to work. Give every month, or pay $120 once for the whole year.",
    ],
    deliverySteps: [
      { title: "You give", detail: "$10 a month, or $120 once for the year." },
      {
        title: "Someone is chosen",
        detail: "A child, an elder or someone in need.",
      },
      { title: "Help comes monthly", detail: "Food, clothes, school or medicine." },
      { title: "They get a chance", detail: "In school, or safe at home." },
    ],
    impactTiers: [
      {
        amount: 10,
        frequency: "monthly",
        title: "Helps one person every month",
        detail: "A child, an elder or someone in need.",
      },
      {
        amount: 120,
        frequency: "one-time",
        title: "Helps one person for a whole year",
        detail: "Pay once, and the year is covered.",
      },
    ],
    recommendedFrequency: "monthly",
  },
  {
    slug: "shelter-elders-and-poor",
    number: "02",
    pillar: "From $150",
    title: "Shelter a mother, an elder or a family",
    shortTitle: "Shelter",
    tagline: "Every gift goes toward a safe home.",
    summary:
      "Some mothers with children, and some elders, are homeless or sleep under a roof that leaks. Your gift will help give them a safe place to live.",
    heroPhoto: {
      src: "/media/photos/shelter-mother-doorway.jpg",
      alt: "A mother in a blue headscarf raising her hand, with her children around her, faces blurred",
      aspect: "landscape",
    },
    gallery: [],
    video: {
      fullSrc: "/media/videos/sheltering-full.mp4",
      loopSrc: "/media/videos/sheltering-loop.mp4",
      poster: "/media/photos/shelter-mother-doorway.jpg",
      duration: "2:19",
      title: "A safe place for a mother and her children.",
    },
    needHeading: "A dry roof and a safe place to sleep.",
    needParagraphs: [
      "Some elders live alone under plastic sheets and rotting beams. When it rains, it rains inside, and one sheet of roofing is more than they can pay for.",
      "Some mothers live this way with their children. $150 helps with a mobile home. $250 helps with a bigger repair.",
    ],
    deliverySteps: [
      { title: "You give", detail: "From $150, for a mobile home or a repair." },
      { title: "Someone is chosen", detail: "A mother, an elder or a family." },
      { title: "Work is done locally", detail: "Local builders and local materials." },
      { title: "They sleep dry", detail: "A safe home, out of the rain." },
    ],
    impactTiers: [
      {
        amount: 150,
        title: "Helps with a mobile home",
        detail: "For a mother, an elder or a family.",
      },
      {
        amount: 250,
        title: "Helps with a bigger home repair",
        detail: "Roof, walls, a door and a dry bed.",
      },
      {
        amount: 500,
        title: "Helps repair two homes",
        detail: "For mothers, elders or families.",
      },
    ],
    recommendedFrequency: "one-time",
  },
  {
    slug: "feed-the-homeless",
    number: "03",
    pillar: "From $25 for 20 people",
    title: "Help someone eat today",
    shortTitle: "Meals",
    tagline: "Give a hot meal in your name, or your family’s name.",
    summary:
      "Food has become too expensive for many people back home. Give 20 people or more a hot meal, in your name or your family’s name.",
    heroPhoto: {
      src: "/media/photos/feeding-platters.jpg",
      alt: "Rows of steel plates filled with injera, lentil stew and vegetables",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/media/photos/feeding-sharing.jpg",
        alt: "Hands tearing injera and eating from full plates",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-waiting.jpg",
        alt: "People seated with bottled water, waiting for a meal",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-plate-detail.jpg",
        alt: "A full plate of injera with stews and cooked vegetables",
        aspect: "landscape",
      },
      {
        src: "/media/photos/feeding-community.jpg",
        alt: "A large group of people gathered under a tent for a meal",
        aspect: "landscape",
      },
    ],
    video: {
      fullSrc: "/media/videos/feeding-full.mp4",
      loopSrc: "/media/videos/feeding-loop.mp4",
      poster: "/media/photos/feeding-platters.jpg",
      duration: "0:46",
      title: "$1.25 fills one of these plates.",
    },
    needHeading: "When food costs this much, many people go without.",
    needParagraphs: [
      "You know what teff and oil cost back home now. For someone with no income, even one meal a day is hard to find.",
      "$25 feeds 20 people, in your name or your family’s name. $50 feeds 40.",
    ],
    deliverySteps: [
      { title: "You give", detail: "$25 is enough for 20 people." },
      { title: "Food is bought", detail: "Teff, lentils, oil and vegetables, bought locally." },
      { title: "Meals are cooked", detail: "Hot food, made in local kitchens." },
      { title: "People eat", detail: "A full plate and clean water for each person." },
    ],
    impactTiers: [
      {
        amount: 25,
        title: "Feeds 20 people",
        detail: "One hot meal each.",
      },
      {
        amount: 50,
        title: "Feeds 40 people",
        detail: "One hot meal each.",
      },
      {
        amount: 100,
        title: "Feeds 80 people",
        detail: "One hot meal each.",
      },
    ],
    recommendedFrequency: "one-time",
  },
  {
    slug: "help-mothers-start-a-business",
    number: "04",
    pillar: "From $150",
    title: "Help a mother start a small business",
    shortTitle: "Business",
    tagline: "Every gift goes toward a mother’s small business.",
    summary:
      "Some mothers are raising children with no income. Your gift will help one start a small business and feed her children herself.",
    heroPhoto: {
      src: "/media/photos/business-sewing-machine.jpg",
      alt: "A black sewing machine being tested on a wooden workbench",
      aspect: "landscape",
    },
    gallery: [],
    video: {
      fullSrc: "/media/videos/business-full.mp4",
      loopSrc: "/media/videos/business-loop.mp4",
      poster: "/media/photos/business-sewing-machine.jpg",
      duration: "0:44",
      title: "A sewing machine can feed a family.",
      aspect: "portrait",
    },
    needHeading: "A way to earn, so her children eat.",
    needParagraphs: [
      "A meal helps a family today. A small business can help a mother feed her children every day.",
      "$150 helps one mother start tailoring, or selling small goods on the street. $200 helps her start a candle-making business.",
    ],
    deliverySteps: [
      { title: "You give", detail: "From $150, for one mother." },
      { title: "Someone is chosen", detail: "A mother raising children with no income." },
      { title: "She gets set up", detail: "Sewing tools, goods to sell or candle supplies." },
      { title: "She earns", detail: "She can feed her children herself." },
    ],
    impactTiers: [
      {
        amount: 150,
        title: "Helps a mother start tailoring or street selling",
        detail: "Sewing clothes, or selling small goods.",
      },
      {
        amount: 200,
        title: "Helps a mother start a candle-making business",
        detail: "She makes candles and sells them herself.",
      },
      {
        amount: 500,
        title: "Helps up to 3 people start a business",
        detail: "Mothers, or other people in need.",
      },
    ],
    recommendedFrequency: "one-time",
  },
]);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
