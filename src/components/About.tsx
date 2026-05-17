import { Section } from "./Section";
import { profile } from "@/data/profile";

export function About() {
  return (
    <Section id="about" eyebrow="A little" title="About Me">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-[2fr_1fr]">
        <div className="space-y-6 text-lg leading-relaxed text-foreground">
          <p>{profile.about}</p>
          <p className="text-muted-foreground">
            I&rsquo;ve spent the last {profile.yearsExperience}+ years building
            and leading backend systems across PHP and Python stacks, shipping
            production software that companies and their teams rely on every
            day. I care about clean architecture, code that ages well, and
            shipping the simplest thing that solves the actual problem.
          </p>
          <p className="text-muted-foreground">
            Currently leading a backend team and open to new senior full-stack
            roles &mdash; remote-friendly and comfortable working across time
            zones.
          </p>
        </div>
        <aside className="rounded-2xl border border-border bg-card p-6">
          <h3 className="font-serif text-xl">Quick facts</h3>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-muted-foreground">Role</dt>
              <dd className="mt-1">{profile.title}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Location</dt>
              <dd className="mt-1">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Time zone</dt>
              <dd className="mt-1">SAST (UTC+2)</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Availability</dt>
              <dd className="mt-1">Open to new roles</dd>
            </div>
          </dl>
        </aside>
      </div>
    </Section>
  );
}
