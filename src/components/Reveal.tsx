"use client";

import type { ReactNode } from "react";
import { useLayoutEffect, useRef, useState } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Stagger when the block enters view (ms). */
  delayMs?: number;
  /** `fade` = opacity only; `fade-up` = opacity + slight lift. */
  variant?: "fade" | "fade-up";
};

export function Reveal({ children, className = "", delayMs = 0, variant = "fade-up" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      {
        /* Positive bottom margin = trigger a bit before the block fully enters */
        rootMargin: "0px 0px 14% 0px",
        threshold: [0, 0.06, 0.12, 0.2],
      },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const motionClass = visible
    ? variant === "fade"
      ? "opacity-100"
      : "opacity-100 translate-y-0"
    : variant === "fade"
      ? "opacity-0"
      : "opacity-0 translate-y-7 sm:translate-y-8";
  const transitionClass =
    variant === "fade"
      ? "transition-opacity duration-[850ms] ease-out"
      : "transition-[opacity,transform] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <div
      ref={ref}
      className={`will-change-[opacity,transform] ${motionClass} ${transitionClass} ${className}`}
      style={
        visible ? { transitionDelay: `${delayMs}ms` } : { transitionDelay: "0ms" }
      }
    >
      {children}
    </div>
  );
}
