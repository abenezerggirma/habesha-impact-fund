"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import type { TopDonor } from "@/content/top-donors";
import { cn, formatCurrency } from "@/lib/utils";

const ROUND_BUTTON =
  "flex h-11 w-11 items-center justify-center rounded-full text-ink transition-[background-color,scale] duration-150 hover:bg-stone active:scale-95";

/** Once closed, it stays closed until the site is loaded again. */
let closed = false;

/** The second tap of a double tap would land on whatever just appeared or was uncovered, such as a link. */
function ignoreSecondTap() {
  const ignore = (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
  };
  window.addEventListener("click", ignore, true);
  setTimeout(() => window.removeEventListener("click", ignore, true), 350);
}

/** Goes right after the buttons for giving, and waits until none of them is underneath the card. */
export function DonorThanks({ donors }: { donors: TopDonor[] }) {
  const [open, setOpen] = React.useState(false);
  const [current, setCurrent] = React.useState(0);
  const [viewing, setViewing] = React.useState<string>();
  const openingEnd = React.useRef<HTMLDivElement>(null);
  const card = React.useRef<HTMLElement>(null);
  const strip = React.useRef<HTMLUListElement>(null);
  const viewer = React.useRef<HTMLDialogElement>(null);

  React.useEffect(() => {
    if (closed || !openingEnd.current || !card.current) return;
    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = setTimeout(() => setOpen(true), 1200);
      },
      { rootMargin: `99999px 0px -${card.current.offsetHeight}px 0px` }
    );
    observer.observe(openingEnd.current);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  React.useEffect(() => {
    const closeViewer = () => viewer.current?.close();
    window.addEventListener("popstate", closeViewer);
    return () => window.removeEventListener("popstate", closeViewer);
  }, []);

  if (!donors.length) return null;

  // An open receipt is a step in the browser history, so the phone's Back closes it instead of leaving the page.
  const openViewer = (receipt: string) => {
    ignoreSecondTap();
    setViewing(receipt);
    viewer.current!.showModal();
    window.history.pushState(null, "");
  };
  const closeViewer = () => {
    if (!viewer.current!.open) return;
    ignoreSecondTap();
    viewer.current!.close();
    window.history.back();
  };

  const slideTo = (index: number) => {
    const list = strip.current!;
    list.scrollTo({ left: ((index + donors.length) % donors.length) * list.clientWidth });
  };

  return (
    <>
      <div ref={openingEnd} />
      <section
        ref={card}
        aria-label="Thank you to our recent top donors"
        className={cn(
          "fixed inset-x-3 bottom-3 z-30 overflow-hidden rounded-2xl border border-stone-deep bg-canvas shadow-elevated transition-[opacity,translate,visibility] ease-(--ease-out-expo) sm:right-6 sm:bottom-6 sm:left-auto sm:w-96",
          open ? "duration-500" : "invisible opacity-0 duration-200 motion-safe:translate-y-6"
        )}
      >
        <div className="flex items-center justify-between pt-1.5 pr-1.5 pl-5">
          <p className="text-sm font-semibold text-gold-deep">
            We’d like to thank our recent top donors
          </p>
          <button
            type="button"
            aria-label="Close"
            className={ROUND_BUTTON}
            onClick={() => {
              closed = true;
              setOpen(false);
            }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ul
          ref={strip}
          onScroll={({ currentTarget: list }) =>
            setCurrent(Math.round(list.scrollLeft / list.clientWidth))
          }
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] motion-safe:scroll-smooth"
        >
          {donors.map(({ amount, name = "a kind donor", receipt }, index) => (
            <li key={index} className="flex w-full shrink-0 snap-center flex-col px-5">
              <p className="font-serif text-2xl leading-tight text-ink">
                Thank you to {name}
                <span className="mt-1 block text-ink-soft">
                  who gave <span className="text-4xl text-ink">{formatCurrency(amount)}</span>
                </span>
              </p>
              {receipt ? (
                <button
                  type="button"
                  onClick={() => openViewer(receipt)}
                  className="relative mt-4 block h-48 w-full overflow-hidden rounded-t-lg border border-b-0 border-stone-deep shadow-soft sm:h-64"
                >
                  <Image
                    src={receipt}
                    alt={`Receipt for the ${formatCurrency(amount)} gift from ${name}`}
                    fill
                    sizes="24rem"
                    className="object-cover object-bottom"
                  />
                  <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-white">
                    View larger
                    <Maximize2 className="h-3 w-3 text-gold-light" aria-hidden="true" />
                  </span>
                </button>
              ) : (
                <div className="h-4" />
              )}
            </li>
          ))}
        </ul>

        {donors.length > 1 ? (
          <div className="relative flex items-center justify-between border-t border-stone-deep bg-canvas py-1.5 pr-1.5 pl-5">
            <p aria-live="polite" className="text-sm text-muted">
              {current + 1} of {donors.length}
            </p>
            <div className="flex">
              <button
                type="button"
                aria-label="Previous donor"
                className={ROUND_BUTTON}
                onClick={() => slideTo(current - 1)}
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next donor"
                className={ROUND_BUTTON}
                onClick={() => slideTo(current + 1)}
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </section>

      <dialog
        ref={viewer}
        aria-label="Donation receipt"
        onClick={closeViewer}
        onCancel={(event) => {
          event.preventDefault();
          closeViewer();
        }}
        className="m-auto max-h-dvh max-w-full flex-col items-center gap-4 bg-transparent p-2 transition-opacity duration-200 backdrop:bg-ink/85 open:flex starting:open:opacity-0"
      >
        <button
          type="button"
          className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-white px-6 text-base font-semibold text-ink"
        >
          <X className="h-5 w-5" aria-hidden="true" />
          Close
        </button>
        {viewing ? (
          <Image
            src={viewing}
            alt="The receipt, with private details blacked out"
            width={720}
            height={960}
            unoptimized
            className="h-auto max-h-[calc(100dvh-6rem)] w-auto max-w-full rounded-lg"
          />
        ) : null}
      </dialog>
    </>
  );
}
