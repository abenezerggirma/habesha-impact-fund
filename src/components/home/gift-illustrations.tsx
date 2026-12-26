import * as React from "react";
import { MEAL_COST } from "@/content/projects";

/** What lands on the table: one drawing, repeated once per person, business or home. */
type Drawing = "plate" | "person" | "shop" | "candles" | "home" | "homeWithBed";

export function whatItBuys(slug: string, amount: number): { drawing: Drawing; count: number } {
  if (slug === "feed-the-homeless") return { drawing: "plate", count: amount / MEAL_COST };
  if (slug === "sponsor-vulnerable-families") {
    return { drawing: "person", count: 1 };
  }
  if (slug === "help-mothers-start-a-business") {
    return amount === 200
      ? { drawing: "candles", count: 1 }
      : { drawing: "shop", count: Math.floor(amount / 150) };
  }
  if (amount === 250) return { drawing: "homeWithBed", count: 1 };
  return { drawing: "home", count: amount === 500 ? 2 : 1 };
}

const TABLE = 240;

/** Spread `count` circles over the round table: a ring for a few, a sunflower spiral for many. */
function place(count: number): { x: number; y: number; r: number }[] {
  if (count === 1) return [{ x: 0, y: 0, r: 178 }];
  if (count === 2) return [-1, 1].map((side) => ({ x: side * 112, y: 0, r: 106 }));
  if (count <= 5) {
    return Array.from({ length: count }, (_, i) => {
      // Four sit in a square; three and five point upward.
      const angle = (i / count) * 2 * Math.PI + (count === 4 ? Math.PI / 4 : -Math.PI / 2);
      const [ring, r] = count === 5 ? [138, 66] : [122, 80];
      return { x: ring * Math.cos(angle), y: ring * Math.sin(angle), r };
    });
  }
  const r = (0.77 * TABLE) / (Math.sqrt(count) + 0.77);
  return Array.from({ length: count }, (_, i) => {
    const distance = (TABLE - r) * Math.sqrt((i + 0.5) / count);
    const angle = i * 2.39996;
    return { x: distance * Math.cos(angle), y: distance * Math.sin(angle), r };
  });
}

