# Agus Revansyah — Personal Portfolio

React 18 + Vite + Motion (`motion/react`) + Lucide icons. Plain structured CSS (one file per area).

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build
```

## Where to edit things

| What | File |
| --- | --- |
| All text, links, skills, projects, journey, education | `src/data/content.js` |
| Hero photo (3D portrait) | `public/images/revan-hero.jpg` (+ `revan-hero-sm.jpg` for phones) |
| Social/OG preview image | `public/images/og-image.jpg` |
| Colors, fonts, spacing tokens | top of `src/styles/global.css` (`:root`) |
| Project status labels (`Project` / `In Development` / `Concept`) | `status` field in `PROJECTS` |
| Project thumbnails (CSS mockups) | `src/components/ProjectVisual.jsx` |

### Replacing project mockups with real screenshots
Put images in `public/images/` and, in `ProjectVisual.jsx`, return an `<img loading="lazy" ...>` for that project id instead of the CSS mockup.

### Before deploying
- In `index.html`, change `og:image` / `twitter:image` to absolute URLs on your domain
  (e.g. `https://yourdomain.com/images/og-image.jpg`) and add `og:url` + canonical.
- `public/404.html` is a static 404 for hosts that support it; the app also renders its own 404 for unknown paths.
  On static hosts (Netlify / Vercel / Cloudflare Pages) unknown paths will show the in-app 404 automatically
  only if the host serves `index.html` for them (SPA fallback).

## Notes
- Custom cursor, magnetic buttons and mouse-driven 3D tilt are desktop (fine pointer) only. On touch devices the portrait sways on its own.
- `prefers-reduced-motion` is respected (animations, particles and the loader are minimized).
- Contact form has no backend: it opens WhatsApp (`wa.me/6281947476866`) with a pre-formatted message.
