import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border py-12">
      <Reveal variant="fade" className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-8">
        <p className="font-serif text-lg">
          {profile.name}
          <span className="text-accent">.</span>
        </p>
        <p className="text-sm text-muted-foreground">
          &copy; {year} {profile.name}. Built with Next.js &amp; Tailwind.
        </p>
        <div className="flex items-center gap-4 text-sm">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-accent"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="text-muted-foreground hover:text-accent"
          >
            Email
          </a>
        </div>
      </Reveal>
    </footer>
  );
}
