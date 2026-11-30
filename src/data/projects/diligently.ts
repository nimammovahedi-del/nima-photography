import type { Project } from '../projects';

const f = (n: string) => `/projects/diligently/${n}`;

export const diligently: Project = {
  slug: 'diligently',
  name: 'Diligently',
  home:
    'Look up a company and see its whole corporate family in one place, with the public records tied to any member. Every record links to its official source and shows how it was matched.',
  summary:
    'Look up a company and see its whole corporate family in one place: who owns whom, and the recalls, inspections, regulator actions and court cases that name any member. Every record links to its official source and carries a grade for how sure the match is. A record is not proof of wrongdoing, and the site says so on every page.',
  tags: ['Free', 'No sign-up', 'Public records'],
  url: 'https://diligently.pages.dev/',
  urlLabel: 'Open Diligently',
  tagline: 'Company families and their public records, each one linked to its source.',
  thumbs: [f('home-sm.webp'), f('states-sm.webp'), f('compare-sm.webp')],
  hero: {
    kind: 'image',
    src: f('home.webp'),
    alt: 'Diligently’s home page: “1.1 million companies and their subsidiaries, on the record,” beside the Siemens family and three of its members',
  },
  why: {
    title: 'The name on the record is rarely the name you know',
    paras: [
      'When an agency recalls a product, cites a workplace or settles a case, it names the legal entity it dealt with. That is often a subsidiary, a plant or a brand company. Search an agency’s site for the parent and you can miss most of what is there.',
      'The records themselves are public, but they sit in dozens of separate systems, and a record rarely carries anything that identifies the company beyond its name. I built Diligently to put those two things together: one page per corporate family, with every record it can tie to a member, sorted into plain groups and explained in a line.',
      'It is meant for everyday due diligence, before you buy from a company, work for it, invest in it, do business with it or write about it. It gives no score and no opinion. A record shows that an agency inspected, recalled, filed, settled or ordered something, and many cases close without a penalty or are settled without any admission. The linked official record is the authority.',
    ],
  },
  sections: [
    {
      title: 'Search a subsidiary, land on the family',
      paras: [
        'You don’t need to know who the parent is. Type the name you have, and search points to the family it belongs to. Northern Natural Gas Company, a pipeline operator in Omaha, opens the page of Berkshire Hathaway, where it is one of 110 legal entities.',
        'That page shows why grouping matters. Of its 272 confirmed records, 4 name Berkshire Hathaway itself. The other 268 name 12 other members of the family.',
      ],
      media: {
        kind: 'clip',
        src: f('search.mp4'),
        poster: f('search-poster.webp'),
        alt: 'Typing “northern natural gas” into the search box, opening the Berkshire Hathaway family page and scrolling to who owns whom',
      },
    },
    {
      title: 'What to look at, and who owns whom',
      paras: [
        'A company page starts with facts counted from its own records: how many there are, which years they cover, the largest amounts the sources state and the newest record. A short reading guide then points out what is worth noticing, such as many records of one kind, how many are recent, and whether they name the company itself or a relative.',
        'Below it, the family tree lists the members that records name, with the date each ownership link was first recorded where the registries give one. A record filed under a former name counts too, if that name was in use on the date of the record. Honeywell’s page includes cases filed against AlliedSignal.',
      ],
      media: {
        kind: 'image',
        src: f('family.webp'),
        alt: 'The “What to look at” guide and the “Who owns whom” family tree on Honeywell International’s page',
      },
    },
    {
      title: 'Who owned it at the time',
      paras: [
        'Companies change hands, and a parent shouldn’t quietly inherit a past that wasn’t its own. When a record is older than the recorded ownership, the row says so, because the parent may not have owned the company then.',
        'Occidental Chemical is the clearest case. Its ownership by Berkshire Hathaway is recorded since 2026-01-02, so the older environmental cases that name it still appear on the family’s page, each marked “before recorded ownership.” Of the page’s 272 records, 216 carry that kind of mark.',
      ],
      media: {
        kind: 'image',
        src: f('ownership.webp'),
        alt: 'Berkshire Hathaway’s EPA records, where the rows dated before it owned Occidental Chemical are marked',
      },
    },
    {
      title: 'Every match has a grade',
      paras: [
        'Records are matched by the name and the location written in them, and every match is graded. A means the name matches and an address or identifier in the record backs it up. B means the name points to one company family only, or to the only large company that has it, without an address to confirm it. C means the name is shared and could not be confirmed, so it may be a different business.',
        'Only A and B are counted. C is listed apart as a possible match and never added to a total, and anything weaker isn’t shown at all. Each row also says in words why it is attached, so you can judge the match yourself. Treat it as a lead to verify.',
      ],
      media: {
        kind: 'image',
        src: f('grades.webp'),
        alt: 'The Method page’s three made-up examples of grades A, B and C, a chart of matches by grade, and the reasons shown on each row',
      },
    },
    {
      title: 'Compare up to three families',
      paras: [
        'The compare page puts up to three families side by side, with their confirmed records, the penalties on record, the number of legal entities, the possible matches that aren’t counted, and the records by decade and by agency. The address of the page holds your picks, so a comparison can be shared as a link.',
        'It comes with its own warning: a larger company with more sites will usually have more records, so compare with care.',
      ],
      media: {
        kind: 'clip',
        src: f('compare.mp4'),
        poster: f('compare-poster.webp'),
        alt: 'Adding PPG Industries and FMC Corporation to a comparison that starts with Dow',
      },
    },
    {
      title: 'Start from an agency',
      paras: [
        'If you care about one kind of record, start with the agency that keeps it. Each has its own view: what it publishes, in plain words, its records by decade, and the company families it names most, which you can search or sort.',
        'Employer summaries, compiled by FastDOL from several agencies’ files, get their own entry and are counted apart from the official records, because they add up many items and have no dates.',
      ],
      media: {
        kind: 'image',
        src: f('agencies.webp'),
        alt: 'Records by agency, with the Pipeline and Hazardous Materials Safety Administration selected',
      },
    },
    {
      title: 'Or from a state',
      paras: [
        'The state map groups families by where the parent company has its headquarters. Picking a state opens its list of companies. The page is careful about what that means: a record can concern a site in another state.',
      ],
      media: {
        kind: 'image',
        src: f('states.webp'),
        alt: 'Records by state, drawn as a tile map beside a ranked table of states',
      },
    },
  ],
  how: {
    title: 'How Diligently was built',
    intro:
      'Everything is built ahead of time. A scheduled job reads public files from agencies and company registries, matches the records to companies, groups the companies into families and writes out the whole site as static files. The pipeline is Python with nothing but the standard library, and reading a page never touches a database.',
    stats: [
      { value: '45', label: 'official public sources' },
      { value: '2.03M', label: 'legal entities checked' },
      { value: '77,133', label: 'company families with public records' },
      { value: '110,095', label: 'confirmed matches' },
    ],
    flows: [
      {
        title: 'From an agency file to a company page',
        steps: [
          {
            name: 'Collect',
            text: 'One small module per source reads its records: the EPA’s enforcement cases, FDA and vehicle recalls, mine and workplace inspections, SEC, bank and sanctions actions, consumer protection orders, federal court cases and others. Nothing is added to what the source says, and its status wording stays as written.',
          },
          {
            name: 'Build the registry',
            text: 'Companies come from SEC filings and the global legal entity registry (GLEIF), along with lists of benefit plan sponsors, nonprofits, banks, hospitals, nursing homes and motor carriers. When the same company appears in both SEC and GLEIF data the two are merged, and if the evidence points to more than one candidate the merge is refused.',
          },
          {
            name: 'Match',
            text: 'A program compares each party named in a record with the registry and writes down its evidence in one readable line.',
          },
          {
            name: 'Roll up',
            text: 'Entities are grouped under their ultimate owner using the ownership links companies report. Lapsed and stale links are not followed, since a link nobody has confirmed for years can name the wrong parent.',
          },
          {
            name: 'Publish',
            text: 'The 500 families with the most records get a full page each. The other families are stored in shared files that the browser opens when you search for one.',
          },
          {
            name: 'Rebuild',
            text: 'The site is rebuilt from the sources daily, after the unit tests pass. For most sources, if one is down, its last good copy is used, so its records don’t vanish from the site.',
          },
        ],
      },
      {
        title: 'How a match gets its grade',
        steps: [
          {
            name: 'Set aside',
            text: 'Government bodies and people are skipped first. No individuals are shown on the site, and a company with a person-like name may be missed as a result.',
          },
          {
            name: 'Clean the name',
            text: 'Case, punctuation and common abbreviations are evened out, and endings such as Inc, Corp and LLC are dropped, so two spellings of one name meet.',
          },
          {
            name: 'Find every holder',
            text: 'The program looks up every company family that carries the name, whether as a legal, former or trading name.',
          },
          {
            name: 'Look for proof',
            text: 'An address or identifier in the record that agrees with the company’s own can raise the match to A.',
          },
          {
            name: 'Weigh the name',
            text: 'Without that, the name has to be distinctive, or belong to only one large company, to reach B. Names made of common words need more behind them, and the rest stay C or are dropped.',
          },
          {
            name: 'Check the date',
            text: 'The record’s date is compared with the dates of former names and of ownership, which is where the “before recorded ownership” mark comes from.',
          },
        ],
      },
    ],
    example: {
      title: 'What gets counted',
      intro:
        'The Method page publishes its own tally of matches by grade. It shows how much the site chooses to leave out of its totals.',
      sums: [
        {
          terms: [
            { label: 'Grade A', value: '50,690' },
            { label: 'Grade B', value: '59,405' },
          ],
          total: { label: 'Confirmed', value: '110,095' },
        },
        {
          terms: [
            { label: 'Confirmed', value: '110,095' },
            { label: 'Possible (C)', value: '176,748' },
          ],
          total: { label: 'All matches', value: '286,843' },
        },
      ],
      answer:
        'So 38% of all matches are strong enough to count. The rest are shown as possible matches, and weaker candidates are not shown at all.',
    },
    notes: [
      {
        title: 'Open data underneath',
        text: 'Each of the 500 full pages can be downloaded as CSV or JSON, and other software can search families and read their records through a free API, with no key needed to read. You can sign up for change alerts with a free key, but delivery hasn’t started yet.',
      },
      {
        title: 'Honest about its matches',
        text: 'The matches are made by an automated pipeline. The site says that sampled checks found most of them right and a small share pointing at a sister company or a namesake, and it asks readers to verify each one against the official record.',
      },
      {
        title: 'What it leaves out',
        text: 'It doesn’t cover people, most state and local agencies, private lawsuits, credit or financial health, or anything outside a source’s time window. It is information, and not legal, financial or investment advice.',
      },
    ],
  },
};
