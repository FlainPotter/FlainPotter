"use client";

import { useEffect, useState, type ReactNode } from "react";

type Props = {
  reverse?: boolean;
  children: ReactNode;
};

/** Wheel up → strip moves right (positive translateX). Adds decay toward 0. */
export function WheelMarquee({ reverse, children }: Props) {
  const [nudge, setNudge] = useState(0);

  useEffect(() => {
    if (Math.abs(nudge) < 0.08) return;
    const id = requestAnimationFrame(() => {
      setNudge((n) => (Math.abs(n) < 0.5 ? 0 : n * 0.94));
    });
    return () => cancelAnimationFrame(id);
  }, [nudge]);

  return (
    <div
      className="wheel-marquee"
      onWheel={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const delta = e.deltaY + e.deltaX;
        setNudge((n) => {
          const next = n - delta * 0.42;
          const max = 520;
          return Math.max(-max, Math.min(max, next));
        });
      }}
    >
      <div className="wheel-marquee__shift" style={{ transform: `translateX(${nudge}px)` }}>
        <div className={`infinite-track ${reverse ? "reverse" : ""}`}>{children}</div>
      </div>
    </div>
  );
}
