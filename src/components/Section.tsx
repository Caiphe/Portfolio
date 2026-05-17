import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, children, className = "" }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-24 py-24 sm:py-32 ${className}`}
    >
      <div className="mx-auto w-full max-w-5xl px-6 sm:px-8">
        <Reveal variant="fade">
          {eyebrow ? (
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {eyebrow}
            </p>
          ) : null}
          <h2
            id={`${id}-heading`}
            className="font-serif text-4xl sm:text-5xl tracking-tight mt-3"
          >
            {title}
            <span className="text-accent">.</span>
          </h2>
        </Reveal>
        <Reveal variant="fade" delayMs={110} className="mt-12">
          {children}
        </Reveal>
      </div>
    </section>
  );
}
