# Our Little Universe ❤️

A private, romantic scrapbook website built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install      # first time only
npm run dev      # http://localhost:3000, live-reloads as you edit
npm run build    # production build
npm start        # serve the production build
```

## Deploy to Vercel

The project is ready for Vercel: `vercel.json` sets the framework, build commands, caching for photos, and headers that keep the site out of search engines.

1. Push your latest changes to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new), import the GitHub repository, and press **Deploy**. All the settings are picked up automatically, so there is nothing to fill in.
3. Your site will be at `https://<project-name>.vercel.app`. Every push to GitHub redeploys it automatically.

Optional:
- **Custom domain:** add it under Project → Settings → Domains, then add an environment variable `NEXT_PUBLIC_SITE_URL=https://your-domain.com` so link previews use it.
- **Password:** Project → Settings → Deployment Protection. Note that on the free plan this protects preview links only, not the main link.

The countdown popup and the timer run on the visitor's own phone, using their local time, so it doesn't matter which timezone Vercel's servers are in.

## Personalise it: one file

Everything personal is in **`data/loveConfig.ts`**. Search it for `TODO`.

| What | Field |
|---|---|
| Her name / your name | `partnerName`, `yourName` |
| When you got together (drives the live timer) | `relationshipStartDate`, e.g. `"2024-02-14"` or `"2024-02-14T19:30"` (local time) |
| Hero photo, heading, subtitle | `hero` |
| Gallery photos, captions, dates | `memories` (`caption` and `date` are optional) |
| The love letter | `loveLetter`: `greeting`, `paragraphs` (one string per paragraph), `closing`, `signature` |
| Final section | `forever` |
| Music | `music` (set to `null` to remove the button) |
| Countdown popup until a set moment | `revealAt`, e.g. `"2026-12-15T00:00"`, or `null` for no popup |

## Photos

- Hero photo: `public/images/hero.jpg`
- Gallery: `public/images/memories/` (currently `memory-01.jpg` … `memory-26.jpg`)

To add one, drop the file into `public/images/memories/`, then add a line to `memories` in the config:

```ts
{ src: "/images/memories/our-trip.jpg", alt: "Us at the beach", caption: "Goa ☀️", date: "March 2025" },
```

The order of the list is the order on the page. Next.js resizes and converts images automatically, so full-size phone photos are fine.
Your original photos are still untouched in the top-level `images/` folder.

## Music

Put an MP3 at `public/music/our-song.mp3`. A small player button appears in the bottom-right corner.
Music never autoplays; it only starts when someone presses play. If the file is missing, the button stays hidden.

## Built-in details

- The timer counts real calendar time (years → months → days → h:m:s), including month lengths, leap years and daylight saving. It recalculates from the clock every second, so it never drifts.
- Reduced motion: if the device has "Reduce motion" turned on, floating hearts and big animations are turned off.
- The site is marked `noindex`, so search engines won't list it.
- The lightbox supports arrow keys, Esc, and swiping on phones.

## Structure

```
app/          layout.tsx (fonts, metadata), page.tsx, globals.css (theme), icon.svg (favicon)
components/   Hero, LoveTimer, MemoriesGallery, PhotoLightbox,
              LoveLetter, MusicPlayer, ForeverSection, MemoryMarquee, FloatingHearts, SectionHeading
data/         loveConfig.ts  ← edit this
lib/          relationshipTime.ts (timer maths)
types/        love.ts (TypeScript interfaces)
public/       images/, music/
```
# vishakha-birthday
