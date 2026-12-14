"use client";

import * as React from "react";

export function MouseParallax({
  children,
  range = 5,
  className = "",
}: {
  children: React.ReactNode;
  range?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const parent = el.parentElement;
    if (!parent) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let frame = 0;
    let tx = 0;
    let ty = 0;
    let dx = 0;
    let dy = 0;

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(loop);
    };

    const loop = () => {
      tx += (dx - tx) * 0.12;
      ty += (dy - ty) * 0.12;
      el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      if (Math.abs(dx - tx) > 0.05 || Math.abs(dy - ty) > 0.05) {
        frame = requestAnimationFrame(loop);
      } else {
        frame = 0;
      }
    };

    const onMove = (e: MouseEvent) => {
      const r = parent.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      dx = (px - 0.5) * range * 2;
      dy = (py - 0.5) * range * 2;
      schedule();
    };

    const onLeave = () => {
      dx = 0;
      dy = 0;
      schedule();
    };

    parent.addEventListener("mousemove", onMove);
    parent.addEventListener("mouseleave", onLeave);
    return () => {
      parent.removeEventListener("mousemove", onMove);
      parent.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, [range]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
