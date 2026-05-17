import { Section } from "./Section";
import { expertise } from "@/data/expertise";

export function Expertise() {
  return (
    <Section id="expertise" eyebrow="Core competencies" title="Expertise">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {expertise.map((group) => (
          <article
            key={group.title}
            className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent/40"
          >
            <h3 className="font-serif text-xl">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
