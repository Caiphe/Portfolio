# mySite — Marc Caiphe Portfolio

A one-page personal site for Marc Caiphe, Senior Full-Stack Engineer. Built with **Next.js 16 (App Router) + Tailwind CSS 4** as a static export, designed to drop straight onto **Hostinger** shared hosting.

## Quick start

```bash
npm install        # if you haven't yet (already done by scaffold)
npm run dev        # local dev at http://localhost:3000
npm run build      # static export → ./out
```

Preview the static export locally:

```bash
npx serve out -s
```

## Project layout

```
src/
  app/
    layout.tsx       # html shell, fonts (Inter + Playfair), metadata
    page.tsx         # composes the sections
    globals.css      # tailwind v4 + design tokens (warm cream / terracotta)
  components/
    Nav.tsx          # sticky, scroll-spy, CV button, mobile menu
    Hero.tsx
    About.tsx
    Expertise.tsx
    Experience.tsx
    Education.tsx
    Contact.tsx
    Footer.tsx
    Section.tsx      # shared section shell with serif title + "."
  data/
    profile.ts       # name, headline, links, location, nav links, stats
    expertise.ts     # grouped competencies
    experience.ts    # roles + bullets
    education.ts     # qualifications
public/
  marc-portrait.png  # hero portrait + OG image
  favicon.svg
  Marc-Caiphe-Resume.pdf  # ← YOU NEED TO ADD THIS (see below)
```

## Things you need to do before going live

1. **Drop in the real CV PDF.** Save it as `public/Marc-Caiphe-Resume.pdf`. The Replit site exposed an HTML file under that name, so it's not a usable PDF.
2. **Add a GitHub URL** in `src/data/profile.ts` (`profile.github`) and uncomment the link in `Footer.tsx`/`Contact.tsx` if you want it visible.
3. **Rewrite About + Experience copy** to focus on impact, not duties (numbers, scale, customers, team size).
4. **Update `metadataBase`** in `src/app/layout.tsx` to your real domain.
5. **Generate a proper OG image** (1200×630) — right now `marc-portrait.png` is reused, which is fine but a typographic card performs better in Slack/LinkedIn.

## Design tokens

Defined in `src/app/globals.css` under `@theme`:

| Token                  | Light                | Dark                 |
| ---------------------- | -------------------- | -------------------- |
| `--color-background`   | `hsl(36 33% 96%)`    | `hsl(30 4% 10%)`     |
| `--color-foreground`   | `hsl(30 4% 17%)`     | `hsl(36 33% 90%)`    |
| `--color-accent`       | `hsl(12 71% 31%)`    | `hsl(12 71% 40%)`    |
| `--color-card`         | `hsl(36 50% 98%)`    | `hsl(30 4% 12%)`     |
| `--color-border`       | `hsl(30 15% 85%)`    | `hsl(30 4% 20%)`     |

Fonts: **Inter** (sans), **Playfair Display** (serif display, used for section titles and stats).

## Deploying to Hostinger

1. `npm run build` — produces a complete static site in `./out/`.
2. In hPanel → **File Manager**, open `public_html/`.
3. Upload **the contents of `out/`** (not the `out` folder itself) into `public_html/`. SFTP works equally well.
4. Enable free SSL in hPanel → SSL.
5. Add a redirect (apex ⇄ www) in hPanel → Domains.

Static export gives you flat HTML/CSS/JS — no Node runtime required.
