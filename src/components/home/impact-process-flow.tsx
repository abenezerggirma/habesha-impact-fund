"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  GiftTable,
  Goods,
  ProgramDrawing,
  ReportDrawing,
  ThankYouDrawing,
} from "@/components/home/gift-illustrations";
import { getProject, TIER_PERIOD } from "@/content/projects";
import { cn, formatCurrency } from "@/lib/utils";

const PROGRAMS = [
  {
    slug: "sponsor-vulnerable-families",
    label: "Sponsor",
    startAt: 10,
    buys: "It pays for the basics",
    detail: "Food, clothes, school or medicine.",
    photo: "/media/photos/sponsorship-mother-child.jpg",
  },
  {
    slug: "shelter-elders-and-poor",
    label: "Shelter",
    startAt: 150,
    buys: "It pays for a home",
    detail: "A mobile home, or a roof, walls or a door.",
    photo: "/media/photos/shelter-renovated-doorway.jpg",
  },
  {
    slug: "feed-the-homeless",
    label: "Meals",
    startAt: 50,
    buys: "It buys food",
    detail: "Teff, lentils, oil and vegetables from local markets.",
    photo: "/media/photos/feeding-sharing.jpg",
  },
  {
    slug: "help-mothers-start-a-business",
    label: "Business",
    startAt: 150,
    buys: "It pays for set-up",
    detail: "Sewing tools, goods to sell or candle supplies.",
    photo: "/media/photos/business-sewing-machine.jpg",
  },
] as const;

/** Opens on meals, to carry on the homepage's $50 example. */
const OPENING = PROGRAMS[2];

/* The thread. Wide screens get one loop on a 1200 x 760 scene: out along the top, home along the bottom. */
const LOOP =
  "M70 254C70 120 130 70 250 70H735C790 70 815 105 835 150L850 480C800 520 740 500 690 506Q650 514 606 512Q513 530 421 512Q328 530 236 512C130 500 70 450 70 358";

/* Phones get the same journey running down the page, in pieces 320 wide that join up. */
const PHONE_OUT = "M36 0C36 28 58 32 88 32H262C300 32 306 70 296 210";
const PHONE_LINE = "M36 0C36 24 42 26 52 26Q104 38 156 26Q208 38 260 26C300 20 314 34 314 66";
const PHONE_HOME = "M314 0C314 26 284 14 284 40";

/** When a thing arrives: seconds into the opening on a wide screen, and after it scrolls in on a phone. */
const at = (wide: number, phone = 0) =>
  ({ "--at": `${wide}s`, "--at-phone": `${phone}s` }) as React.CSSProperties;

function You({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative grid aspect-square w-[22.5cqw] shrink-0 place-items-center rounded-full bg-ink font-serif text-[7cqw] text-white lg:absolute lg:w-[7.667%] lg:text-[2.2cqw]",
        className
      )}
    >
      You
    </div>
  );
}

function PhoneThread({ d, height, coin }: { d: string; height: number; coin?: string }) {
  return (
    <div data-reveal aria-hidden="true" className="absolute inset-x-0 top-0 lg:hidden">
      <svg viewBox={`0 0 320 ${height}`} fill="none" className="block w-full overflow-visible">
        <path
          d={d}
          pathLength={1}
          className="gift-thread stroke-gold"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {coin ? (
          <path
            key={coin}
            d={d}
            pathLength={1}
            className="gift-coin stroke-ink"
            strokeWidth="16"
            strokeLinecap="round"
          />
        ) : null}
      </svg>
    </div>
  );
}

function Hanging({
  title,
  detail,
  className,
  tilt,
  arrives,
  children,
}: {
  title: string;
  detail: string;
  className: string;
  tilt: number;
  arrives: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <li
      className={cn(
        "relative flex flex-col items-center lg:absolute lg:top-[66.4%] lg:block lg:w-[14.2%]",
        className
      )}
    >
      <div data-reveal className="w-[27.5cqw] lg:w-[66%]" style={arrives}>
        <div className="gift-swing relative" style={{ rotate: `${tilt}deg` }}>
          <div className="border border-stone-deep bg-canvas shadow-[0_14px_22px_-12px_rgb(23_22_20/0.35)]">
            {children}
          </div>
          <span
            aria-hidden="true"
            className="absolute -top-2 left-1/2 h-5 w-2 -translate-x-1/2 rounded-xs bg-gold-deep"
          />
        </div>
      </div>
      <p className="mt-3 text-center text-[0.9375rem] leading-tight font-bold text-balance text-ink lg:mt-4 lg:text-left lg:text-[max(0.9375rem,1.35cqw)]">
        {title}
      </p>
      <p className="mt-0.5 hidden leading-snug text-muted lg:block lg:text-[max(0.8125rem,1.18cqw)]">
        {detail}
      </p>
    </li>
  );
}

