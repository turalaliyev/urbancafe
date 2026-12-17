# Urban Café — website

React (Vite) website for Urban Café, Baku. Design direction follows the Cova
reference site (Anton display type, script accents, smooth scroll, parallax).

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Pages

| Route        | Page                                   |
| ------------ | -------------------------------------- |
| `/`          | Home — hero, story, favourites, locations |
| `/menu`      | Menu with category tabs                |
| `/locations` | White City and Zorge Park              |
| `/about`     | Story and highlights                   |
| `/gallery`   | Parallax masonry gallery               |
| `/contact`   | Contact details and message form       |
| `/admin`     | Admin panel (UI only, see below)       |

## Smooth scrolling and parallax

- `src/components/layout/SmoothScroll.jsx` — Lenis inertial scrolling for the whole site.
- `src/components/ui/ParallaxImage.jsx` — image drift tied to scroll position (Framer Motion `useScroll`).
- Hero and page headers have their own parallax backgrounds.
- `prefers-reduced-motion` disables the marquee, scroll cue and parallax drift.

## Content and data

All content lives in `src/data/siteData.js`.

- **Real (from public sources):** branch names, phone numbers, White City address,
  hours (09:00–00:00), rating, follower count, dish names, features (Wi-Fi, laptop
  friendly, pet friendly), Instagram and website links.
- **Placeholders, to confirm with the client:** all prices (AZN), dish descriptions,
  Zorge Park street address, the About/story copy, form behaviour, and the
  brand colours (taken from the café's warm tones, not an official palette).
- **Images:** currently hot-linked from public listing photos. Replace with
  client-supplied files in `public/images/` and update `IMG` in `siteData.js`.
  Broken images fall back to a styled placeholder.

## Admin panel (`/admin`)

Currently a UI shell over the same dummy data: dashboard, menu items, locations,
gallery and settings. It is not linked from the public navigation (a small
"Staff" link sits in the footer). Authentication and storage come next with
**Supabase**; the `siteData.js` module is the seam to replace.

## Deployment

`vercel.json` and `public/_redirects` rewrite all routes to `index.html`, so
deep links such as `/menu` and `/admin` work on Vercel and Netlify.
