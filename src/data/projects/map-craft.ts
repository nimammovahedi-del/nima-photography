import type { Project } from '../projects';

const f = (n: string) => `/projects/map-craft/${n}`;

export const mapCraft: Project = {
  slug: 'map-craft',
  name: 'Map Craft',
  home:
    'A driving map of Orange County where every street, building and beach is made of blocks. Search for a place, get a route and drive it turn by turn in your browser.',
  summary:
    'A driving map of Orange County, California, rebuilt from open map data at one block per meter. You search for a place or an address, get a route and drive it turn by turn in a blocky car, with live traffic on the freeways. It runs in a web browser on a phone or a computer, and the iPhone and Android apps are coming soon.',
  tags: ['Free', 'No sign-up', '3D map'],
  url: 'https://mcmaps.pages.dev/',
  urlLabel: 'Open Map Craft',
  tagline: 'Drive Orange County, one block at a time.',
  thumbs: [f('home-sm.webp'), f('drive-sm.webp'), f('orbit-sm.webp')],
  hero: {
    kind: 'image',
    src: f('home.webp'),
    alt: 'Map Craft’s home page: the title over a block-built view of the I-405 freeway, with Drive on Web, Get the App (soon) and View Map buttons',
  },
  why: {
    title: 'A real place, made of blocks',
    paras: [
      'A navigation app is useful, but the place you are driving through is usually a flat gray shape. I wanted one where the turn, the bridge and the parking lot are all there around the car, and where the whole world is built out of blocks but is still the real Orange County.',
      'So the streets in Map Craft are real streets, the buildings stand on their real outlines, and the hills rise where laser scans of the ground say they do. It behaves like a navigation app too: it gives directions, knows which streets are one-way and routes around closures.',
      'It is a free beta made for fun, and it says so: it is not for use while driving a real car, because the map and traffic data can be late, missing or wrong. It is an independent project, not affiliated with any game, and the art, the cars and the logo are original.',
    ],
  },
  sections: [
    {
      title: 'Turn by turn, in blocks',
      paras: [
        'The card at the top names the next turn and counts down to it, and the one after that when it comes up quickly. On the road itself, the route is a painted blue lane with arrows, and a gold arrow marks the corner where you turn. Below are your speed, the arrival time and how much of the trip is left.',
        'The car drives the route at a speed that fits each road and slows for the turns. You can drag to look around, zoom, or pick one of four cameras, from a low chase view to one that looks almost straight down. On a phone, it can also follow your own location.',
      ],
      media: {
        kind: 'clip',
        src: f('drive.mp4'),
        poster: f('drive-poster.webp'),
        alt: 'A yellow taxi driving through Laguna Beach and turning right onto Pacific Coast Highway beside the sand',
      },
    },
    {
      title: 'Search that forgives typos',
      paras: [
        'One box finds 11,106 places and 389,616 street addresses. It understands abbreviations, kinds of places like “gas” or “hospital,” and spelling that is a letter or two off, and it tells you which name it thinks you meant.',
        'Pick a result and you get directions: the drive time with traffic as it is, the arrival time and the main roads on the way. You can start from your own location, the car or any other place, swap the two ends, and add a stop during the trip.',
      ],
      media: {
        kind: 'clip',
        src: f('search.mp4'),
        poster: f('search-poster.webp'),
        alt: 'Typing “fashon island,” choosing Fashion Island and seeing the route and drive time on the map',
      },
    },
    {
      title: 'Fly over it',
      paras: [
        'The 3D view lifts you off the road. You move, turn and zoom over the block world with a mouse or with your fingers, and street names float over the streets. Tap any street and Map Craft offers to drive you there.',
      ],
      media: {
        kind: 'clip',
        src: f('orbit.mp4'),
        poster: f('orbit-poster.webp'),
        alt: 'Circling the Balboa Pier in Newport Beach in the 3D view, then tapping Palm Street to drive there',
      },
    },
    {
      title: 'Every block on one flat map',
      paras: [
        'The 2D map shows everything built so far at once: Irvine, Newport Beach, Costa Mesa, Santa Ana, Tustin, Orange, Lake Forest, Laguna Hills, Laguna Woods, Laguna Beach and Aliso Viejo. Everything around them is hatched, and the map key says what that means: not built yet.',
        'Drop a pin anywhere and you can drive to it. No 3D is drawn while the flat map is open, so it is much lighter on a phone, and a small copy of it stays in the corner while you drive.',
      ],
      media: {
        kind: 'image',
        src: f('county.webp'),
        alt: 'The flat map of the 11 cities with freeways colored by speed and the map key open',
      },
    },
    {
      title: 'Live traffic on the roads',
      paras: [
        'Freeways are colored by how fast traffic is moving, from sensors in the lanes. Crashes, hazards and closures appear as pixel signs, and tapping one shows what happened, where, and which agency reported it. Closed stretches turn dark red and routes avoid them.',
        'If something new turns up on the road ahead, Map Craft offers a faster way or lets you keep the route you have.',
      ],
      media: {
        kind: 'image',
        src: f('traffic.webp'),
        alt: 'Closures on Pacific Coast Highway near Laguna Beach, with a card describing one closed lane reported by Caltrans',
      },
    },
    {
      title: 'A garage and a sky',
      paras: [
        'There are eight cars, all drawn for Map Craft: a sedan, an SUV, a pickup, a wedge-shaped electric car, a police car, a taxi, a sports car and an ice cream truck. The garage on the How It Works page uses the same 3D models the map does, and your pick is remembered in your browser.',
        'You can drive by day or by night, or leave the sky on Auto, which follows the real time of day in Orange County. At night the car’s headlights light the road.',
      ],
      media: {
        kind: 'image',
        src: f('garage.webp'),
        alt: 'The garage with the taxi picked, beside a preview of driving at night',
      },
    },
    {
      title: 'One command, start to finish',
      paras: [
        'The How It’s Built page walks through the whole build, step by step, with a picture of what each one makes. One command runs all of it, from raw map data to a map on the web. There is also a chart of the chunks the map is built in, and a slider that shows how little of it has to be loaded at once.',
      ],
      media: {
        kind: 'image',
        src: f('pipeline.webp'),
        alt: 'The six build steps on the How It’s Built page, open on Bake the blocks',
      },
    },
    {
      title: 'Checked before it ships',
      paras: [
        'Building a county from data leaves faults: a gap where two chunks meet, a bridge that climbs in stair steps, a freeway whose two halves sit at different heights. So a browser on a build server photographs junctions, bridges, freeways, streets, places and chunk seams, 743 photos in all, and they go through a review in several steps.',
        'A first pass flagged anything that looked wrong, 148 photos. A second, stricter pass checked each flag and kept only the real defects, 39 of them. The cause of each is fixed in the build tools, the chunks are rebuilt, and the same spots are photographed again. The site shows four of the fixes as before and after pictures you can drag between.',
      ],
      media: {
        kind: 'image',
        src: f('quality.webp'),
        alt: 'The quality check: photos taken, flagged, confirmed and fixed, beside a before and after of a gap in the Foothill toll road',
      },
    },
  ],
  how: {
    title: 'How Map Craft was built',
    intro:
      'Map Craft has two halves: a build that turns open data into a block world and cuts it into small pieces, and a viewer that streams those pieces into the browser and draws them. A small traffic server sits beside them.',
    stats: [
      { value: '733 km²', label: 'across 11 cities, in blocks' },
      { value: '1.07B', label: 'block faces drawn' },
      { value: '358,634', label: 'road segments' },
      { value: '123', label: 'chunks built side by side' },
    ],
    flows: [
      {
        title: 'From open data to blocks',
        steps: [
          {
            name: 'Gather',
            text: 'Roads, building outlines and place names come from OpenStreetMap, whose map is made by volunteers. Overture Maps fills in buildings, places and addresses, OpenAddresses supplies street addresses, and USGS laser scans give the height of the ground. Roof colors that are missing come from aerial photos.',
          },
          {
            name: 'Bake',
            text: 'Arnis, an open-source tool, turns that data into a block world. Each chunk, about 6 km², is baked on its own, so chunks can build side by side. I build Arnis with a small patch that gives every chunk the same base height, so neighbors agree on where the ground is.',
          },
          {
            name: 'Convert',
            text: 'My converter maps every block to an original set of colors and shapes, keeps only the faces that can be seen, merges them into larger ones, and writes them out as squares of 512 by 512 blocks.',
          },
          {
            name: 'Build the road graph',
            text: 'The same map data becomes a network of road segments with one-way streets and ramps. Addresses and places are placed on it with a rule for where a car should stop: on the address’s own street when that is close enough, and never on a freeway or a ramp.',
          },
          {
            name: 'Join',
            text: 'The chunks are put back into one world. Where two meet, the ground on both sides is blended, the overlap is cut away and missing side faces are added, so a road carries on across the seam. Their road networks are merged, so a route can cross from one chunk to the next.',
          },
        ],
      },
      {
        title: 'In your browser',
        steps: [
          {
            name: 'Stream',
            text: 'The whole map is 4.2 GB, far too much for a phone to hold. While you drive, the viewer loads only the squares within 750 blocks of the car and drops them behind it. The 3D view reaches farther, to 1,300.',
          },
          {
            name: 'Draw',
            text: 'three.js, an open-source library, draws the blocks with WebGL. Each face is a 16-byte record read by the graphics chip, and a still view is barely redrawn at all.',
          },
          {
            name: 'Route',
            text: 'A* search, running in the page, finds the fastest way by travel time. It uses live freeway speeds where there is a sensor and a typical speed for the kind of road everywhere else.',
          },
          {
            name: 'Guide',
            text: 'The viewer works out each turn, the arrival side of the street and the time left. If you drive with your own location and leave the route, it finds a new one.',
          },
        ],
      },
      {
        title: 'Live traffic',
        steps: [
          {
            name: 'Four feeds',
            text: 'Highway Patrol incidents are checked every minute, Caltrans lane closures and freeway sensor speeds every five minutes, and TomTom’s city street incidents every twenty.',
          },
          {
            name: 'One small server',
            text: 'A Cloudflare Worker gathers the feeds, trims them to Orange County and keeps the keys secret. Drivers share one fetch, and if a feed goes down the server keeps handing out the last good answer.',
          },
          {
            name: 'Placed on the road',
            text: 'The viewer matches each sensor to the freeway and direction it sits on and spreads its speed along up to 800 meters of that road each way. Incidents snap to the nearest road.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'A program that drives every road',
        text: 'Besides the photos, a program follows every road of the finished map, one sample per block, and lists the steps, gaps and bridge faults a driver would meet, each with its location. That list is still not empty. The map is a beta, and it has bumps.',
      },
      {
        title: 'Your location stays on your device',
        text: 'There are no accounts, no ads and no tracking cookies. If you allow location, it is used only inside your browser and never sent to the site. Your settings, car and searches stay there too, and a request for traffic carries no location.',
      },
      {
        title: 'Built on open work',
        text: 'Map data is © OpenStreetMap contributors (ODbL), with buildings, places and addresses from Overture Maps and elevation from USGS 3DEP and Mapterhorn. The block world is generated by Arnis (Apache-2.0) and drawn with three.js (MIT). The block art and palette are original, and Map Craft is not affiliated with any game.',
      },
    ],
  },
};
