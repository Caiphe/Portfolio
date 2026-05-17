import { Section } from "./Section";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <Section id="contact" eyebrow="Let's talk" title="Get in Touch">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-xl leading-relaxed text-foreground">
            I am actively looking for a new full-stack engineering position.
            Let&rsquo;s build something exceptional together.
          </p>
          <p className="mt-4 text-muted-foreground">
            Drop a note, share a role, or just say hi I read every
            message and reply within a working day.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground shadow-sm shadow-accent/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-accent/25 active:translate-y-0"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <path d="m22 6-10 7L2 6" />
              </svg>
              Email me
            </a>
            <a
              href={profile.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-muted active:translate-y-0"
            >
              Download CV
            </a>
          </div>
        </div>

        <aside className="rounded-2xl border border-border bg-card p-6">
          <h3 className="font-serif text-xl">Reach me</h3>
          <ul className="mt-4 space-y-4 text-sm">
            <li>
              <p className="text-muted-foreground">Email</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-1 block break-all hover:text-accent"
              >
                {profile.email}
              </a>
            </li>
            <li>
              <p className="text-muted-foreground">Phone</p>
              <a href={profile.phoneHref} className="mt-1 block hover:text-accent">
                {profile.phone}
              </a>
            </li>
            <li>
              <p className="text-muted-foreground">LinkedIn</p>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block break-all hover:text-accent"
              >
                linkedin.com/in/marc-caiphe
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </Section>
  );
}
