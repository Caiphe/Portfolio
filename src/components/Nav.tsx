"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/profile";

export function Nav() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow,backdrop-filter,border-color] duration-500 ease-out ${
        scrolled
          ? "border-border bg-background/80 shadow-sm shadow-black/20 backdrop-blur-md"
          : "border-transparent bg-transparent shadow-none"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6 sm:px-8">
        <a
          href="#top"
          className="font-serif text-xl tracking-tight text-foreground transition-colors duration-300 hover:text-accent"
        >
          {profile.name.split(" ")[0]}
          <span className="text-accent">.</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link, i) => (
              <li
                key={link.href}
                className="animate-[nav-fade-in_0.55s_ease-out_both]"
                style={{ animationDelay: `${80 + i * 55}ms` }}
              >
                <a
                  href={link.href}
                  className={`relative py-1 text-sm transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 after:ease-out hover:text-foreground hover:after:scale-x-100 ${
                    active === link.href
                      ? "text-accent after:scale-x-100"
                      : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={profile.cvPath}
            download
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground shadow-sm shadow-accent/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-accent/25 active:translate-y-0"
          >
            Download CV
          </a>
          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground transition-colors duration-300 hover:border-accent/40 hover:bg-muted"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {open ? <path d="M18 6 6 18 M6 6l12 12" /> : <path d="M4 7h16 M4 12h16 M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <nav
        aria-label="Mobile"
        aria-hidden={!open}
        className={`md:hidden overflow-hidden bg-background transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open
            ? "max-h-[min(70vh,24rem)] border-t border-border opacity-100"
            : "max-h-0 border-t border-transparent opacity-0 pointer-events-none"
        }`}
      >
        <ul className="mx-auto flex w-full max-w-5xl flex-col gap-1 px-6 py-4 sm:px-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-2 py-2 text-sm text-foreground transition-colors duration-200 hover:bg-muted hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href={profile.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground shadow-sm shadow-accent/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-accent/25 active:translate-y-0"
            >
              Download CV
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
