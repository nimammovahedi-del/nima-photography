import type { Project } from '../projects';

const f = (n: string) => `/projects/seriescheck/${n}`;

export const seriescheck: Project = {
  slug: 'seriescheck',
  name: 'Seriescheck',
  home:
    'A free search of the people named in private fundraising notices, with their past raises and any enforcement record linked to them. Every link says why it was made, and none is a finding of wrongdoing.',
  summary:
    'When a private company or fund raises money, it usually files a short notice with the SEC, called Form D, that names the people behind it. Seriescheck groups those notices by person and links them to public SEC and state enforcement records, with the reason for each link and its source. A link means public records appear to name the same person, and nothing more.',
  tags: ['Free', 'No sign-up', 'Public records'],
  url: 'https://seriescheck.pages.dev/',
  urlLabel: 'Open Seriescheck',
  tagline: 'See who has raised money before, and what the public record says.',
  thumbs: [f('home-sm.webp'), f('linked-sm.webp'), f('method-sm.webp')],
  hero: {
    kind: 'image',
    src: f('home.webp'),
    alt: 'Seriescheck’s home page: “Check the raise before you wire.” above a search box for people or companies and funds',
  },
  why: {
    title: 'The paperwork doesn’t check itself',
    paras: [
      'Someone about to put money into a private round might reasonably ask whether the people running it have raised before, and what happened. The records exist, but nothing joins them. Form D is a notice the company files about itself, usually within 15 days of its first sale, and the SEC doesn’t approve the offering. It lists executives and promoters by name and address only, with no number that ties them to the SEC’s own enforcement records.',
      'Those records sit elsewhere, on separate lists of court cases and in-house proceedings, as web pages and PDFs. One rule, 506(d), disqualifies some offerings tied to people with certain past violations, but the company is the one expected to check its own people. I built Seriescheck so that anyone can do that first check in a few seconds, from the original records.',
      'It is easy to read too much into a page like this, so the limits are part of the design. A link means public records appear to name the same person. It does not mean that person did anything wrong in any raise shown: many SEC actions are settled without admitting or denying anything, and some are won by the defendant. Most companies that raise money and fail do so for ordinary reasons.',
    ],
  },
  sections: [
    {
      title: 'Search a name',
      paras: [
        'Type a first and last name and the results show where that person gave an address, how many filings and issuers name them, and over which years. The person page then lays every filing on a timeline and lists it with the role, the amount offered, the amount sold, the legal exemption claimed and a link to the original on the SEC’s EDGAR system.',
        'People who share a name, or whose details don’t line up, stay separate, which is why one name can return several entries. And when no enforcement action is linked, the page says plainly that this is not a clean bill of health: most state regulators, FINRA and the criminal courts are not checked yet.',
      ],
      media: {
        kind: 'clip',
        src: f('search.mp4'),
        poster: f('search-poster.webp'),
        alt: 'Searching for Marc Andreessen, opening his page and scrolling to his timeline and the note that no reviewed action is linked',
      },
    },
    {
      title: 'Or start from the company or fund',
      paras: [
        'The second tab searches by the name of the company or fund instead, across private raises, crowdfunding and Regulation A offerings. Each result counts its offering filings and the people named on them, and says if any of those people has a reviewed enforcement action. A company’s page on the site lists the people on its filings who have pages of their own. Where Seriescheck has no page for a company, the result opens its filings on sec.gov.',
      ],
      media: {
        kind: 'image',
        src: f('company.webp'),
        alt: 'A company search for Millennium USA with two funds, one with a page on the site and one that opens on sec.gov',
      },
    },
    {
      title: 'The people around a raise',
      paras: [
        'A person page draws the issuers someone has been named on around them, then lists who else appears on the same filings and how many they share. Being named on the same filing means they held a role in the same offering, nothing more, and the page says so whenever one of those people has a reviewed action of their own.',
        'Below that is who was paid to sell the offerings: the commissions and finder fees reported, and each broker or finder named, with a link to FINRA’s BrokerCheck where the filing gives a registration number.',
      ],
      media: {
        kind: 'image',
        src: f('issuers.webp'),
        alt: 'Raymond T. Dalio’s issuers drawn around his name, 18 of 36 shown, with people named on the same filings below',
      },
    },
    {
      title: 'Why this is linked',
      paras: [
        'Each linked action shows its date, its number, everyone it names and a link to the official record. Under it is one sentence that says why the link was made, written so that a reader can check it against that record. Many actions also carry labels for what kind of step it was and how it ended.',
        'The ending matters as much as the beginning. The SEC sued Nelson Obus over insider trading in 2006, and in 2014 a jury found him not liable. His page shows both records, and the second is labeled “Dismissed or won by defendant.”',
      ],
      media: {
        kind: 'image',
        src: f('linked.webp'),
        alt: 'Two linked actions on Nelson J. Obus’s page: a lawsuit filed in 2006 and the 2014 jury finding of not liable',
      },
    },
    {
      title: 'What a link means, and what it doesn’t',
      paras: [
        'The Method page sets out the rule in three steps: a shared name is never published, a name with more evidence goes to review, and only what passes both reviews appears on the site. It also shows how much falls away. Most name matches are simply different people.',
        'It then says what a link can’t tell you. Whether Rule 506(d) applied to a raise depends on the type of action, its date and the person’s role, and Seriescheck doesn’t decide that.',
      ],
      media: {
        kind: 'image',
        src: f('method.webp'),
        alt: 'The Method page: the three steps to a published link, the count left at each stage, and what a link means',
        ratio: '5 / 4',
      },
    },
    {
      title: 'After an action',
      paras: [
        'One page gathers the people who were named on filings dated after a reviewed action: 184 of the 919 with one, at a median of 2.7 years to the next filing. It can be searched by person, issuer or city, filtered by court cases, SEC orders, or Texas and California orders, and sorted. The list downloads as a spreadsheet, and there is an RSS feed.',
        'A raise after an action is not by itself improper, and the page opens by saying so. The figures need the same care. A later filing can be a new notice or an amendment to a raise already under way, and each amount is the total that filing reported, so adding them up counts some of the same money more than once.',
      ],
      media: {
        kind: 'image',
        src: f('feed.webp'),
        alt: 'The top of the After an action page: “Raised again.”, its caution about what a later raise means, and four counts',
      },
    },
  ],
  how: {
    title: 'How Seriescheck works',
    intro:
      'A pipeline rebuilds the whole site every week from official files: it loads the notices, works out which filings name the same person, compares those people with enforcement records, and writes every page ahead of time. The hardest question, whether two records describe the same person, goes to two programs in turn, and only what both accept is published.',
    stats: [
      { value: '778,966', label: 'Form D filings loaded' },
      { value: '695,118', label: 'people, grouped across filings' },
      { value: '31,397', label: 'SEC, Texas and California actions compared' },
      { value: '1,196', label: 'links that passed both reviews' },
    ],
    flows: [
      {
        title: 'From filings to people',
        steps: [
          {
            name: 'Load the notices',
            text: 'The SEC publishes its Form D data every quarter. The pipeline loads every quarter since 2008, along with the crowdfunding (Form C) and Regulation A files: the issuer, the amounts, the exemption claimed and the people named.',
          },
          {
            name: 'Group by person',
            text: 'Two entries become one person only if the first and last names match, the middle initials don’t conflict, and one more thing agrees: the same issuer, the same street and ZIP code, or the same city and middle initial.',
          },
          {
            name: 'Split when in doubt',
            text: 'Anything less stays apart. Splitting one person in two is safer than merging two people into one, because a wrong merge would attach one person’s history to someone else.',
          },
        ],
      },
      {
        title: 'From a name to a link',
        steps: [
          {
            name: 'Gather the actions',
            text: 'There are 12,020 SEC litigation releases, 18,766 administrative proceedings, 395 orders from the Texas State Securities Board, and 216 securities matters from California’s monthly summaries, which run from 2023 onward.',
          },
          {
            name: 'Match names',
            text: 'Comparing the people with the parties to those actions gives 26,115 name matches. A name alone is never published. Where a release gives little more than a name, the pipeline can read the full complaint or order for a company or a place.',
          },
          {
            name: 'Flag with evidence',
            text: '3,962 matches have something more, such as a company the person raised for or a place where they gave an address. Only those go on to review.',
          },
          {
            name: 'First review',
            text: 'A program reads passages from the record beside the person’s filings. To pass, the name must be consistent and the record must name one of their companies or place them in the same city. It has to copy out the exact words that show it. A matching state or job title isn’t enough. 1,504 passed.',
          },
          {
            name: 'Second review',
            text: 'A different program checks each one that passed, under stricter rules, looking for relatives, namesakes, companies that merely sound alike, and reasons that overstate the record. 1,196 passed.',
          },
          {
            name: 'Publish with the reason',
            text: 'Only those links appear, each with its reason and its source. Anything rejected or unsure stays off the site, and unsure ones can be reviewed again when the full case documents are in hand.',
          },
        ],
      },
      {
        title: 'The website',
        steps: [
          {
            name: 'Rebuild every week',
            text: 'A scheduled job fetches the new files, runs the tests and rebuilds everything. A decision made about a person carries over even when older filings change how that person is recorded.',
          },
          {
            name: 'Write the pages',
            text: 'Every page is a plain file written in advance. 14,000 people and 4,623 companies have their own page, with anyone linked to an action first. Everyone else can be found through search.',
          },
          {
            name: 'Search in the browser',
            text: 'The index is cut into hundreds of small files by name, and your browser fetches only the few that could hold what you typed. There is no server code and no database behind it.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'The reviewers are programs',
        text: 'No lawyer or investigator confirms a link. Two programs read the same record separately, and both can be wrong, which is why every link shows its reason and source so you can judge it yourself. Read the record before relying on it.',
      },
      {
        title: 'What it can’t see',
        text: 'State regulators other than Texas and California, FINRA, bankruptcy courts and criminal cases are not included, and large broker-dealers named in many SEC actions are not matched. Some real links are missing too, since a match that can’t be shown from the record is left out. Names appear as the filer typed them.',
      },
      {
        title: 'Labels that stop short',
        text: 'A “506(d)-type” label means the action includes an event of a kind listed in the rule, for at least one party it names, and not necessarily the person whose page it is on. Seriescheck is independent and not affiliated with the SEC.',
      },
    ],
  },
};