export function GiftTable({ slug, amount }: { slug: string; amount: number }) {
  const { drawing, count } = whatItBuys(slug, amount);
  const Draw = DRAWINGS[drawing];
  return (
    <svg viewBox="-250 -250 500 500" aria-hidden="true" className="block w-full">
      <circle r="247.5" className="fill-gold-tint stroke-gold" strokeWidth="5" />
      {place(count).map((spot, i) => (
        // Rounded so the server and every browser print the same numbers.
        <g
          key={`${slug}-${amount}-${i}`}
          transform={`translate(${spot.x.toFixed(1)} ${spot.y.toFixed(1)}) scale(${(spot.r / 50).toFixed(3)})`}
        >
          <g
            data-gift={drawing}
            className="gift-pop"
            style={
              {
                "--step": `${Math.round((i / count) * 900)}ms`,
              } as React.CSSProperties
            }
          >
            <g transform={drawing === "plate" ? `rotate(${(i * 67) % 360})` : undefined}>
              <Draw />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}

/* Every drawing sits in a circle of radius 50 around 0,0. */

function Plate() {
  return (
    <>
      <circle cy="4" r="50" fill="#171614" opacity=".14" />
      <circle r="50" fill="#b4b5b1" />
      <circle r="46" fill="#eeeeec" />
      <circle r="41" fill="#cfa67d" />
      <path
        d="M-28-4C-31-21-13-31 2-27 19-25 29-11 23 4 18 18 3 21-8 17-19 14-26 8-28-4Z"
        fill="#9c3d1a"
      />
      <ellipse cx="-17" cy="22" rx="14" ry="9" fill="#f4b82f" transform="rotate(24 -17 22)" />
      <circle cx="21" cy="-23" r="8" fill="#6f8f3c" />
      <circle cx="26" cy="11" r="9" fill="#e5762c" />
      <ellipse cx="6" cy="30" rx="12" ry="6.5" fill="#f6eedb" />
    </>
  );
}

function Shirt() {
  return (
    <path
      d="M-9-18-22-11-17 1-12-2V19H12V-2L17 1 22-11 9-18C5-12-5-12-9-18Z"
      fill="#2f7391"
      strokeLinejoin="round"
    />
  );
}

function Book() {
  return (
    <>
      <rect x="-17" y="-16" width="30" height="34" rx="2.5" fill="#9c3d1a" />
      <rect x="-17" y="-16" width="6" height="34" rx="2.5" fill="#74290f" />
      <rect x="-6" y="-9" width="14" height="8" rx="1" fill="#f6eedb" />
      <g transform="rotate(28 15 2)">
        <rect x="12" y="-18" width="6" height="28" fill="#f4b82f" />
        <path d="M12 10h6l-3 8Z" fill="#cfa67d" />
      </g>
    </>
  );
}

function Medicine() {
  return (
    <>
      <rect x="-8" y="-20" width="16" height="8" rx="2" className="fill-ink" />
      <rect x="-12" y="-11" width="24" height="31" rx="5" fill="#e5762c" />
      <rect x="-12" y="-3" width="24" height="15" fill="#fffdf8" />
      <path d="M0 0V9M-4.500 4.500H4.500" stroke="#2f7391" strokeWidth="3" />
    </>
  );
}

function House() {
  return (
    <>
      <path d="M-34-8V34H34V-8Z" fill="#dcc7a3" />
      <path d="M-42-6-28-34H28L42-6Z" fill="#dde1df" />
      <path
        d="M-22-34-33-6M-11-34-17-6M0-34V-6M11-34 17-6M22-34 33-6"
        stroke="#a3aaa6"
        strokeWidth="2"
      />
      <path d="M-42-6H42" stroke="#8d9390" strokeWidth="2.500" />
      <rect x="-24" y="4" width="19" height="30" fill="#4d7d72" />
      <circle cx="-9" cy="20" r="1.500" fill="#f4b82f" />
      <rect x="8" y="6" width="17" height="14" fill="#f4b82f" />
      <path d="M16.500 6V20M8 13H25" stroke="#9c6b2c" strokeWidth="1.500" />
    </>
  );
}

/** What keeps one person going: food, clothes, school and medicine. */
function Person() {
  return (
    <>
      <circle r="50" className="fill-canvas stroke-gold-light" strokeWidth="1.5" />
      <g transform="translate(-19 -18) scale(.36)">
        <Plate />
      </g>
      <g transform="translate(20 -17) scale(.82)">
        <Shirt />
      </g>
      <g transform="translate(-18 20) scale(.8)">
        <Book />
      </g>
      <g transform="translate(20 20) scale(.86)">
        <Medicine />
      </g>
    </>
  );
}

function Candles() {
  return (
    <>
      {[
        { x: -24, top: -6, fill: "#f6eedb" },
        { x: 0, top: -20, fill: "#f4b82f" },
        { x: 24, top: -6, fill: "#c4401f" },
      ].map(({ x, top, fill }) => (
        <g key={x} transform={`translate(${x} ${top})`}>
          <rect x="-8" y="0" width="16" height={30 - top} rx="2" fill={fill} />
          <path d="M0 0V-6" className="stroke-ink" strokeWidth="2" />
          <path d="M0-24C6-16 7-12 5-8 3-4-3-4-5-8-7-12-6-16 0-24Z" fill="#e5762c" />
          <path d="M0-15C3-11 3-8 0-7-3-8-3-11 0-15Z" fill="#f6eedb" />
        </g>
      ))}
      <rect x="-40" y="28" width="80" height="9" rx="2" fill="#8a5a2b" />
    </>
  );
}

function Basket({ x, fill }: { x: number; fill: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <circle cx="-5" cy="6" r="4.500" fill={fill} />
      <circle cx="5" cy="6" r="4.500" fill={fill} />
      <circle cy="3" r="4.500" fill={fill} />
      <path d="M-11 8H11L8 18H-8Z" fill="#cfa67d" />
    </g>
  );
}

function Shop() {
  return (
    <>
      <path d="M-36-14V40M36-14V40" stroke="#cfa67d" strokeWidth="3.500" />
      <Basket x={-22} fill="#c4401f" />
      <Basket x={0} fill="#f4b82f" />
      <Basket x={22} fill="#6f8f3c" />
      <rect x="-40" y="18" width="80" height="22" rx="1.500" fill="#8a5a2b" />
      <path d="M-40 25H40M-40 32.500H40" stroke="#6d4520" strokeWidth="1.200" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d="M0-38H15V-15A7.500 7.500 0 0 1 0-15Z"
          transform={`translate(${-45 + i * 15} 0)`}
          fill={i % 2 ? "#f3e3bd" : "#c4401f"}
        />
      ))}
    </>
  );
}

function HomeWithBed() {
  return (
    <>
      <g transform="translate(0 -9) scale(1.04)">
        <House />
      </g>
      <g transform="translate(17 34)">
        <path d="M-22-12V12M22-3V12" stroke="#cfa67d" strokeWidth="3" strokeLinecap="round" />
        <rect x="-22" y="-1" width="44" height="8" rx="2" fill="#2f7391" />
        <rect x="-19" y="-7" width="13" height="7" rx="3" fill="#fffdf8" />
      </g>
    </>
  );
}

const DRAWINGS: Record<Drawing, () => React.ReactNode> = {
  plate: Plate,
  person: Person,
  shop: Shop,
  candles: Candles,
  home: House,
  homeWithBed: HomeWithBed,
};

/** The small picture on each program button. */
export function ProgramDrawing({ slug }: { slug: string }) {
  return (
    <svg
      viewBox="-52 -52 104 104"
      aria-hidden="true"
      className="block h-10 w-10 shrink-0 min-[24rem]:h-12 min-[24rem]:w-12"
    >
      {slug === "feed-the-homeless" ? (
        <Plate />
      ) : slug === "sponsor-vulnerable-families" ? (
        <g transform="scale(1.45)">
          <g transform="translate(-12 -8)">
            <Shirt />
          </g>
          <g transform="translate(14 10)">
            <Book />
          </g>
        </g>
      ) : slug === "shelter-elders-and-poor" ? (
        <g transform="scale(1.2)">
          <House />
        </g>
      ) : (
        <g transform="scale(1.08)">
          <Shop />
        </g>
      )}
    </svg>
  );
}

/** The second bead on the thread: what the money is spent on. */
export function Goods({ slug }: { slug: string }) {
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden="true" className="block w-full">
      <circle r="48.5" className="fill-canvas stroke-gold" strokeWidth="3" />
      {slug === "feed-the-homeless" ? (
        <>
          <path d="M-22-14C-32 2-30 30-22 32H8C16 30 18 2 8-14L10-24H-24Z" fill="#cfa67d" />
          <path d="M-22-14H8" stroke="#8a5a2b" strokeWidth="3" />
          <path d="M-14 4V20M-7 2V22M0 4V20" stroke="#b98c5e" strokeWidth="2" />
          <rect x="17" y="-20" width="7" height="8" rx="1" fill="#9c3d1a" />
          <path d="M17-12H24L30 0V28A4 4 0 0 1 26 32H15A4 4 0 0 1 11 28V0Z" fill="#f4b82f" />
          <circle cx="10" cy="27" r="8" fill="#c4401f" />
          <path d="M6 20 10 22 14 19" stroke="#6f8f3c" strokeWidth="2.500" fill="none" />
        </>
      ) : slug === "sponsor-vulnerable-families" ? (
        <>
          <g transform="translate(-14 -8)">
            <Shirt />
          </g>
          <g transform="translate(14 9)">
            <Book />
          </g>
        </>
      ) : slug === "help-mothers-start-a-business" ? (
        <g transform="translate(0 -24) scale(2.7)">
          <Basket x={0} fill="#c4401f" />
        </g>
      ) : (
        <>
          <g transform="rotate(-10)">
            <rect x="-32" y="-18" width="50" height="40" fill="#e2e5e3" />
            <path
              d="M-26-18V22M-18-18V22M-10-18V22M-2-18V22M6-18V22M14-18V22"
              stroke="#a3aaa6"
              strokeWidth="2.500"
            />
          </g>
          <g transform="translate(14 6) rotate(32)">
            <rect x="-3" y="-14" width="6" height="42" rx="2" fill="#8a5a2b" />
            <path d="M-13-24H9L15-17 9-13H-13Z" className="fill-ink" />
          </g>
        </>
      )}
    </svg>
  );
}

