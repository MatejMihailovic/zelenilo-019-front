# Zelenilo Original 019

Website of **ZELENILO ORIGINAL 019 d.o.o.** from Negotin, Serbia: landscaping and maintenance of gardens, parks, vineyards and forests.

Single-page site in three languages (Serbian, English, German), built with React, Vite and Tailwind CSS.

## Development

```bash
npm install
npm run dev       # local dev server
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint
```

The first `dev`/`build` run takes a little longer while the photos are converted (results are cached in `node_modules/.cache`).

## Structure

| Path | What it is |
| --- | --- |
| `src/i18n/translations.js` | All visible text, in `sr`, `en` and `de`. Every language has the same keys. |
| `src/data/company.js` | Phone, email, tax ID, map link. Change these in one place. |
| `src/data/photos.js` | Project photos: category, caption in each language, slideshow order. |
| `src/assets/work/` | Original photos (JPG). |
| `src/components/` | One component per page section, plus `Slideshow`, `Lightbox` and `Photo`. |
| `src/pages/HomePage.jsx` | Order of the sections on the page. |

## Languages and URLs

Each language has its own address: `/sr`, `/en`, `/de`. Serbian is the default: visiting `/` (or any unknown address) opens `/sr`. The default is set by `DEFAULT_LANGUAGE` in `src/i18n/languages.js`. The old `/gallery` and `/contact` addresses redirect to the matching section of the Serbian page.

## Adding a photo

1. Put the photo (`.jpg` or `.jpeg`) in `src/assets/work/` with a descriptive name, e.g. `park-05.jpg`. Photos straight from a phone or WhatsApp are fine.
2. Add an entry to `PHOTOS` in `src/data/photos.js` with its `id` (`"park-05"`), `category` (`gardens`, `parks`, `vineyards` or `forests`) and a caption in all three languages. Its position in the list is its position in the slideshow.

At build time, `vite-imagetools` generates resized AVIF and WebP versions (max. 1600 px) and a thumbnail.

## Deployment

Vercel builds every push to GitHub:

| Branch | Environment | Address |
| --- | --- | --- |
| `develop` | Preview (check changes here first) | https://zelenilo-019-front-git-develop-matejmihailovics-projects.vercel.app |
| `main` | Production | https://zelenilo-019-front.vercel.app |

Work on `develop` and push it to update the preview. When it looks right, release it:

```bash
git switch main
git merge --ff-only develop
git push origin main
git switch develop
```

`vercel.json` rewrites every path to `index.html`, so the language URLs work on Vercel. Other static hosts need the same single-page-app fallback.
