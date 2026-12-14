// Home page, About section: the Favorites shelf. One tab per group, in this order; the first tab
// opens by default. Pictures live in public/about/favorites/ (and the song covers in
// public/about/covers/, shared with the record). `kind` sets the picture's shape:
//   cover  square album cover          lego   cut-out set on a tile
//   poster 2:3 movie poster            train  cut-out first car, nose to the left
//   hike   landscape that fades into the card
// Picture sources (Wikimedia Commons): ICE 4 by DeffiSK (CC BY-SA 4.0); Shinkansen N700 head car,
// see the Commons file used; NS ICMm 4223 by Alex Noble (CC0); Stockholm A25G tram no. 71 by AleWi
// (CC BY-SA 4.0); Seven Sisters, 20200905_Seven_Sisters-5.jpg. Cairngorms, Yosemite and Joshua Tree
// are my own photos. LEGO set pictures from BrickLink; posters and covers from their publishers.
export type FavoriteKind = 'cover' | 'lego' | 'poster' | 'train' | 'hike';

export interface Favorite {
  title: string;
  sub: string;
  image: string;
}

export interface FavoriteGroup {
  id: string;
  label: string;
  kind: FavoriteKind;
  items: Favorite[];
}

const fav = (file: string) => `/about/favorites/${file}`;
const cover = (id: string) => `/about/covers/${id}.webp`;

export const favorites: FavoriteGroup[] = [
  {
    id: 'songs',
    label: 'Songs',
    kind: 'cover',
    items: [
      { title: 'Runaway', sub: 'Kanye West', image: fav('runaway.webp') },
      { title: 'Time', sub: 'Pink Floyd', image: cover('db216ca805faf5fe35df4ee6') },
      { title: 'Jigsaw Falling Into Place', sub: 'Radiohead', image: cover('de3c04b5fc750b68899b20a9') },
      { title: 'Yoru ni Kakeru', sub: 'YOASOBI', image: fav('yoru-ni-kakeru.webp') },
    ],
  },
  {
    id: 'lego',
    label: 'LEGO sets',
    kind: 'lego',
    items: [
      { title: 'Imperial Star Destroyer', sub: '6211 · 2006', image: '/about/imperial-star-destroyer.webp' },
      { title: 'Death Star', sub: '10188 · 2008', image: fav('death-star.webp') },
      { title: 'The SHIELD Helicarrier', sub: '76042 · 2015', image: fav('helicarrier.webp') },
      { title: 'MB-01 Eagle Command Base', sub: '7690 · 2007', image: fav('eagle-command-base.webp') },
      { title: 'Epic Dragon Battle', sub: '9450 · 2012', image: fav('epic-dragon-battle.webp') },
    ],
  },
  {
    id: 'movies',
    label: 'Movies',
    kind: 'poster',
    items: [
      { title: 'The End of Evangelion', sub: 'Hideaki Anno · 1997', image: fav('end-of-evangelion.webp') },
      { title: 'Rogue One', sub: 'Gareth Edwards · 2016', image: fav('rogue-one.webp') },
      { title: 'Lawrence of Arabia', sub: 'David Lean · 1962', image: fav('lawrence-of-arabia.webp') },
      { title: 'Apocalypse Now', sub: 'Francis Ford Coppola · 1979', image: fav('apocalypse-now.webp') },
    ],
  },
  {
    id: 'trains',
    label: 'Trains',
    kind: 'train',
    items: [
      { title: 'ICE', sub: 'Germany', image: fav('ice.webp') },
      { title: 'Shinkansen', sub: 'Japan', image: fav('shinkansen.webp') },
      { title: 'NS Intercity', sub: 'Netherlands', image: fav('ns-intercity.webp') },
      { title: 'Heritage tram, line 7N', sub: 'Stockholm', image: fav('stockholm-7n.webp') },
    ],
  },
  {
    id: 'hikes',
    label: 'Hikes',
    kind: 'hike',
    items: [
      { title: 'Cairngorms', sub: 'Scotland', image: fav('cairngorms.webp') },
      { title: 'Seven Sisters', sub: 'England', image: fav('seven-sisters.webp') },
      { title: 'Yosemite', sub: 'California', image: fav('yosemite.webp') },
      { title: 'Joshua Tree', sub: 'California', image: fav('joshua-tree.webp') },
    ],
  },
];
