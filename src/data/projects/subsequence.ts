import type { Project } from '../projects';

const f = (n: string) => `/projects/subsequence/${n}`;

export const subsequence: Project = {
  slug: 'subsequence',
  name: 'Subsequence',
  home:
    'Subsequence tracks what public companies tell the SEC about government investigations, filing by filing. It compares each report with the one before and shows what was added, reworded or no longer mentioned.',
  summary:
    'Subsequence tracks what public companies tell the SEC about government investigations, filing by filing. It reads annual and quarterly reports from 500 companies, lines up the legal text and follows each disclosed inquiry from its first mention to its last. Every entry links to the filing, and nothing on the site is a finding about any company.',
  tags: ['Free', 'No sign-up', 'SEC filings'],
  url: 'https://subsequence.pages.dev/',
  urlLabel: 'Open Subsequence',
  tagline: 'What public companies tell the SEC about investigations, tracked filing by filing.',
  thumbs: [f('home-sm.webp'), f('inquiry-sm.webp'), f('redline-sm.webp')],
  hero: {
    kind: 'image',
    src: f('home.webp'),
    alt: 'Subsequence’s home page: a search box beside a network of 18 companies and the 7 agencies named most often in their disclosed inquiries',
  },
  why: {
    title: 'The news is in what changed',
    paras: [
      'When a government agency investigates a public company, the company often describes it in its own reports to the SEC. The description can sit in the legal section for years, reworded a little from one filing to the next, and then a report comes out without it. A single filing only shows you one version. To see what was added, what was reworded and what is no longer there, you have to set it beside the one before.',
      'I built Subsequence to keep that version history. It works only from documents companies file with the SEC, infers nothing from news reports, and links every entry to the filing it came from so anyone can check it.',
      'It is also deliberately literal. The site says an inquiry was “last mentioned in” a filing or is “no longer mentioned,” and stops there. Those words describe the text, not the status or outcome of the matter. A disclosed inquiry is not a finding of wrongdoing, and nothing on the site is a finding about any company or person.',
    ],
  },
  sections: [
    {
      title: 'See who is asking',
      paras: [
        'The figure on the home page joins 18 companies to the seven agencies named most often in their disclosed inquiries. Point at an agency to see which of those companies disclose its inquiries, or point at a company to see which agencies it names. A thicker line means more inquiries, and a red one includes an inquiry that went quiet.',
        'Below the figure, the same records are drawn as timelines, as totals by agency and as a count of how many inquiries were being mentioned in each quarter since 2016.',
      ],
      media: {
        kind: 'clip',
        src: f('network.mp4'),
        poster: f('network-poster.webp'),
        alt: 'Pointing at agencies and companies in the network figure to see how they are joined',
      },
    },
    {
      title: 'One inquiry, from first mention to last',
      paras: [
        'Every inquiry has its own page, and it opens with the story in plain sentences: when the company first told investors about it, how long it kept reporting it, and what the filings say now. A timeline marks each filing that first mentioned the inquiry or changed how it was described.',
        'The company’s own words follow, starting with an excerpt of what it first said, and each entry links to that filing on sec.gov. The full list of 963 inquiries, disclosed by 271 companies, can be filtered by status and by company.',
      ],
      media: {
        kind: 'image',
        src: f('inquiry.webp'),
        alt: 'An inquiry page for DuPont de Nemours, with its first and last mention and a timeline of the filings in between',
      },
    },
    {
      title: 'When an inquiry goes quiet',
      paras: [
        'The Went quiet page lists inquiries a company reported for a while and then left out of its filings, with no outcome stated. Each line runs from the first mention to the last, and the dashed part is the time since.',
        'An absence is easy to get wrong, so the bar for this page is high. A matter can be missing from a quarterly report because the company restates it only once a year, or it can still be there in different words. Matters that haven’t had the last of four checks are kept off the page, and it says plainly that “no longer mentioned” says nothing about the state of the inquiry itself.',
      ],
      media: {
        kind: 'image',
        src: f('went-quiet.webp'),
        alt: 'The Went quiet page: 192 inquiries at 110 companies, drawn as lines from first mention to last',
      },
    },
    {
      title: 'Every change in the legal text',
      paras: [
        'Inquiries are one part of what the comparison turns up. Text changes covers what moved in the legal proceedings, the contingencies note and the risk factors, sorted into paragraphs added, reworded and removed. Updates that only roll a date forward or renumber a note are counted but left out of the lists.',
        'The page charts the changes by quarter, shows which companies have changed the most recently, and lists the latest comparisons with one row for each section of a filing.',
      ],
      media: {
        kind: 'image',
        src: f('changes.webp'),
        alt: 'The Text changes page, with counts of paragraphs added, reworded and removed and a chart of changes per quarter',
      },
    },
    {
      title: 'Down to the word',
      paras: [
        'A reworded paragraph is shown as a redline: removed words struck through, added words in red. The change can be a single number. In the paragraph shown here, Boston Scientific’s accrual for legal matters goes from $282 million to $370 million from one quarterly report to the next, in a paragraph that keeps most of its wording.',
        'Each company’s page has a section like this one for its latest filing, with a chart of how many changes were found in every filing since 2016. The full text of all of them can be loaded on the same page and filtered by section.',
      ],
      media: {
        kind: 'image',
        src: f('redline.webp'),
        alt: 'A redline of a Boston Scientific contingencies paragraph, with changed amounts and dates marked word by word',
      },
    },
    {
      title: 'Look up a company',
      paras: [
        'Search by name, ticker or CIK, the SEC’s number for each filer. A company’s page starts with a plain summary of its disclosed inquiries, then sorts them into groups: no longer mentioned, not in the latest filing, outcome reported and still being reported. Select any line to read where it stands and what the company said.',
        'The same page holds its text changes, its events, its insiders’ trading plans and a list of every filing that was read.',
      ],
      media: {
        kind: 'clip',
        src: f('company.mp4'),
        poster: f('company-poster.webp'),
        alt: 'Searching for General Motors, opening its page and selecting inquiries to read where each one stands',
      },
    },
    {
      title: 'Events and insider plans',
      paras: [
        'Two more records come from the same companies. Events collects 11 kinds of filing that report a change in leadership, auditors or financial reporting, from an officer leaving to a notice that a report will be late. A flag says that a filing of that kind exists and what it states. It is not an accusation.',
        'Insider plans follows Rule 10b5-1 plans, which let officers and directors buy or sell company shares on a preset schedule. It has 9,984 plans adopted, 346 terminated and 20,063 trades reported under one.',
      ],
      media: {
        kind: 'image',
        src: f('events.webp'),
        alt: 'The Events page: 13,374 flags since 2016 by kind, with the rarer kinds in red',
      },
    },
  ],
  how: {
    title: 'How Subsequence works',
    intro:
      'Subsequence is a Python pipeline that ends in a static website. The pipeline reads filings from EDGAR, the SEC’s public filing system, compares them by fixed rules and writes every page and data file ahead of time. A review program checks the results in batches between builds.',
    stats: [
      { value: '500', label: 'companies' },
      { value: '20,136', label: 'annual and quarterly reports read' },
      { value: '676,088', label: 'text changes found' },
      { value: '192', label: 'inquiries that went quiet, checked' },
    ],
    flows: [
      {
        title: 'From filings to an inquiry',
        steps: [
          {
            name: 'Read',
            text: 'The companies are the largest by public float, the value of their shares held by outside investors, as reported to the SEC. Their annual and quarterly reports are fetched from EDGAR at no more than half the request rate the SEC allows, and every response is kept so nothing is fetched twice.',
          },
          {
            name: 'Cut',
            text: 'Three sections are cut out of each report: legal proceedings, the contingencies note and risk factors. The program looks for the SEC’s own data tags and item headings first, then falls back to note headings and links in the table of contents.',
          },
          {
            name: 'Align',
            text: 'Each section is matched with the same section of the filing before, paragraph by paragraph. Identical paragraphs are set aside even if they moved, and the rest are paired by how similar their words are, best match first. Risk factors are compared only from one annual report to the next.',
          },
          {
            name: 'Sort',
            text: 'Rules tag each change: a government inquiry, litigation, a settlement, an amount that changed, an outcome stated. Updates that only roll dates or renumber are tagged as boilerplate.',
          },
          {
            name: 'Thread',
            text: 'A paragraph about a specific subpoena, investigation or civil demand starts a thread. Later paragraphs join it if their names, places, amounts, docket numbers and opening date fit. They are held to the thread’s first mention as well as the one before, to keep a thread from drifting into a neighboring matter.',
          },
        ],
      },
      {
        title: 'Four checks before “went quiet”',
        steps: [
          {
            name: 'Left out of a later filing',
            text: 'A filing of a form that used to carry the matter no longer has it.',
          },
          {
            name: 'Left out of an annual report too',
            text: 'An annual report filed after the last mention has to leave it out as well, because many companies restate matters only once a year.',
          },
          {
            name: 'Not there in other words',
            text: 'It has not been reworded or folded into another paragraph, and no outcome has been stated.',
          },
          {
            name: 'Full read',
            text: 'A program reads that annual report’s complete legal proceedings and contingencies sections and records that the matter is absent. A matter that fails any step is not listed.',
          },
        ],
      },
      {
        title: 'How the review works',
        steps: [
          {
            name: 'Packet',
            text: 'The pipeline writes a review file for each thread: its wording, its first and last mention, and the paragraphs it has to be checked against.',
          },
          {
            name: 'Review',
            text: 'A program reads the files in batches. It gives threads short, neutral titles, joins threads that describe the same matter, leaves out routine text that isn’t a specific inquiry, and notes why a matter is absent.',
          },
          {
            name: 'Label',
            text: 'Each decision is saved as one line in a label file, kept in the project’s repository. A label can’t set a status or a date of mention. Those always come from the filings, and a label that tries to set a status stops the build.',
          },
          {
            name: 'Rebuild',
            text: 'Labels are merged over the rules’ output from scratch on every build, so removing a line undoes it. Nothing is corrected by editing a page, and a fix also reaches the data downloads.',
          },
        ],
      },
    ],
    example: {
      title: 'Where 963 inquiries stand',
      intro:
        'Every inquiry has exactly one status. Only the first group has passed all four checks. The second is missing from the newest report but isn’t counted as gone quiet.',
      sums: [
        {
          terms: [
            { label: 'No longer mentioned', value: '192' },
            { label: 'Not in the latest filing', value: '230' },
            { label: 'Outcome reported', value: '377' },
            { label: 'Still being reported', value: '164' },
          ],
          total: { label: 'Inquiries tracked', value: '963' },
        },
      ],
      answer: 'Each of these is a statement about the text of the filings, not about the matter itself.',
    },
    notes: [
      {
        title: 'Honest about its limits',
        text: 'Linking paragraphs into one inquiry is a best effort. A heavily reworded matter can start a new thread, two threads can describe one matter, and a matter can disappear because the business behind it left the company. Legal notes filed as a separate exhibit aren’t read yet. The filing on sec.gov is the record, and where the two differ, the filing governs.',
      },
      {
        title: 'Nothing to wait for',
        text: 'The site has no database and no server code. Every page and data file is built ahead of time and works without JavaScript, and search runs in your browser. There are no accounts, no cookies, no ads and no analytics.',
      },
      {
        title: 'The data is open',
        text: 'Everything on the site is built from files anyone can download without an account: inquiries, flags, trading plans and company files. Every record carries the filing’s accession number and its sec.gov address.',
      },
    ],
  },
};
