import { Section } from "./Section";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Career so far" title="Experience">
      <ol className="relative border-l border-border pl-8 sm:pl-10">
        {experience.map((role, i) => (
          <li key={`${role.title}-${i}`} className="mb-12 last:mb-0">
            <span
              aria-hidden="true"
              className="absolute -left-[7px] mt-2 h-3 w-3 rounded-full bg-accent ring-4 ring-background"
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-serif text-2xl">{role.title}</h3>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {role.period}
              </p>
            </div>
            {role.company ? (
              <p className="mt-1 text-sm text-muted-foreground">{role.company}</p>
            ) : null}
            <ul className="mt-4 space-y-2 text-foreground/90">
              {role.bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-1.5 w-1.5 flex-none rounded-full bg-accent"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
