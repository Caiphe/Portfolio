import Image from "next/image";
import { profile, stats } from "@/data/profile";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 60% at 80% 10%, hsl(12 71% 40% / 0.18), transparent 60%), radial-gradient(40% 40% at 0% 30%, hsl(12 71% 40% / 0.10), transparent 60%)",
        }}
      />
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-12 px-6 sm:px-8 md:grid-cols-[1.4fr_1fr]">
        <Reveal delayMs={0}>
          <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {profile.title}
          </p>
          <h1
            id="hero-heading"
            className="mt-4 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            {profile.name}
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
            {profile.headline}
          </p>

          <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Based in {profile.location}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={profile.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground shadow-sm shadow-accent/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-accent/25 active:translate-y-0"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="M12 5v14" />
                <path d="M19 12l-7 7-7-7" />
              </svg>
              Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-muted active:translate-y-0"
            >
              Get in touch
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-2 gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {s.label}
                </dt>
                <dd className="mt-2 font-serif text-3xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        </Reveal>

        <Reveal
          className="relative justify-self-center md:justify-self-end"
          delayMs={90}
        >
          <div className="relative h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full bg-accent/10 blur-2xl"
            />
            <div className="relative h-full w-full overflow-hidden rounded-full border border-border bg-card shadow-sm transition-shadow duration-500 hover:shadow-lg hover:shadow-accent/15">
              <Image
                src={profile.portrait}
                alt={`${profile.name} portrait`}
                fill
                priority
                sizes="(min-width: 768px) 24rem, 18rem"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>

      <a
        href="#about"
        className="mx-auto mt-16 flex w-fit items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:text-accent"
        aria-label="Scroll down"
      >
        Scroll down
        <svg
          className="animate-[chevron-bob_2.2s_ease-in-out_infinite]"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </a>
    </section>
  );
}
