"use client";

import * as React from "react";

export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
  once = true,
  threshold = 0.14,
}: {
  children: React.ReactNode;
  as?: keyof React.JSX.IntrinsicElements;
  delay?: number;
  className?: string;
  once?: boolean;
  threshold?: number;
}) {
  const ref = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
            if (once) io.unobserve(el);
          } else if (!once) {
            el.classList.remove("is-visible");
          }
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, threshold]);

  const TagAny = Tag as React.ElementType;
  return (
    <TagAny
      ref={ref}
      className={className}
      style={
        delay
          ? {
              ["--hv-reveal-delay" as never]: `${delay}ms`,
              ["--hv-line-delay" as never]: `${delay}ms`,
            }
          : undefined
      }
    >
      {children}
    </TagAny>
  );
}
