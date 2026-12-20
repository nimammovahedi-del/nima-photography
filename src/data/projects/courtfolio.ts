import type { Project } from '../projects';

const f = (n: string) => `/projects/courtfolio/${n}`;

export const courtfolio: Project = {
  slug: 'courtfolio',
  name: 'Courtfolio',
  home:
    'Federal judges’ own financial disclosure reports, checked against the cases they presided over. Every listing is a lead from public records, not a finding, and links to its sources.',
  summary:
    'A free site that checks federal judges’ own financial disclosure reports against the cases they presided over. It lists 5,057 cases, before 760 judges, where a judge’s report shows stock in a company that was a party, or in that company’s parent. Each listing is a lead from public records, not a finding that a judge acted improperly, and links to the report and the docket.',
  tags: ['Free', 'Public records', 'Courts'],
  url: 'https://courtfolio.pages.dev/',
  urlLabel: 'Open Courtfolio',
  tagline: 'Did a judge own stock in a company before them? A way to check, from the judges’ own reports.',
  thumbs: [f('home-sm.webp'), f('chart-sm.webp'), f('match-sm.webp')],
  hero: { kind: 'image', src: f('home.webp'), alt: 'Courtfolio’s home page, asking “Did a judge own stock in a company before them?” beside a search box, above the main totals' },
  why: {
    title: 'Two public records, side by side',
    paras: [
      'Federal law says a judge must step aside from a case when the judge, a spouse or a minor child living at home has a financial interest in a party, “however small.” Owning stock counts. Owning shares of a mutual fund that holds the stock does not, and neither do government bonds or ordinary bank deposits.',
      'Both halves of the question are on paper. Judges report their stocks in yearly financial disclosure reports, and court dockets name the judge and the parties. But they are separate records, written in different ways: a report might say only “AAPL,” and a docket might name a subsidiary instead of its parent. I built Courtfolio to put the two side by side, so anyone can look up a judge, a company or a case and read the originals for themselves.',
      'That only works if it is careful about what it claims, because these are real people. A match is a place to start looking. The judge may have stepped aside, sold the shares or held them in an exempt fund, and records can contain errors. The site says so at the foot of every page, and this page should be read the same way.',
    ],
  },
  sections: [
    {
      title: 'A lead, not proof',
      paras: [
        'The home page walks through one real match, step by step. Three things have to line up: a judge’s report lists a company’s stock, a case before that judge names the company, and the two overlap in time. In the example, Judge Gilstrap’s 2016 report lists Apple stock and a patent suit against Apple was open before him that year, and each step links to the report page or the docket.',
        'What a listing leaves open matters just as much. Reports include spouses’ and advisers’ accounts, so a judge may not have known about a holding. In the lower courts, the data does not show whether a judge stepped aside.',
      ],
      media: { kind: 'image', src: f('match.webp'), alt: 'How a match is made: a 2016 report listing Apple stock, Uniloc v. Apple before the same judge, and the year they overlap, with the note “A lead, not proof”' },
    },
    {
      title: 'Check one case',
      paras: [
        'A search box at the top of every page takes a judge, a company, a fund or a case number. On Check a case you can also pick the court and type the docket number from a filing. The answer names the case, the judge, the company and the years the stock was reported, with links to all three. Search forgives the way docket numbers get written, so 2:16-cv-638 finds 2:16-cv-00638.',
        'The coverage note stays under the answer. A docket check that finds nothing says that this does not mean there was no conflict, because the site can only speak for the reports and cases it has.',
      ],
      media: { kind: 'clip', src: f('check.mp4'), poster: f('check-poster.webp'), alt: 'Choosing the Eastern District of Texas, typing a docket number and getting Uniloc v. Apple, with the years the judge reported Apple stock' },
    },
    {
      title: 'The stock and the cases, year by year',
      paras: [
        'Every listed judge has a page that opens with the totals and the same caution, then lays holdings and cases on one timeline. Shaded years are the ones the judge’s report lists a stock, and dark bars count the cases with that company by the year they were filed. A bar can sit outside the shading, because a case filed earlier may still be open when the stock appears on a report.',
        'The totals include a rate: cases with a matched holding for every 1,000 cases the judge heard, so a judge in a busy court isn’t judged by raw counts alone. Tabs below the chart hold the cases, with search and company filters, every holding that matched a party, the funds the judge reported and every report that was read. When several cases share a company and a type of suit, they fold into one line, so a flood of similar suits reads as one pattern.',
      ],
      media: { kind: 'clip', src: f('judge.mp4'), poster: f('judge-poster.webp'), alt: 'Opening the full chart on Judge James Rodney Gilstrap’s page to show all 12 companies, with the years reported and the cases filed' },
    },
    {
      title: 'Every listing shows its sources',
      paras: [
        'Each case carries the evidence behind it: the holding in the report’s own words, the value range, any dated purchase or sale, and the days it overlapped with the case. Links open the report, with the page number to turn to, and the docket on CourtListener. Where a judge also filed trade reports, which give exact dates, those are linked too, and they confirm the dates of 109 cases.',
        'There are two kinds of listing. Most mean only that the case was assigned or referred to the judge while the report listed the stock, and the judge may not have made any ruling. A smaller group, 57 cases, is tagged “Ruled while holding”: a written decision names the judge and is dated in a year the report lists the stock. New cases appear on a Newly added page, and every judge, company and court can be followed by feed.',
      ],
      media: { kind: 'image', src: f('cases.webp'), alt: 'The Newly added page: recent cases, each with the reported holding, the dates it overlapped, and links to the report page, the trade report and the docket' },
    },
    {
      title: 'When a justice stepped aside',
      paras: [
        'The Supreme Court is the one place where stepping aside can be read in bulk, because its docket notes when a justice “took no part.” Courtfolio reads those notes and moves those cases to a list of their own, outside the counts, to show the rule working. Justice Alito’s page lists 16 cases, and 62 more where the docket says he took no part.',
        'The cases that remain are ones where the Court’s docket has no such note, and most are petitions the Court declined to hear. Applications to a single justice are left out.',
      ],
      media: { kind: 'image', src: f('stepped-aside.webp'), alt: 'The separate list of cases where the Supreme Court’s docket says Justice Alito took no part' },
    },
    {
      title: 'Patterns across the cases',
      paras: [
        'Every listed company and court has its own page, and Trends puts the whole record together: when the cases were filed, what kind they were, how large the holdings were, and which courts and companies come up most. Where a report gives a value, the most common range is the smallest one, $15,000 or less, in 1,707 cases.',
        'The site marks where its coverage changes. From 2021 on, it has read reports for about 200 appeals judges and about 1,500 district and magistrate judges, so those years are drawn in a lighter color and described as not yet comparable. Every published case can be downloaded with its sources, as CSV or JSON.',
      ],
      media: { kind: 'image', src: f('trends.webp'), alt: 'Cases by year filed, peaking in 2012, with the years from 2021 on drawn lighter and a note that they are not yet comparable' },
    },
    {
      title: 'Funds are holdings, not conflicts',
      paras: [
        'Judges’ reports also list mutual funds, ETFs and index funds. Owning one doesn’t make a judge an owner of the companies inside it, so the law doesn’t ask the judge to step aside, and Courtfolio never counts them as matches.',
        'They are still worth seeing, so they have their own search: 13,998 funds from the same reports, and which judges reported each one. The Vanguard 500 Index Fund is the most widely held, by 544 judges. Each judge’s page lists the funds they share with at least one other judge, under the same note.',
      ],
      media: { kind: 'image', src: f('funds.webp'), alt: 'The Funds page: a search for 13,998 funds, the note “Holdings, not conflicts” and the most widely held funds' },
    },
    {
      title: 'No match is not a clean record',
      paras: [
        'Judges without a listing get pages too, 3,088 of them. Each one says what was checked: which years of reports were read, the most single companies held in one year, and how many cases and decisions were compared. It also says what could not be checked, since CourtListener holds only some federal cases.',
        'Another 194 judges have pages saying their reports have not been read yet, so an unread report is never mistaken for a clear one.',
      ],
      media: { kind: 'image', src: f('no-match.webp'), alt: 'Judge Ronnie Abrams’s page, with no record found: 15 reports read and 4,114 cases and decisions checked, with the note that no match doesn’t mean the judge never held a party’s stock' },
    },
  ],
  how: {
    title: 'How Courtfolio was built',
    intro:
      'Everything is worked out ahead of time from free public data. A Python pipeline finds possible matches, programs review each one twice, and only those that pass both reviews are written into a static website with no database behind it.',
    stats: [
      { value: '2', label: 'independent reviews every match must pass' },
      { value: '23', label: 'years of reports, 2003 to 2025' },
      { value: '3,088', label: 'judges whose reports were read with no match found' },
      { value: '13,998', label: 'funds kept out of the matches but searchable' },
    ],
    flows: [
      {
        title: 'Finding possible matches',
        steps: [
          {
            name: 'Read the reports',
            text: 'Reports from 2003 to 2020 come already processed by the Free Law Project and Fix the Court. Those from 2021 on come from the courts’ own database and Fix the Court as typed PDFs, and parsers written for each layout rebuild the table of holdings.',
          },
          {
            name: 'Keep only stock',
            text: 'Mutual funds, index funds, bonds, bank accounts, retirement accounts and government securities are dropped. Lines that give only a ticker are looked up in the SEC’s list of companies.',
          },
          {
            name: 'Gather the cases',
            text: 'CourtListener’s bulk files supply the dockets and the judge assigned or referred. Parties come from the case title and from the Federal Judicial Center’s database, which names the first plaintiff and defendant. Appeals judges are found through the judges named on written decisions.',
          },
          {
            name: 'Compare names',
            text: 'Company names are reduced to a common form, without endings like “Inc.” or “common stock,” and compared within each judge’s own cases. A name that only begins the same way can become a candidate, and single-word names count only when the party looks like a company.',
          },
          {
            name: 'Narrow the dates',
            text: 'A report covers a whole year, but it also lists purchases and sales. The pipeline uses those dates to work out when the stock was held, and drops a case that was not open then. Where those dates could not be read, a program went back to the pages of some reports for them, and a match with no reliable dates is held back.',
          },
        ],
      },
      {
        title: 'Two reviews before anything is published',
        steps: [
          {
            name: 'First review',
            text: 'A program compares each holding with each party name under a written rubric: the same company, its parent or corporate family, a bank deposit, a fund, a different company with a similar name, or unclear. Target the retailer and Target Logistics are different companies, and the rubric says so.',
          },
          {
            name: 'Second review',
            text: 'A separate, stricter pass judges the candidates that remain without seeing the first answer. A parent company needs a real, well-known corporate link, with the years it was true. A bank’s name alone is not enough to count as stock.',
          },
          {
            name: 'Both must agree',
            text: 'A match is published only if both passes call the holding stock in the party or in its corporate family. When one says yes and the other is unsure, it is held back. The rubric tells both to prefer “unclear” over a guess, because a wrong yes publishes a false claim about a named judge.',
          },
          {
            name: 'Last filters',
            text: 'A search-warrant docket like “United States v. Apple Inc.” asks a company for records it holds and gives it no stake in the case, so those are removed. So are report lines that name only an account, and matches outside the years a parent company owned the party.',
          },
        ],
      },
      {
        title: 'The website',
        steps: [
          {
            name: 'Build the pages',
            text: 'One Python script turns the reviewed records into plain pages for every judge, company and court, and draws the charts itself.',
          },
          {
            name: 'Serve the reports',
            text: 'The courts’ own database needs a sign-in, so the site serves its own copies of the reports that came from it. Those links open without an account.',
          },
          {
            name: 'Search in the browser',
            text: 'Search loads one prepared index, and checking a docket number reads a small file for that court. There is no server working behind either one.',
          },
          {
            name: 'Follow by feed',
            text: 'Each batch of new cases lands on a Newly added page, and every judge, company and court with cases has its own feed for a feed reader.',
          },
          {
            name: 'Refresh each quarter',
            text: 'A scheduled job is set to rebuild the candidates when CourtListener publishes new bulk files. Anything new that has not been through both reviews goes on a waiting list and stays off the site.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'Fair to busy courts',
        text: 'A judge in a busy court hears more cases, so raw counts favor judges in quiet ones. The judges list also shows cases per 1,000 heard, and leaves it blank where a judge heard fewer than 200 cases in the years read.',
      },
      {
        title: 'Open to checking',
        text: 'Every listing points to the original report and docket, so a reader can check it without trusting the site. The method page explains the rule, what is compared and what a listing does not show.',
      },
      {
        title: 'Honest about its limits',
        text: 'The match relies on names, party lists are incomplete, and some judges’ reports are not online yet. Reviews by programs can still be wrong. A listing does not show that a judge knew, did not step aside, or did anything improper.',
      },
    ],
  },
};
