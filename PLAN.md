# mySite — One-Page Portfolio Plan

A scroll-through personal site to send to international recruiters. Recruiter-skim-friendly first, technically polished second.

---

## 1. Goals & constraints

| Decision | Choice |
| --- | --- |
| Audience | International recruiters & hiring managers (EN-first, plain language) |
| Primary CTA | **Download CV (PDF)** — sticky in nav + repeated near end |
| Secondary CTAs | Email link, LinkedIn, GitHub |
| Stack | Next.js (App Router) + Tailwind CSS + TypeScript |
| Hosting | Hostinger |
| Build target | **Static export** (`next.config.js` → `output: 'export'`) so it drops onto Hostinger shared hosting as plain HTML/CSS/JS. Re-evaluate only if you need server features. |
| Performance budget | Lighthouse ≥ 95 across the board, < 100 KB JS on first load |
| Accessibility | WCAG AA, full keyboard nav, prefers-reduced-motion respected |
| Language | English (no i18n in v1) |

---

## 2. Information architecture (the scroll)

Order is deliberate — recruiters scan top-down and bail fast.

1. **Hero** — Name, one-line headline, location + time-zone, primary CTA (Download CV), secondary CTAs.
2. **About** — 3–4 sentences. Years of experience, what you build, what you're looking for. Mention remote/async readiness.
3. **Skills / Stack** — Grouped, scannable (Languages · Frontend · Backend · Mobile/Web app · Infra/DevOps · Tooling). No skill bars or %s — they read as filler.
4. **Experience** — Reverse-chronological. For each role: company, title, dates, location/remote tag, 2–4 bullets focused on **impact** (numbers > responsibilities).
5. **Selected projects** — 3–6 cards. Each: name, 1-line problem, your role, stack chips, link(s). Pick variety over volume.
6. **Education & certifications** — Compact. Only include if relevant or recent.
7. **Remote-work readiness** — Short callout: time zones you cover, async habits, async-friendly tools you use, overlap windows.
8. **Contact** — Email (mailto:), LinkedIn, GitHub, optional Calendly. Repeat the CV download here.
9. **Footer** — Copyright, last-updated stamp, link to source repo if public.

> **Cuts I'd recommend:** testimonials (rarely move the needle for IC roles), blog teasers (unless you actually post), photo carousels.

---

## 3. Content checklist (write these BEFORE coding)

Treat content as the blocker, not the code. Draft in a single `content.md`:

