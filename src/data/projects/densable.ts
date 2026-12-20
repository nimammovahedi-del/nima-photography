import type { Project } from '../projects';

const f = (n: string) => `/projects/densable/${n}`;

export const densable: Project = {
  slug: 'densable',
  name: 'Densable',
  home:
    'Type an address and see what California’s new transit housing law, SB 79, allows there. Every lot near a qualifying station, next to what stands today.',
  summary:
    'Type an address and see what California’s SB 79 allows there. Densable works out the height and homes allowed on every lot near a qualifying station, next to what stands today. It adds city totals, tracks which cities have delayed the law or are in court over it, and lets you download every lot.',
  tags: ['Free', 'No sign-up', '100 cities'],
  url: 'https://densable.pages.dev/',
  urlLabel: 'Open Densable',
  more: { label: 'Where each city stands', url: 'https://densable.pages.dev/status/' },
  tagline: 'Type an address. See what SB 79 allows there.',
  thumbs: [f('home-sm.webp'), f('map-sm.webp'), f('street-3d-sm.webp')],
  hero: {
    kind: 'image',
    src: f('home.webp'),
    alt: 'Densable’s home page: “Type an address. See what SB 79 allows there,” with an address search beside a today-versus-SB 79 view of Wilshire / La Cienega in Los Angeles',
  },
  why: {
    title: 'A floor, not a forecast',
    paras: [
      'SB 79 took effect on July 1, 2026. Near qualifying stations, cities must now allow buildings of a certain height and density, whatever their old zoning said. It is one of the biggest changes to California housing law in years, but the law is written in rings, tiers and ratios, and it is hard to picture what it means for a single street.',
      'Densable turns those rules into a number of homes for each lot, and puts it beside what stands there now. It is careful about what that number means. It is the least a city must allow, not a forecast: owners decide whether to build, and most lots will not change soon.',
    ],
  },
  sections: [
    {
      title: 'The law in 30 seconds',
      paras: [
        'Two things set what a lot gets. Distance comes first: the closer a lot is to a station entrance, the taller and denser the city must let it be, from 55 feet at the half-mile ring up to 75 feet within a quarter mile, and 20 feet more within 200 feet of an entrance.',
        'Then the line: subways, BART and busy commuter rail are Tier 1, and light rail, Muni Metro and rapid bus are Tier 2. The half-mile ring only applies in cities of 35,000 people or more.',
      ],
      media: {
        kind: 'image',
        src: f('law.webp'),
        ratio: '1600 / 510',
        alt: 'Three cards: distance sets the height, the line sets the tier, and a floor, not a forecast',
      },
    },
    {
      title: 'Try it on one lot',
      paras: [
        'Take a 7,500 square foot lot 600 feet from a subway entrance. Zoned for one house, it would hold one. Under SB 79 it must be allowed to reach 75 feet, about seven storeys, and it counts as 21 homes.',
        'Move the lot, resize it or change the home size, and the numbers follow. Densable counts the smaller of two limits, homes per acre and floor space, and a lot that would hold fewer than five homes counts as zero, because projects need at least five.',
      ],
      media: {
        kind: 'image',
        src: f('lot.webp'),
        alt: 'The one-lot calculator: a lot 600 feet from a subway entrance must allow 75 feet and counts as 21 homes, against 1 under its current zoning',
      },
    },
    {
      title: 'Add up every lot',
      paras: [
        'Across 405,294 lots near 757 stations in 63 cities, SB 79’s minimums make room for about 8.4 million homes at 800 square feet each. About 1.45 million stand there now, which makes the room 5.8 times the homes there today.',
        'Another 37 cities and areas in Sacramento, Santa Clara, Alameda and San Mateo counties add room for about 4.3 million more, but those counties don’t publish how many homes stand on each lot, so they show room only.',
      ],
      media: {
        kind: 'image',
        src: f('sum.webp'),
        ratio: '1600 / 703',
        alt: 'About 1.45 million homes on these lots today, against room for 8.42 million under SB 79’s minimums',
      },
    },
    {
      title: 'Every lot on the map',
      paras: [
        'The map covers every lot near a qualifying station in seven counties. Zoomed out, each circle is the room for homes around a station. Zoom in and the lots appear one by one, and the counts at the top follow whatever is in view.',
        'Tabs beside the map show one lot’s numbers, filter lots by land use, list the lots in view and download them.',
      ],
      media: {
        kind: 'image',
        src: f('map.webp'),
        alt: 'The map of central Los Angeles, with circles sized by room for homes around each station and the totals for the whole map beside it',
      },
    },
    {
      title: 'See it in 3D',
      paras: [
        'Any street can be opened in 3D. Grey is what stands today, and each violet band is a storey that SB 79 now allows, shaded by how many extra homes the lot gains. Parks and public land stay flat.',
        'The heights are the law’s minimum, not a design for any building.',
      ],
      media: {
        kind: 'image',
        src: f('street-3d.webp'),
        alt: 'The lots around Wilshire / La Cienega in 3D, each raised to the height SB 79 allows',
      },
    },
    {
      title: 'Not all of it is open yet',
      paras: [
        'Cities can delay SB 79 with local plans, and several have. As of December 2026, only 27% of the room is in force. Los Angeles is phasing it in to about 2030, San Francisco has delayed it to 2032 and is in court, San Diego County’s stop map is a draft that is also in court, and the state has found Beverly Hills not compliant.',
      ],
      media: {
        kind: 'image',
        src: f('status.webp'),
        ratio: '1600 / 759',
        alt: 'A bar splitting the room for homes into in force, phased in, draft map in court, delayed in court and not compliant',
      },
    },
    {
      title: 'Where each city stands',
      paras: [
        'A status page follows every city that has delayed the law, swapped in its own plan, been told by the state that its rules break the law, or been sued, with a source for each. Each city also has its own page, with the room by station, its biggest sites, what its current zoning allows next to SB 79, and the new housing permitted near its stations since the law began.',
      ],
      media: {
        kind: 'image',
        src: f('cities.webp'),
        alt: 'The “Where each city stands” page, with San Francisco and Santa Monica marked “Delayed, state approved”',
      },
    },
  ],
  how: {
    title: 'How Densable counts homes',
    intro:
      'Everything comes from public records, and the count is rerun every week. It is checked against the one city that has published its own count.',
    stats: [
      { value: '405,294', label: 'lots measured' },
      { value: '1,048', label: 'qualifying stations' },
      { value: '100', label: 'cities and areas' },
      { value: '8.42M', label: 'homes of room, where homes today are known' },
    ],
    flows: [
      {
        title: 'From a stop map to a number of homes',
        steps: [
          {
            name: 'Find the stations',
            text: 'The regional planning agencies’ official SB 79 maps (SCAG, MTC, SANDAG and SACOG) give each qualifying stop, its entrances and its tier. San Diego County’s map is still a draft.',
          },
          {
            name: 'Measure every lot',
            text: 'County parcel shapes are measured from their nearest edge to the nearest station entrance, in feet.',
          },
          {
            name: 'Apply the rules',
            text: 'The distance and the tier set the lot’s minimum height, homes per acre and floor-area ratio. Where it is encoded, the city’s current zone is worked out too, to compare.',
          },
          {
            name: 'Count the homes',
            text: 'Homes per lot are the smaller of two limits: acres times homes per acre, or the floor space allowed, 85% of it counted as homes, divided by the home size. The default is 800 square feet, and every map lets you change it.',
          },
          {
            name: 'Compare with today',
            text: 'Homes on each lot now come from the county assessor. Extra homes are room minus today, lot by lot, never below zero.',
          },
          {
            name: 'Add up and check',
            text: 'Lots are totalled by station, land use and city, and compared with the counts cities have published.',
          },
        ],
      },
    ],
    example: {
      title: 'A lot 600 feet from a subway',
      intro:
        'The home page’s own example. A 7,500 square foot lot inside the quarter-mile ring of a Tier 1 station must allow 120 homes per acre and a floor-area ratio of 3.5.',
      sums: [
        {
          terms: [
            { label: 'Acres', value: '0.172' },
            { label: 'Homes per acre', value: '120', op: '×' },
          ],
          total: { label: 'Homes-per-acre limit', value: '21' },
        },
        {
          terms: [
            { label: 'Lot sq ft', value: '7,500' },
            { label: 'FAR', value: '3.5', op: '×' },
            { label: 'Counted as homes', value: '85%', op: '×' },
          ],
          total: { label: 'Sq ft of homes', value: '22,313' },
        },
      ],
      answer:
        'At 800 square feet a home, that floor space holds 28 homes. The smaller limit wins, so the lot counts as 21 homes, where its current zoning allows 1.',
    },
    notes: [
      {
        title: 'Checked against a city',
        text: 'Beverly Hills is the one city that published its own count. Densable finds room for 20,764 homes there and the city counts 22,484, within 8%.',
      },
      {
        title: 'Open data',
        text: 'Every lot can be downloaded by city, with its assessor ID, address, land use, size, homes today, nearest station and distance, SB 79 standard and room for homes. It is free to reuse with credit.',
      },
      {
        title: 'What it leaves out',
        text: 'City zoning is a base-zone estimate, the state density bonus is not added, public and institutional lots are left out, and condo buildings count as one lot. It is not legal advice.',
      },
    ],
  },
};
