import { ShowcaseArea } from "@/types";
import { ShowcaseAreaSchema } from "@/lib/validation/schemas";

export const initialShowcases: ShowcaseArea[] = [
  {
    id: "showcase-children",
    slug: "child-and-orphan-care",
    title: "Child & Orphan Care",
    tag: "Initial Showcase",
    blurb: "Nourishment, clothing, school supplies, and family-based care.",
    summary:
      "Supporting orphaned and vulnerable children through vetted local partners so they stay nourished, clothed, and enrolled in school within caring homes.",
    cover: "/home/campaign-orphans.jpg",
    alt: "Three young children seated together on a sunlit doorstep in Ethiopia",
  },
  {
    id: "showcase-basic-needs",
    slug: "food-and-medical-relief",
    title: "Food & Medical Relief",
    tag: "Initial Showcase",
    blurb: "Essential food staples, clean water, and life-saving medicine.",
    summary:
      "Delivering foundational groceries, nutritional support, and critical medication to impoverished elders and families facing severe hardship.",
    cover: "/home/feat-medical.jpg",
    alt: "An elder smiling warmly in a sunlit clinic room while holding a caregiver's hands",
  },
  {
    id: "showcase-street-dignity",
    slug: "street-dignity-and-outreach",
    title: "Street Dignity & Care",
    tag: "Initial Showcase",
    blurb: "Cleanup, fresh clothing, hot meals, and compassionate outreach.",
    summary:
      "Helping unhoused individuals living on the streets regain health and human dignity through hygiene care, clean apparel, and nourishing meals.",
    cover: "/home/campaign-emergency.jpg",
    alt: "A father and children standing together outside a modest home in warm evening light",
  },
  {
    id: "showcase-mothers-livelihoods",
    slug: "mothers-small-business",
    title: "Mothers & Small Business",
    tag: "Initial Showcase",
    blurb: "Seed tools enabling mothers to sustain their families with dignity.",
    summary:
      "Equipping impoverished mothers with modest trade tools and startup supplies so they can step away from street survival into self-sustaining livelihoods.",
    cover: "/home/campaign-business.jpg",
    alt: "An Ethiopian woman in traditional white shawl smiling while milling golden grain in sunlight",
  },
];

export function getAllShowcases(): ShowcaseArea[] {
  return initialShowcases;
}

export function validateShowcases(): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  for (const item of initialShowcases) {
    const res = ShowcaseAreaSchema.safeParse(item);
    if (!res.success) {
      errors.push(
        `Showcase "${item.id}": ${res.error.issues.map((i) => i.message).join(", ")}`
      );
    }
  }
  return {
    valid: errors.length === 0,
    errors,
  };
}
