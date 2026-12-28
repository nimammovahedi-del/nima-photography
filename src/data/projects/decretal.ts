import type { Project } from '../projects';

const f = (n: string) => `/projects/decretal/${n}`;

export const decretal: Project = {
  slug: 'decretal',
  name: 'Decretal',
  home:
    'A watchdog for FTC enforcement orders that tracks every duty a company must meet, clause by clause. Look up a company, see each duty its order sets, and check when it falls due.',
  summary:
    'A watchdog for Federal Trade Commission orders that tracks every duty a company must meet, clause by clause. Look up a company, see each duty its order sets and when it falls due, and read the order’s own words beside a plain summary. A duty with no public record of completion is never shown as broken, because most compliance is reported privately and never published.',
  tags: ['Free', 'No sign-up', 'FTC orders'],
  url: 'https://decretal.pages.dev/',
  urlLabel: 'Open Decretal',
  tagline: 'What the order required, clause by clause.',
  thumbs: [f('home-sm.webp'), f('clock-sm.webp'), f('duty-sm.webp')],
  hero: {
    kind: 'image',
    src: f('home.webp'),
    alt: 'Decretal’s home page: “The order was only the start.” beside a search box, above counts of orders and duties',
  },
  why: {
    title: 'The order was only the start',
    paras: [
      'A press release about a Federal Trade Commission case lasts a day. The order behind it can last for decades. It bans certain conduct, requires new programs, sets payments, reports and notices with their own deadlines, and can run for twenty years.',
      'Those duties are public, but they sit inside PDFs on ftc.gov, written as legal clauses and counted from dates like “entry” or “issuance.” To learn what a company still has to do, you have to find the right document, read all of it and do the date math yourself.',
      'I built Decretal to turn each order into a list anyone can check: one row per duty, with a plain summary, the exact words, the date it falls due where one can be worked out, and a link to the official document. It is careful about the other half of the question. It shows what an order requires, and it does not say whether anyone complied.',
    ],
  },
  sections: [
    {
      title: 'From one PDF to a ledger',
      paras: [
        'The first figure on the home page shows the whole idea. One order goes in and splits into bans, acts and notices, and payments, then comes back together as rows in a ledger, each with a status. Press any box to read what that part is and why it matters.',
        'The ledger covers 613 orders dated from 1999 to 2026, which together list 13,062 duties. Most of the orders, 475, come from federal court, and the other 138 are FTC administrative orders.',
      ],
      media: {
        kind: 'image',
        src: f('ledger.webp'),
        alt: 'The home page figure with the “Acts and notices” box open, saying what it is and why it matters',
      },
    },
    {
      title: 'Look up a company or a case',
      paras: [
        'The search box matches a company, a person or a docket number as you type. It looks at the names written inside each order as well as the case title, so an order can turn up under a defendant who isn’t in its name.',
        'An order’s page starts with the essentials: how many duties it holds, its date, its docket and the official PDF, along with everyone it binds, as the order names them. Then come its clock, and every duty in order, which you can narrow to one kind.',
      ],
      media: {
        kind: 'clip',
        src: f('search.mp4'),
        poster: f('search-poster.webp'),
        alt: 'Searching for “zoom,” opening its order, and scrolling to the clock chart and the list of duties',
      },
    },
    {
      title: 'Every duty reads the same way',
      paras: [
        'Every entry is laid out like this one, so once you’ve read one duty you can read them all. It also says who is bound and, where the order gives one, how long the duty lasts.',
        'The summary is there to help you find your place. The quoted order text is the authority, and the link beside it goes to the document it came from.',
      ],
      media: {
        kind: 'image',
        src: f('duty.webp'),
        alt: 'One duty from the Amazon (Alexa) order with its six parts labeled, from the clause number to the link to the PDF',
      },
    },
    {
      title: 'A clock that runs for decades',
      paras: [
        'An order’s chart draws each dated duty on its own line. A diamond is something due once, a row of squares is something that repeats, a bar runs from start to end, and an arrow marks a duty with no end date. The red line is today.',
        'Only duties whose dates can be worked out are drawn, and the chart says how many that is out of the total. The longest clock in the ledger runs 20 years.',
      ],
      media: {
        kind: 'image',
        src: f('clock.webp'),
        alt: 'The clock chart for the Amazon (Alexa) order, from one-time payments in 2023 to a duty with no end date',
      },
    },
    {
      title: 'Four ways through the ledger',
      paras: [
        'You can browse all orders newest first, by year, by company or by type of duty. The main list can also be filtered to federal court or FTC administrative orders, and to orders that were entered or issued, only proposed, or not determined.',
        'Grouping by type shows how duties differ: the bar compares the ten kinds by size, and the strip below it shows where that kind’s duties stand. The company view lists 1,689 names exactly as the orders write them. Different spellings of one company are not merged, so it is worth trying more than one.',
      ],
      media: {
        kind: 'image',
        src: f('kinds.webp'),
        alt: 'The By type of duty view, with counts and status strips for prohibitions, notices, required actions and cooperation',
      },
    },
    {
      title: 'What falls due next',
      paras: [
        'The Deadlines page gathers one-time duties due within 180 days either side of the day the site was built. A chart counts them month by month, and you can switch between upcoming and passed, filter by company, or pick one kind, such as payments. Each row opens the clause behind it.',
        'It lists only dates that can be counted from a known start date. Proposed orders, and duties counted from a date that isn’t public, are left out.',
      ],
      media: {
        kind: 'clip',
        src: f('deadlines.mp4'),
        poster: f('deadlines-poster.webp'),
        alt: 'Filtering the upcoming deadlines to payments, then opening the clause behind one of them',
      },
    },
    {
      title: 'What the record shows, and what it can’t',
      paras: [
        'The status to read most carefully is “No public record of completion found.” It does not mean a duty was not met. Most compliance is reported privately to the agency and never published, and Decretal does not yet match records of completion to duties, so no duty is shown with a public record found.',
        'The other wordings are just as careful. “In force” says nothing about whether a duty is being followed. “Proposed order, not in force” marks text that is only a proposed or unsigned copy, which gets no status at all. The wording is the same for every order, whichever administration issued it.',
      ],
      media: {
        kind: 'image',
        src: f('record.webp'),
        alt: 'The “What is on the record” chart of how many duties hold each status, with the note that no public record does not mean a duty was not met',
      },
    },
  ],
  how: {
    title: 'How Decretal works',
    intro:
      'Decretal is a static website built from public documents. Everything, from collecting an order to counting its dates, happens before the site is published. Opening a page works nothing out; it only shows stored results.',
    stats: [
      { value: '1,192', label: 'documents collected from ftc.gov' },
      { value: '613', label: 'orders in the ledger' },
      { value: '13,062', label: 'duties, each with a checked quote' },
      { value: '0', label: 'databases or third-party requests' },
    ],
    flows: [
      {
        title: 'From a PDF to a row',
        steps: [
          {
            name: 'Collect',
            text: 'Scripts read the FTC’s public case pages, one request at a time with a pause between them. Each downloaded document is stored with its SHA-256 hash and the time it was fetched.',
          },
          {
            name: 'Pick the order',
            text: 'A case page can hold several versions of an order. Code scores each one on signals such as a stamped issuance date or a judge’s dated signature, picks the operative order, and labels it entered, proposed or not determined.',
          },
          {
            name: 'Plain text',
            text: 'The PDF becomes plain text. Of the documents collected, 1,160 have text, and 32 scans with no text layer are left out for now.',
          },
          {
            name: 'Read by a program',
            text: 'In an offline batch, a program reads the order under a written guide that is the same for every order. For each separate duty it records a summary, a category, who is bound, when it is due, how long it lasts and the order’s own words.',
          },
          {
            name: 'Quote check',
            text: 'Code then looks for every quote in the stored text, word for word. It ignores line breaks, spacing and quotation-mark style. A duty whose quote can’t be found is not published.',
          },
          {
            name: 'Clocks',
            text: 'Phrases like “within 60 days after issuance” become calendar dates, counted from the start date printed in the order.',
          },
        ],
      },
      {
        title: 'How a duty gets its status',
        steps: [
          {
            name: 'Proposed?',
            text: 'If the published text is only a proposed or unsigned copy, the duty gets no status.',
          },
          {
            name: 'Set aside?',
            text: 'If a later order set the whole order aside or changed this duty, the status says so and links that document.',
          },
          {
            name: 'Run out?',
            text: 'If the period the duty lasts for has ended by the order’s own dates, its term has ended.',
          },
          {
            name: 'On record?',
            text: 'If a public record about the duty had been found, it would be linked here. None has been matched yet.',
          },
          {
            name: 'Deadline?',
            text: 'A duty with a deadline is not yet due, past its date with no public record found, or counted from a date that isn’t public.',
          },
          {
            name: 'Continuing?',
            text: 'A ban, the order’s term, or a duty with a set length is in force. A one-time duty with no deadline falls back to no public record found.',
          },
        ],
      },
      {
        title: 'The website',
        steps: [
          {
            name: 'Static build',
            text: 'Python and Jinja templates turn the stored records into plain HTML, and draw the charts at the same time. Every page can be read with JavaScript off.',
          },
          {
            name: 'Daily rebuild',
            text: 'The site is rebuilt every day, because statuses and the deadlines list depend on today’s date. The tests have to pass before it is published.',
          },
          {
            name: 'Your browser',
            text: 'The pages are served as static files by Cloudflare. Search downloads its index the first time you use it, and the matching happens in your browser.',
          },
        ],
      },
    ],
    example: {
      title: 'A worked example: three dates from one order',
      intro:
        'The Amazon (Alexa) order prints its entry date, July 19, 2023. Some of its duties count from that date, and some count from an effective date that isn’t public.',
      sums: [
        {
          terms: [
            { label: 'Order entered', value: 'July 19, 2023' },
            { label: 'Clause VIII.B, civil penalty', value: '7 days' },
          ],
          total: { label: 'Due', value: 'July 26, 2023' },
        },
        {
          terms: [
            { label: 'Order entered', value: 'July 19, 2023' },
            { label: 'Clause I.A, find inactive child profiles', value: '6 months' },
          ],
          total: { label: 'Due', value: 'January 19, 2024' },
        },
        {
          terms: [
            { label: 'Effective date', value: 'Not public' },
            { label: 'Clause IX.A, acknowledge the order', value: '10 days' },
          ],
          total: { label: 'Due', value: 'Date not public' },
        },
      ],
      answer:
        'Dates are never guessed. Across the ledger, 2,902 duties count from a date or event that isn’t public, so they show no due date and are never marked as passed.',
    },
    notes: [
      {
        title: 'A reading test',
        text: 'The readings can miss things. In a test on 50 orders, using an earlier version of the guide, they captured 93% of the duties in an answer key made separately, with no invented duties and no omission rated major.',
      },
      {
        title: 'When an order prints no date',
        text: 'Some administrative orders print no issuance date. If the FTC’s case page lists the order as issued, Decretal uses that date and says so on the page, because it can differ from the real one by a few days.',
      },
      {
        title: 'Open data, honest limits',
        text: 'The whole ledger can be downloaded, with record counts and hashes. Decretal is information, not legal advice, and it may be incomplete or out of date, so check the official order before relying on a row.',
      },
    ],
  },
};