export function CoffeeDrawing() {
  return (
    <svg viewBox="15 6 70 113" aria-hidden="true" className="block w-full">
      <path d="M22 26H78L71 112A6 6 0 0 1 65 117H35A6 6 0 0 1 29 112Z" fill="#fffdf8" />
      <path
        d="M22 26H78L71 112A6 6 0 0 1 65 117H35A6 6 0 0 1 29 112Z"
        fill="none"
        stroke="#e6dfd4"
        strokeWidth="2"
      />
      <path d="M24.500 54H75.500L72.500 90H27.500Z" fill="#cfa67d" />
      <rect x="16" y="16" width="68" height="12" rx="4" className="fill-ink" />
      <rect x="24" y="8" width="52" height="10" rx="4" className="fill-ink" />
    </svg>
  );
}

export function PlateDrawing() {
  return (
    <svg viewBox="-52 -52 104 108" aria-hidden="true" className="block w-full">
      <Plate />
    </svg>
  );
}

export function ReportDrawing({ amount }: { amount: string }) {
  return (
    <svg viewBox="0 0 100 120" aria-hidden="true" className="block w-full">
      <text x="12" y="42" className="fill-ink font-serif" fontSize="27">
        {amount}
      </text>
      <path d="M12 52H88" stroke="#e6dfd4" strokeWidth="2" />
      {[66, 82, 98].map((y, i) => (
        <g key={y}>
          <path
            d={`M13 ${y}l3.500 3.500 6-7`}
            fill="none"
            className="stroke-gold"
            strokeWidth="2.500"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={`M31 ${y}H${[84, 70, 78][i]}`}
            stroke="#cbbfae"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}

export function ThankYouDrawing() {
  return (
    <svg viewBox="0 0 100 120" aria-hidden="true" className="block w-full">
      <text x="12" y="52" className="fill-ink font-serif italic" fontSize="29">
        Thank
      </text>
      <text x="12" y="79" className="fill-ink font-serif italic" fontSize="29">
        you
      </text>
      <path
        d="M78 105C70 99 66 95 66 90a6 6 0 0 1 12-2 6 6 0 0 1 12 2C90 95 86 99 78 105Z"
        fill="#c4401f"
      />
    </svg>
  );
}
