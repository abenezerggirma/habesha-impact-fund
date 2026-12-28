import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DonorThanks } from "@/components/home/donor-thanks";
import { ProgramCard } from "@/components/projects/program-card";
import { siteConfig } from "@/config/site";
import { getProject, MEAL_COST } from "@/content/projects";
import { topDonors } from "@/content/top-donors";

const EXAMPLE_GIFT = 50;
const PEOPLE_FED = EXAMPLE_GIFT / MEAL_COST;

/** The two causes on the homepage: only their film and this title. */
const FEATURED = [
  ["sponsor-vulnerable-families", "Sponsor a Child or an Elder Program"],
  ["shelter-elders-and-poor", "Shelter a Mother, an Elder or a Family Program"],
] as const;

const FOCUS_AREAS: { title: string; text: string; people?: [who: string, help: string][] }[] = [
  {
    title: "Care for children and elders",
    text: "The basics, for people who have no one to lean on.",
    people: [
      ["Children", "Meals, clothes and a place in school."],
      ["Elders", "Food and medicine when they can’t support themselves."],
      ["Shelter", "A safe, dry home for elders, and for mothers with children."],
    ],
  },
  {
    title: "Economic empowerment",
    text: "Help for mothers and others in need to start a small business that can keep supporting their families.",
  },
  {
    title: "Education support",
    text: "Uniforms, books and supplies, so children can go to school and stay there.",
  },
  {
    title: "Emergency relief",
    text: "Hot meals for people who have nothing to eat today.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Opening */}
      <section className="bg-gradient-to-b from-alabaster to-canvas pt-10 pb-12 md:pt-16 md:pb-14">
        <div className="container-wide grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-14">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-serif text-xl text-gold-deep md:text-2xl">{siteConfig.tagline}</p>
            <h1 className="mt-3">Standing with children, mothers and elders in Ethiopia.</h1>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <p className="text-lg leading-snug font-semibold text-ink">
              We focus on sponsorship for children and elders, safe shelter, education, small
              businesses for mothers, and emergency meals.
            </p>
            <p className="lead mt-3">
              Your donation goes directly to the people. Our Board pays the business expenses.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/donate" className="btn-primary max-sm:!px-5">
                Donate now
                <ArrowUpRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </Link>
              <Link href="/projects" className="btn-secondary max-sm:!px-5">
                Explore causes
              </Link>
            </div>
          </div>
        </div>
      </section>

      <DonorThanks donors={topDonors} />

      {/* Causes */}
      <section id="programs" aria-labelledby="programs-heading" className="pb-16 md:pb-24">
        <div className="container-wide">
          <h2 id="programs-heading">Featured causes</h2>
          <div className="mt-6 grid gap-7 md:mt-8 md:grid-cols-2">
            {FEATURED.map(([slug, title]) => (
              <ProgramCard key={slug} project={getProject(slug)!} titleOnly={title} />
            ))}
          </div>
          <div className="mt-8 md:mt-10 md:text-center">
            <Link
              href="/projects"
              className="btn-secondary !min-h-14 !border-ink !text-lg max-md:w-full md:!px-10"
            >
              See all causes
              <ArrowRight className="h-5 w-5 text-gold-deep" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* About us */}
      <section
        aria-labelledby="about-heading"
        className="border-t border-stone-deep/80 bg-alabaster py-16 md:py-24"
      >
        <div className="container-wide">
          <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-7">
              <h2 id="about-heading">About us</h2>
              <p className="lead mt-4">
                Habesha Impact is a registered U.S. nonprofit, here to give back when people in
                Ethiopia need it most.
              </p>
              <p className="lead mt-4">
                Many of us living abroad want to help, but it’s hard to know who to trust. We are
                the link. You give here, and nonprofits we work with in Ethiopia deliver the help
                there.
              </p>
              <Link
                href="/about"
                className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-ink transition-colors hover:text-gold-deep"
              >
                Read our story
                <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
              </Link>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/photos/feeding-sharing.jpg"
              alt="Hands breaking injera and sharing a freshly prepared meal in Ethiopia"
              loading="lazy"
              className="aspect-16/10 w-full rounded-2xl border border-stone-deep object-cover shadow-soft lg:col-span-5"
            />
          </div>

          <div className="mt-12 grid gap-10 border-t border-stone-deep pt-10 md:mt-16 md:grid-cols-2 md:gap-0 md:divide-x md:divide-stone-deep md:pt-12">
            <div className="md:pr-12">
              <h3>
                <span className="block text-6xl leading-none lg:text-7xl">100%</span>{" "}
                <span className="mt-3 block text-2xl">tax-deductible</span>
              </h3>
              <p className="mt-2 max-w-md text-base leading-relaxed text-muted">
                Habesha Impact Fund is a registered U.S. 501(c)(3) nonprofit. You can get a written
                receipt for every donation and deduct it from your taxes as the law allows.
              </p>
            </div>
            <div className="md:pl-12">
              <h3>
                <span className="block text-6xl leading-none lg:text-7xl">100%</span>{" "}
                <span className="mt-3 block text-2xl">volunteer-run</span>
              </h3>
              <p className="mt-2 max-w-md text-base leading-relaxed text-muted">
                Everyone on our team is a volunteer. We give our own time and resources, and we stay
                with each project on the ground until the work is done.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section
        aria-labelledby="focus-heading"
        className="border-t border-stone-deep/80 py-16 md:py-24"
      >
        <div className="container-wide grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <p className="font-semibold text-gold-deep">What we do</p>
            <h2 id="focus-heading" className="mt-2">
              Our focus areas
            </h2>
            <p className="lead mt-4">
              Food and shelter for people in need now, and a way for families to support themselves.
            </p>
          </div>

          <ul className="min-w-0 divide-y divide-stone-deep border-y border-stone-deep lg:col-span-8">
            {FOCUS_AREAS.map(({ title, text, people }) => (
              <li key={title} className="py-7 md:py-9">
                <h3 className="text-2xl leading-snug md:text-3xl">{title}</h3>
                <p className="mt-2 max-w-xl text-base leading-relaxed text-ink-soft">{text}</p>
                {people ? (
                  <dl className="mt-5 grid gap-4 sm:grid-cols-3 sm:gap-6">
                    {people.map(([who, help]) => (
                      <div key={who} className="border-l-2 border-gold-light pl-4">
                        <dt className="font-semibold text-ink">{who}</dt>
                        <dd className="mt-0.5 text-base leading-snug text-muted">{help}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        aria-labelledby="process-heading"
        className="border-t border-stone-deep/80 bg-alabaster py-16 md:py-24"
      >
        <div className="container-wide">
          <h2 id="process-heading">Your whole gift reaches people</h2>

          <ol className="mt-9 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-stone-deep">
            <li className="md:pr-10">
              <p className="font-serif text-7xl leading-none text-ink lg:text-8xl">
                ${EXAMPLE_GIFT}
              </p>
              <p className="mt-5 text-lg font-semibold text-ink">You give</p>
              <p className="mt-1 text-base text-muted">Tax-deductible in the U.S.</p>
            </li>
            <li className="md:px-10">
              <p className="font-serif text-7xl leading-none text-ink lg:text-8xl">$0</p>
              <p className="mt-5 text-lg font-semibold text-ink">We take out</p>
              <p className="mt-1 text-base text-muted">
                Our Board pays the platform fees and other business expenses.
              </p>
            </li>
            <li className="col-span-2 md:col-span-1 md:pl-10">
              <div aria-hidden="true" className="grid w-fit grid-cols-10 gap-1.5">
                {Array.from({ length: PEOPLE_FED }, (_, plate) => (
                  <span
                    key={plate}
                    className="h-5 w-5 rounded-full md:h-3.5 md:w-3.5 lg:h-5 lg:w-5 border-2 border-gold bg-gold-light"
                  />
                ))}
              </div>
              <p className="mt-5 text-lg font-semibold text-ink">{PEOPLE_FED} people eat</p>
              <p className="mt-1 text-base text-muted">
                One plate each. The other projects work the same way.
              </p>
            </li>
          </ol>

          <Link
            href="/transparency"
            className="mt-8 inline-flex min-h-11 items-center gap-1.5 text-base md:mt-12 font-semibold text-ink transition-colors hover:text-gold-deep"
          >
            See where your money goes
            <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
