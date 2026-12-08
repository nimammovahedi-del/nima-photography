# December 2026 photo batch: brief for the cloud session

Owner: Nima. He wants this run end to end in the cloud with no questions back; his answers are below.
Work on branch `claude/photo-batch-dec` (this branch). Delete this whole `photo-batch/` folder before the PR is final.

## What is here

- `full/`: 734 new photos, already deduplicated (exact copies), rotated upright, max 2400px, EXIF kept.
  Named `<city-slug>-NN.jpg` (London `london-NNN.jpg`). Do not re-encode them again.
- `batch.json`: one record per photo: file, source (original path on the Mac), country, city, area (London
  neighbourhood: Westminster, Canary Wharf, Richmond, Kensington, City of London), width, height, orientation.
- `layout-mock.html`: the approved layout (option C, "rhythm grid"), standalone mock; read its JS.
- Mix: 570ish vertical, 165ish horizontal. Cameras: Canon 7D II / 5D II, plus 68 Fujifilm X-E1 shots in London.

## How the site takes photos (read before moving files)

- `src/data/photos.yaml` = metadata + page order (read its header comment). `src/site.config.ts` = tabs, sub-tabs,
  countries and map cities. `src/lib/photos.ts` loads them. `src/components/Gallery.astro` = the grid.
- The top folder in `src/photos/<category>/` sets a photo's main tab; it is fixed once uploaded. The photo also shows
  on its country/city page through `country:`/`city:`.
- Pushing files into `src/photos/**` triggers `.github/workflows/photos.yml`: it uploads them to R2, removes them from
  the repo and commits `src/data/photo-manifest.json` back to the branch. So: `git mv` files from `full/` into
  `src/photos/<category>/` in chunks of about 150, push, wait for that Action run to finish (`gh run watch`),
  `git pull --rebase`, then the next chunk. Never put secrets anywhere; the Action already has them.

## Nima's decisions

1. Use every photo except near-identical shots: when two or more frames are near the same, keep the best one
   (sharpest, best composition) and drop the rest (just don't move them; they vanish with `photo-batch/`).
2. Every new place is its own city on the map with real coordinates: Aswan, Nile (a point on the river between
   Luxor and Aswan), Vienna, Barcelona, Windsor, Surrey Hills, Frankfurt, Joshua Tree, Mojave Desert, Palomar
   Mountain, San Luis Obispo, Utah (use the place the photos show, e.g. Zion if obvious), Los Angeles.
   Existing ones get photos: London, Oxford, York, Berlin, Dresden, Cairo, Alexandria, Luxor, Casablanca, Fez,
   Marrakesh, Rabat, Lisbon, Porto, Sintra, New York, Washington DC, Orange County, Seattle, Red Rock Canyon.
   Remove map cities that end up with zero photos (e.g. Philadelphia; check Palm Desert, New Forest, Oslo,
   Clifden, Kilkenny against photos.yaml). Keep countries. The photography globes must stay exactly as they are,
   and every city label must stay visible on the maps (Southern California gets crowded: check it).
3. Fujifilm X-E1 shots: read the film simulation from the maker notes (`apt-get install -y libimage-exiftool-perl`,
   `exiftool -FilmMode -Saturation ...`). Real simulations (Classic Chrome, Velvia, Astia, Pro Neg, monochrome...)
   go in `src/photos/film/` with `filmSim:`; plain Provia/Standard stay normal photos.
4. Tags: a fixed vocabulary of about 25 useful tags for organizing (birds, trains, planes, boats, cars, trams,
   gothic, mosques, ancient egypt, castles, bridges, skyline, street life, markets, desert, beach, night, snow,
   gardens, museums, rivers, ...). Settle the list after captioning; every tag should hold several photos. Retag the
   285 existing photos onto the same vocabulary. Show tags as clickable chips in the full-screen viewer, and give
   each tag its own page (`/tags/<tag>`, same gallery). No tag cloud elsewhere unless it is tasteful.
5. Tabs: no country page and no top-level architecture-style tab. Architecture styles become sub-tabs of
   Architecture (e.g. Ancient Egyptian, Islamic & Moorish, Gothic, Baroque, Modern & Glass; reuse existing subs).
   A new top-level tab only for a very common subject type, like Vehicles (Trains, Planes, Cars, Boats, Trams) or
   biomes (Desert, etc.); as a rule of thumb 40+ photos. Biomes that are small go as Nature sub-tabs (Deserts).
   New sub-tabs each get a `cover: true` photo; landing mosaics must still look good.
6. Layout: build option C from `layout-mock.html` into `Gallery.astro` for the normal grid (Film keeps its own
   print layout). Desktop beat: 3 verticals, then a pair of horizontals, then 3 verticals, then one horizontal as a
   centered hero capped at the height of a full vertical row; when one shape runs out the other fills in; a short
   last row never grows past a full row. iPhone: 2 verticals / 1 horizontal / 2 verticals / 2 horizontals. Never
   crop. Keep hover titles, the lightbox (its order must follow the on-screen order), blur placeholders, srcset
   sizes, light + dark mode. Server-render it (no layout jump); widths come from the manifest.
7. Order within each city: by aesthetics: let color and tone flow, put the strongest horizontals in hero slots,
   open each city with a striking photo, don't put two near-similar scenes side by side.
8. Captions: use Sonnet subagents (Agent tool, model "sonnet") in parallel, all in one go, about 40 photos each,
   on 1024px copies made in /tmp. Each returns JSON per photo: title (short, Title Case, like the existing ones),
   alt (one sentence describing it), tags, category + sub, near-duplicate group, hero-worthy yes/no, dominant
   tones. Then review for consistency yourself.

## House rules

US spelling. Look of the site unchanged otherwise. Check with `npm run build` and screenshots (Playwright, light +
dark, 1440px + iPhone) of: a city page (New York, Vienna, London), Architecture landing, a new tab, a tag page,
the maps of United States / Egypt / England. Fix what looks off.

## Finish

Open a PR to main from this branch. The PR body must start with these two lines exactly:

    <!-- claude-projects-attribution: {"github_login":"nimammovahedi-del"} -->
    _Requested by **Nima** · [project thread](https://claude.ai/code/project/chan_01A4CVd9rRWiZ6uxZX8fbHU7?thread=cmsg_01A4CVd9rRWiZ6uxZX8fbHU7H5awWk4YBqM7HhiXNDTYia)_

and end with "🤖 Generated with [Claude Code](https://claude.com/claude-code)". Summarize: photos added per city,
dropped near-duplicates, new tabs/sub-tabs, the tag list, map changes. Then assign nimammovahedi-del and request
their review (separate calls). Do NOT merge: Nima merges when he says "publish".
Commits end with "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>".