export function ImpactProcessFlow() {
  const [program, setProgram] = React.useState<(typeof PROGRAMS)[number]>(OPENING);
  const [amount, setAmount] = React.useState<number>(OPENING.startAt);
  const sceneRef = React.useRef<HTMLDivElement>(null);

  // Play the opening once, when it is on screen. Without this effect everything is simply visible.
  React.useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const parts = [...scene.querySelectorAll<HTMLElement>("[data-reveal]")];
    const wide = window.matchMedia("(min-width: 64rem)").matches;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          // Wide screens show the whole loop at once; on a phone each part waits for its turn.
          for (const part of wide ? parts : [entry.target as HTMLElement]) {
            part.dataset.reveal = "play";
          }
        }
      },
      { threshold: 0.3 }
    );
    for (const part of parts) part.dataset.reveal = "wait";
    for (const target of wide ? [scene] : parts) observer.observe(target);

    return () => {
      observer.disconnect();
      for (const part of parts) part.dataset.reveal = "";
    };
  }, []);

  const project = getProject(program.slug)!;
  const outcome = project.impactTiers.find((tier) => tier.amount === amount)!;
  const monthly = outcome.frequency === "monthly";
  const price = formatCurrency(amount);
  const period = TIER_PERIOD[outcome.frequency];
  const choice = `${program.slug}-${amount}`;

  return (
    <div>
      <div className="mx-auto flex max-w-md flex-col gap-7 lg:max-w-none lg:flex-row lg:justify-between">
        <div role="group" aria-labelledby="flow-program">
          <p id="flow-program" className="mb-3 font-semibold text-ink">
            Choose the cause you want to donate to
          </p>
          <div className="grid grid-cols-2 gap-2.5 lg:flex lg:gap-2">
            {PROGRAMS.map((item) => (
              <button
                key={item.slug}
                type="button"
                aria-pressed={item === program}
                onClick={() => {
                  setProgram(item);
                  setAmount(item.startAt);
                }}
                className="flex min-h-18 cursor-pointer items-center gap-1.5 rounded-2xl border border-stone-deep bg-canvas px-1.5 text-base font-semibold text-ink shadow-sm transition-colors hover:border-gold aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white min-[24rem]:gap-3 min-[24rem]:px-4 min-[24rem]:text-lg lg:min-h-16 lg:gap-2 lg:pr-4 lg:pl-2.5 lg:text-base"
              >
                <ProgramDrawing slug={item.slug} />
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div role="group" aria-labelledby="flow-amount">
          <p id="flow-amount" className="mb-3 font-semibold text-ink">
            How much?
          </p>
          <div className="flex items-center gap-4 lg:gap-2.5">
            {project.impactTiers.map((tier) => (
              <button
                key={tier.amount}
                type="button"
                aria-pressed={tier === outcome}
                aria-label={`${formatCurrency(tier.amount)}${TIER_PERIOD[tier.frequency]}`}
                onClick={() => setAmount(tier.amount)}
                className="grid h-18 w-18 cursor-pointer place-content-center rounded-full border border-stone-deep bg-canvas text-lg font-semibold text-ink tabular-nums transition-colors hover:border-gold aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white lg:text-base"
              >
                {formatCurrency(tier.amount)}
                {tier.frequency !== "either" ? (
                  <span className="text-xs leading-none font-medium">
                    {tier.frequency === "monthly" ? "a month" : "a year"}
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={sceneRef}
        className="@container relative mx-auto mt-12 max-w-md lg:mt-14 lg:aspect-[1200/760] lg:max-w-none"
      >
        <div data-reveal aria-hidden="true" className="absolute inset-0 hidden lg:block">
          <svg viewBox="0 0 1200 760" fill="none" className="h-full w-full">
            <path
              d={LOOP}
              pathLength={1}
              className="gift-thread stroke-gold"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M57 376 70 356 83 376"
              className="gift-pop stroke-gold"
              style={at(2.5)}
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              key={choice}
              d={LOOP}
              pathLength={1}
              className="gift-coin stroke-ink"
              strokeWidth="20"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* You give, and what it does */}
        <div className="relative flex items-start gap-[5cqw] pb-5 lg:contents">
          <div
            aria-hidden="true"
            className="absolute top-[11cqw] bottom-0 left-[11.25cqw] w-[1.25cqw] -translate-x-1/2 bg-gold lg:hidden"
          />
          <You className="lg:top-[33.42%] lg:left-[2%]" />
          <div
            aria-live="polite"
            className="min-w-0 lg:absolute lg:top-[22%] lg:left-[12.75%] lg:flex lg:h-[31.3%] lg:w-[43%] lg:flex-col lg:justify-end"
          >
            <p className="font-serif text-[21cqw] leading-[0.9] tracking-tight text-ink tabular-nums lg:text-[8.2cqw]">
              <span className="sr-only">You give </span>
              {price}
              <span className="text-[6cqw] tracking-normal whitespace-nowrap lg:text-[2.4cqw]">
                {period}
              </span>
            </p>
            <p className="mt-2 font-serif text-[8.5cqw] leading-[1.05] tracking-tight text-balance text-ink lg:text-[3.3cqw]">
              {outcome.title}
            </p>
            <p className="mt-1.5 text-[1.0625rem] leading-snug text-muted lg:text-[max(0.9375rem,1.35cqw)]">
              {outcome.detail}
            </p>
          </div>
        </div>

        {/* Nothing is taken out, then it buys what is needed */}
        <div className="relative aspect-[320/116] lg:contents">
          <PhoneThread d={PHONE_OUT} height={116} coin={choice} />
          <div
            data-reveal
            style={at(0.3, 0.2)}
            className="absolute top-0 left-[27.5%] w-1/5 lg:top-[3.16%] lg:left-[17%] lg:w-[7.667%]"
          >
            <div className="gift-pop grid aspect-square place-items-center rounded-full border-2 border-gold bg-canvas font-serif text-[8.5cqw] text-ink lg:text-[2.9cqw]">
              $0
            </div>
          </div>
          <div className="absolute top-[60%] left-[19%] w-[37%] text-center lg:top-[10.9%] lg:left-[25.5%] lg:w-[16%] lg:text-left">
            <p className="leading-tight font-bold text-ink lg:text-[max(0.9375rem,1.35cqw)]">
              is taken out
            </p>
            <p className="mt-1 hidden leading-snug text-muted lg:block lg:text-[max(0.8125rem,1.18cqw)]">
              Our Board pays the platform fees and other business expenses.
            </p>
          </div>

          <div
            data-reveal
            style={at(0.65, 0.45)}
            className="absolute top-0 left-[62.5%] w-1/5 lg:top-[3.16%] lg:left-[42.5%] lg:w-[7.667%]"
          >
            <div className="gift-pop">
              <Goods slug={program.slug} />
            </div>
          </div>
          <div className="absolute top-[60%] left-[55.5%] w-[34%] text-center lg:top-[10.9%] lg:left-[51%] lg:w-[14%] lg:text-left">
            <p className="leading-tight font-bold text-balance text-ink lg:text-[max(0.9375rem,1.35cqw)]">
              {program.buys}
            </p>
            <p className="mt-1 hidden leading-snug text-muted lg:block lg:text-[max(0.8125rem,1.18cqw)]">
              {program.detail}
            </p>
          </div>
        </div>

        {/* The table */}
        <div
          data-reveal
          style={at(1, 0.3)}
          className="relative mt-2 lg:absolute lg:top-[10.53%] lg:left-[57.5%] lg:mt-0 lg:w-[41.67%]"
        >
          <GiftTable slug={program.slug} amount={amount} />
        </div>

        {/* It comes back to you */}
        <div className="relative pt-7 pb-6 pl-[27.5cqw] lg:absolute lg:top-[80.5%] lg:left-[63.5%] lg:w-[36%] lg:p-0">
          <div
            aria-hidden="true"
            className="absolute -top-[18.4cqw] bottom-0 left-[11.25cqw] w-[1.25cqw] -translate-x-1/2 bg-gold lg:hidden"
          />
          <h3 className="!text-[8.5cqw] !leading-[1.05] lg:!text-[2.7cqw]">
            You see the lives you touched
          </h3>
          <p className="mt-2.5 text-[1.0625rem] leading-snug text-muted lg:text-[max(0.9375rem,1.35cqw)]">
            We will collect a report from the people doing the work and show you how your gift was
            used.
          </p>
        </div>
        <div className="relative lg:contents">
          <PhoneThread d={PHONE_LINE} height={66} />
          <div
            aria-hidden="true"
            className="absolute top-[20.6cqw] bottom-0 left-[98.1cqw] w-[1.25cqw] -translate-x-1/2 bg-gold lg:hidden"
          />
          <ul className="grid grid-cols-3 pt-[8cqw] pr-[2.5cqw] lg:contents">
            <Hanging
              title="A report"
              detail="What was bought, and how many people it helped."
              className="lg:left-[15%]"
              tilt={-3}
              arrives={at(2.2, 0.2)}
            >
              <ReportDrawing amount={price} />
            </Hanging>
            <Hanging
              title="Photos or videos"
              detail="The meals, the homes and the work your gift paid for."
              className="lg:left-[30.4%]"
              tilt={2.5}
              arrives={at(2, 0.4)}
            >
              <div className="aspect-[100/120] p-[7%] pb-[20%]">
                <div className="relative h-full overflow-hidden">
                  <Image src={program.photo} alt="" fill sizes="130px" className="object-cover" />
                </div>
              </div>
            </Hanging>
            <Hanging
              title="A thank-you"
              detail="From the people you helped, if they want to share one."
              className="lg:left-[45.8%]"
              tilt={-1.5}
              arrives={at(1.8, 0.6)}
            >
              <ThankYouDrawing />
            </Hanging>
          </ul>
        </div>

        <div className="relative flex items-center gap-[5cqw] pt-[13cqw] lg:contents">
          <PhoneThread d={PHONE_HOME} height={40} />
          <Link
            href={`/donate/give?project=${program.slug}&amount=${amount}&frequency=${monthly ? "monthly" : "one-time"}`}
            className="btn-primary min-h-14 flex-1 lg:min-h-11 lg:py-2 !text-base lg:absolute lg:top-[55%] lg:left-[12.75%]"
          >
            Give {price}
            {period}
          </Link>
          <div aria-hidden="true" className="lg:hidden">
            <You />
          </div>
        </div>
      </div>
    </div>
  );
}
