// @ts-check
import { defineConfig } from 'astro/config';

// The cameras used to live under /about; their pages moved to /photography/cameras.
const cameraSlugs = ['canon-eos-5d-mark-ii', 'canon-eos-7d-mark-ii', 'fujifilm-x-e1'];

export default defineConfig({
  site: 'https://nimamovahedi.com',
  // Fetch a page as soon as the pointer rests on (or a finger touches) its link, so the click
  // opens it at once.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // The Places explorer (the old home page) now lives at /photography; keep old links working.
  redirects: {
    '/places': '/photography',
    '/cities': '/photography',
    // About is now the last section of the home page.
    '/about': '/#about',
    // Best Bricks was listed as "Brick Rater" while it was being built.
    '/projects/brick-rater': '/projects/best-bricks',
    // Densable took Diligently's place on the Projects list.
    '/projects/diligently': '/projects/densable',
    // Ergo was renamed Lexpert when it moved to lexpert.app.
    '/projects/ergo': '/projects/lexpert',
    ...Object.fromEntries(cameraSlugs.map((s) => [`/about/${s}`, `/photography/cameras/${s}`])),
  },
});