- [ ] Headline (≤ 10 words; what you do + the level you operate at)
- [ ] Elevator paragraph (3–4 sentences)
- [ ] Skill groups (final taxonomy, not a brain-dump)
- [ ] Each past role with: dates, company, title, location/remote, 2–4 impact bullets
- [ ] 3–6 project blurbs with links + your specific contribution
- [ ] Remote-work paragraph (time zones, async, overlap windows, async tools you're fluent in)
- [ ] CV PDF (final, named `Name-CV-2026.pdf`) — placed in `/public`
- [ ] Open Graph image (1200×630) and favicon set
- [ ] Meta description (~155 chars)

---

## 4. Tech & file structure

```
mySite/
├── public/
│   ├── cv.pdf
│   ├── og.png
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx          # html shell, fonts, metadata
│   │   ├── page.tsx            # composes the sections
│   │   └── globals.css         # tailwind base + tokens
│   ├── components/
│   │   ├── Nav.tsx             # sticky, scroll-spy, CV button
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Education.tsx
│   │   ├── Remote.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   └── data/
│       ├── profile.ts          # name, headline, links, location
│       ├── experience.ts
│       ├── projects.ts
│       └── skills.ts
├── next.config.js              # output: 'export'
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

Keep content in `src/data/*.ts` as typed objects, not inline JSX. Updating a role later should be a data edit, not a component edit.

---

## 5. Design direction

- **Single column, generous whitespace.** Don't fight the scroll.
- **Two typefaces max:** one display (e.g. Inter Tight, Geist, Satoshi) + one mono for code/skill chips. Use `next/font` so they're self-hosted and CLS-free.
- **Limited palette:** background, foreground, one accent. Add dark mode via `prefers-color-scheme` — don't build a theme toggle in v1.
- **Section anchors:** `#about`, `#experience`, etc. so recruiters can deep-link.
- **Sticky nav** with active-section highlight (IntersectionObserver).
- **Motion:** subtle. Use `prefers-reduced-motion`. Avoid scroll-jacking.
- **No hero illustrations of laptops/code.** Type-driven is more senior-looking.

---

## 6. Build phases

### Phase 0 — Setup (≤ 30 min)
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```
- Add `output: 'export'` to `next.config.js`.
- Configure `next/font`, base Tailwind tokens (colors, font families, container).
- Add ESLint + Prettier (you already have your own config style — port it in).

### Phase 1 — Static skeleton
- Layout, Nav, Footer, section placeholders with semantic landmarks (`<header>`, `<main>`, `<section aria-labelledby>`).
- Wire scroll-spy and smooth anchor scrolling.

### Phase 2 — Content sections
- Build Hero → About → Skills → Experience → Projects → Education → Remote → Contact, **in order**, using data files.
- Keep each component dumb; data comes from `src/data/*`.

### Phase 3 — Polish
- Open Graph + Twitter card metadata via `app/layout.tsx` `metadata` export.
- `robots.txt`, `sitemap.xml` (Next can generate these statically).
- 404 page (`app/not-found.tsx`).
- Print stylesheet so the page itself prints to a clean PDF (bonus backup CV).

### Phase 4 — QA before shipping
- Lighthouse mobile + desktop ≥ 95.
- axe DevTools: 0 violations.
- Keyboard-only walkthrough.
- Test on a real phone, not just devtools emulation.
- Verify CV PDF downloads with the right filename.
- Verify `mailto:` and external links have `rel="noopener"`.

### Phase 5 — Deploy to Hostinger
1. `npm run build` → static output lands in `out/`.
2. Upload `out/*` to `public_html/` via Hostinger File Manager or SFTP.
3. Point your custom domain at it; enable free SSL via Hostinger's hPanel.
4. Add a `.htaccess` for clean URLs and a 301 from `www` to apex (or vice versa).
5. Smoke-test the live URL on mobile data, not just wifi.

---

## 7. SEO & shareability

- Title pattern: `Your Name — Senior Full-Stack Engineer` (don't keyword-stuff).
- Meta description: who, what, where (timezone), what you're looking for.
- One `<h1>` per page (in Hero).
- Open Graph image with your name + headline — recruiters share links in Slack/email, this matters.
- Add `application/ld+json` `Person` schema for richer search results.

---

## 8. Stretch ideas (don't block v1)

- Print-optimized résumé view at `/cv` that mirrors the PDF.
- View-source easter egg (HTML comment) for the recruiters who actually peek.
- Plausible / Umami analytics (privacy-friendly, GDPR-safe for EU recruiters).
- Per-application tracked CV links (`?ref=acme`) to see who actually opens it.

---

## 9. Anti-patterns to avoid

- Skill bars / percentage proficiency — universally read as filler.
- Marquee tech logos auto-scrolling — looks like a landing-page template.
- Generic "Hi, I'm a passionate developer" headline.
- A contact form that emails you — recruiters won't fill it. A `mailto:` works better.
- Hiding your email behind JS obfuscation — recruiters copy/paste into ATS.
- Locking everything behind animations that delay first paint.

---

## 10. Next actions

1. Fill out `content.md` (Section 3 checklist). **This is the gate, not the code.**
2. Confirm Hostinger plan supports the static-export path (it does on all plans).
3. Decide on domain + when to point DNS.
4. Once content is drafted, kick off Phase 0.
