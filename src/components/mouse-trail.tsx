"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Point = {
  x: number;
  y: number;
};

export function MouseTrail() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointsRef = useRef<Point[]>(Array.from({ length: 12 }, () => ({ x: 0, y: 0 })));
  const targetRef = useRef<Point>({ x: 0, y: 0 });
  const tickRef = useRef(0);
  const lastMoveTickRef = useRef(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const onMove = (event: MouseEvent) => {
      targetRef.current = { x: event.clientX, y: event.clientY };
      lastMoveTickRef.current = tickRef.current;
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    let rafId = 0;
    const animate = () => {
      tickRef.current += 1;
      const t = tickRef.current;
      const points = pointsRef.current;
      points[0].x += (targetRef.current.x - points[0].x) * 0.28;
      points[0].y += (targetRef.current.y - points[0].y) * 0.28;

      for (let index = 1; index < points.length; index += 1) {
        points[index].x += (points[index - 1].x - points[index].x) * 0.35;
        points[index].y += (points[index - 1].y - points[index].y) * 0.35;
      }

      const children = containerRef.current?.children;
      if (children) {
        for (let index = 0; index < points.length; index += 1) {
          const element = children[index] as HTMLElement;
          const point = points[index];
          const scale = 1 - index * 0.06;
          element.style.left = `${point.x}px`;
          element.style.top = `${point.y}px`;
          element.style.transform = `translate(-50%, -50%) scale(${scale})`;
          element.style.opacity = `${1 - index * 0.07}`;
        }

        for (let index = points.length; index < children.length; index += 1) {
          const spark = children[index] as HTMLElement;
          const idleTicks = t - lastMoveTickRef.current;
          const sparkIndex = index - points.length;

          if (idleTicks > 10) {
            const slowAngle = t * (0.008 + sparkIndex * 0.005) + sparkIndex * 2.4;
            const jitterRadius = 2 + Math.sin(t * 0.03 + sparkIndex * 1.7) * 1.5;
            const x = points[0].x + Math.cos(slowAngle) * jitterRadius;
            const y = points[0].y + Math.sin(slowAngle) * jitterRadius;
            const pulse = 0.03 + Math.abs(Math.sin(t * 0.06 + sparkIndex * 0.9)) * 0.06;
            spark.style.left = `${x}px`;
            spark.style.top = `${y}px`;
            spark.style.opacity = `${pulse}`;
            spark.style.transform = `translate(-50%, -50%) scale(${0.4 + pulse * 2})`;
          } else {
            const angle = t * (0.05 + sparkIndex * 0.016) + sparkIndex * 1.9;
            const radius = 4 + ((sparkIndex * 3 + t) % 8);
            const x = points[0].x + Math.cos(angle) * radius;
            const y = points[0].y + Math.sin(angle) * radius;
            const flicker = 0.12 + Math.abs(Math.sin(t * 0.2 + sparkIndex)) * 0.32;
            spark.style.left = `${x}px`;
            spark.style.top = `${y}px`;
            spark.style.opacity = `${flicker}`;
            spark.style.transform = `translate(-50%, -50%) scale(${0.65 + flicker * 0.7})`;
          }
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    animate();
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
    };
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <div className="cursor-trail" ref={containerRef} aria-hidden>
      {Array.from({ length: 12 }).map((_, index) => (
        <span key={index} className={`trail-dot trail-${index}`} />
      ))}
      {Array.from({ length: 6 }).map((_, index) => (
        <span key={`spark-${index}`} className={`trail-spark spark-${index}`} />
      ))}
    </div>,
    document.body,
  );
}
