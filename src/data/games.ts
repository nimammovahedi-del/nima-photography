// The Games page: one wide banner card per game, newest first, all drawn the same way.
// Each game has its own page at /games/<slug>. Captures are kept in public/games/<slug>/.

export interface Game {
  slug: string;
  name: string;
  /** Two sentences for the home page card (phones show the first). */
  home: string;
  /** One or two sentences for the card. */
  summary: string;
  tags: string[];
  /** Where to play it. Absent = still in development. */
  url?: string;
  /** The card's wide banner (1800 × 663): the game's title screen or poster. */
  thumb?: string;
  /** The words of the card's link to the game's own page. */
  read: string;
  /** Still being made: the tag on its home card, such as "In development". */
  soon?: string;
}

export const games: Game[] = [
  {
    slug: 'umbara',
    name: 'Umbara',
    home:
      'A night-time first-person shooter where you fight an enemy you can’t see without help. Watch the full trailer and see how I made it.',
    summary:
      'A night-time first-person shooter where you fight an enemy you can’t see without help. Made in Godot, with every original model built by script. Watch the full trailer and see how I made it.',
    tags: ['Free', 'Browser', 'Godot', 'Trailer'],
    url: 'https://umbara-asy.pages.dev/',
    thumb: '/games/umbara/cover.webp',
    read: 'Trailer and how I made it',
  },
  {
    slug: 'neon-nightrunner',
    name: 'Neon Nightrunner',
    home:
      'Arcade night racing through a neon city under curfew. Free for Windows and Mac: see the trailer, the six cars from first sketch to now, and how a shelved game turned into a racing one.',
    summary:
      'Arcade night racing through a neon city under curfew: pick a car, drift the wet streets and reach the transmitter before the clock runs out. Free for Windows and Mac, made in Godot. Watch the trailer and see how I made it.',
    tags: ['Free', 'Windows and Mac', 'Godot', 'Trailer'],
    url: 'https://neonnightrun.pages.dev/downloads.html#game',
    thumb: '/games/neon-nightrunner/banner.webp',
    read: 'Trailer and how I made it',
  },
  {
    slug: 'oc-lockdown',
    name: 'OC Lockdown',
    home:
      'A roadblock strategy game on the real streets of Orange County, rebuilt in blocks. A getaway car is loose, and you have to close every way out before it finds one.',
    summary:
      'A roadblock strategy game on the real streets of Orange County, rebuilt in blocks. A getaway car you can’t see is loose, and you have to close every way out before it finds one. 33 chases in 6 districts.',
    tags: ['Free', 'Browser', 'Desktop and phone'],
    url: 'https://oclockdown.pages.dev/',
    thumb: '/games/oc-lockdown/banner.webp',
    read: 'How I made it',
  },
  {
    slug: 'capy-time',
    name: 'Capy Time',
    home:
      'A small, calm evening at the zoo, as a capybara. A cozy game for a computer or a phone, with no score and no way to lose.',
    summary:
      'A small, calm evening at the zoo, as a capybara. A cozy 3D game for the browser, on a computer or a phone, with no score and no way to lose.',
    tags: ['Free', 'Browser', 'Desktop and phone'],
    url: 'https://capytime.pages.dev/',
    thumb: '/games/capy-time/banner.webp',
    read: 'How I made it',
  },
];
