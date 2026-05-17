import { Section } from "./Section";
import { education } from "@/data/education";

export function Education() {
  return (
    <Section id="education" eyebrow="Background" title="Education">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {education.map((item) => (
          <article
            key={`${item.qualification}-${item.institution}`}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {item.period}
            </p>
            <h3 className="mt-3 font-serif text-xl">{item.qualification}</h3>
            <p className="mt-1 text-muted-foreground">{item.institution}</p>
            {item.location ? (
              <p className="mt-1 text-sm text-muted-foreground">{item.location}</p>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  );
}
