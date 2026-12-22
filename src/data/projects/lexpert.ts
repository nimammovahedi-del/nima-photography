import type { Project } from '../projects';

// Lexpert was called Ergo until it moved to lexpert.app; /projects/ergo redirects here.
const f = (n: string) => `/projects/lexpert/${n}`;

export const lexpert: Project = {
  slug: 'lexpert',
  name: 'Lexpert',
  home:
    'Free LSAT prep for both scored sections, with no sign-up and no ads. Every answer is explained, and the ones you miss come back until they stick.',
  summary:
    'Free LSAT prep for both scored sections, with 1,227 questions and every answer explained. The questions you miss go into a journal that re-tests them on a schedule, and 19 short games train one skill at a time. Timed sections and full tests in test-day order show where your score is heading.',
  tags: ['Free', 'No sign-up', 'LSAT'],
  url: 'https://lexpert.app/',
  urlLabel: 'Open Lexpert',
  more: { label: 'How questions are checked', url: 'https://lexpert.app/method/' },
  tagline: 'Free LSAT prep for both sections, with every answer explained.',
  thumbs: [f('home-sm.webp'), f('explained-sm.webp'), f('stats-sm.webp')],
  hero: {
    kind: 'image',
    src: f('home.webp'),
    alt: 'Lexpert’s home page: “Prep shouldn’t cost more than the test,” with 779 Logical Reasoning and 448 Reading Comprehension questions beside it',
  },
  why: {
    title: 'Prep shouldn’t cost more than the test',
    paras: [
      'Doing well on the LSAT, and getting into law school, shouldn’t depend on whether you can pay for a course. The cheapest self-study plans from the big prep companies cost $514 to $923 over six months, and the ones that use official questions also need LawHub Advantage at $124 a year. Lexpert’s free plan costs nothing, and it covers both scored sections.',
      'I also wanted a better way to review the logic itself. Lexpert turns the core moves of the LSAT into short games, something the big prep companies don’t do.',
      'Pro is optional. It costs $10 a month, $20 for three months or $30 for six, and fee-waiver students get it free. It pays for the questions still to be written. Lexpert is a project of unvault.org, like Unvault, so it has no ads and keeps your progress in your own browser unless you make a free account.',
    ],
  },
  sections: [
    {
      title: 'Both scored sections',
      paras: [
        'There are 779 Logical Reasoning questions in 15 types and 448 Reading Comprehension questions on 64 passages. Drill any type at any of five levels, or let smart drill pick your two weakest types.',
        'The reading passages are real published books, articles and court opinions, in the public domain or under an open license. Each is quoted word for word with its author and source. Only the questions are written for Lexpert.',
      ],
      media: { kind: 'image', src: f('rc.webp'), alt: 'A Reading Comprehension drill: the passage “Life without microbes” beside its main-point question' },
    },
    {
      title: 'Every answer, explained',
      paras: [
        'Every question has the same five-part explanation: what the argument does, why the right answer works, why the one you picked doesn’t, a short reason for each of the other three, and a takeaway for the next question of that type.',
        'Explanations are never locked, on the free plan or on Pro.',
      ],
      media: { kind: 'clip', src: f('explained.mp4'), poster: f('explained-poster.webp'), alt: 'Picking a wrong answer, checking it and reading the explanation' },
    },
    {
      title: 'Misses come back',
      paras: [
        'Each question you miss goes into a mistake journal, with the reason you pick: a trap, a misread, time, or the type itself. It comes back after 1, 3, 7 and 21 days. A right answer moves it up a step, and a wrong one starts it over.',
      ],
      media: { kind: 'image', src: f('journal.webp'), alt: 'The mistake journal: the re-test ladder, 11 questions due today and the reasons they were missed (sample data)' },
    },
    {
      title: 'The day, already planned',
      paras: [
        'Open the app and the Dashboard has the day in order: a guide if a type is new to you, a smart drill on your weakest types, mistakes that are due, flashcards you rated hard and the section you’ve been skipping. It takes about an hour, and any item can be skipped.',
      ],
      media: { kind: 'image', src: f('dashboard.webp'), alt: 'The Dashboard: today’s agenda of a smart drill, re-tests and a guide, beside the estimated score band (sample data)' },
    },
    {
      title: '19 games no one else makes',
      paras: [
        'Thirteen games for Logical Reasoning and six for Reading Comprehension each train one move at a time: negate a statement exactly, find the conclusion, name the flaw, or translate a rule into if-then form.',
        'There are more than 1,300 items, played in rounds of 5, 10 or 15, and your best scores are saved.',
      ],
      media: { kind: 'clip', src: f('negate.mp4'), poster: f('negate-poster.webp'), alt: 'Playing Negate it: picking the exact denial of a statement' },
    },
    {
      title: 'Know where your score is heading',
      paras: [
        'A diagnostic takes 14 or 28 minutes and gives an estimated band on the 120 to 180 scale, your weakest types and your pace. From then on, Stats keeps the band from your last 80 Logical Reasoning answers, with harder questions counting for more.',
        'Nine full tests run in test-day order, with an unscored experimental section and the 10-minute break. The band is a range on purpose, and Lexpert says plainly that it isn’t your LSAT score.',
      ],
      media: { kind: 'image', src: f('stats.webp'), alt: 'The Stats page with an estimated band of 163–169 and accuracy by question type (sample data)' },
    },
    {
      title: 'Learn the moves',
      paras: [
        'There is a method guide for each of the 15 Logical Reasoning types, and 9 flashcard decks with 207 cards on indicator words, negations and conditionals, with spaced review. Free articles and videos are sorted by type too.',
      ],
      media: { kind: 'image', src: f('learn.webp'), alt: 'The Weaken method guide, with sample question stems and its contents' },
    },
    {
      title: 'Free is a full course',
      paras: [
        'The free plan has 469 of the 779 Logical Reasoning questions, 38 of the 64 passages, 3 of the 9 full tests, all 19 games, every deck and guide, full stats, smart drill and the mistake journal. A free account, made with a six-digit code sent to your email, saves your progress on any device.',
        'Pro adds the rest of the library, a study plan to your test date, a one-page progress report, print booklets and an offline pack. Payments go through Polar, so Lexpert never sees a card.',
      ],
      media: { kind: 'image', src: f('pricing.webp'), alt: 'Lexpert Pro’s prices: $10 a month, $20 for 3 months or $30 for 6 months' },
    },
  ],
  how: {
    title: 'How Lexpert works',
    intro:
      'Lexpert has two halves: a five-step process that writes and checks every question before it goes live, and a static website that serves the approved questions and keeps your progress in your browser.',
    stats: [
      { value: '1,227', label: 'questions, LR and RC' },
      { value: '64', label: 'real reading passages' },
      { value: '19', label: 'skill games, 1,300+ items' },
      { value: '606/606', label: 'blind answers matched the key in the last two audits' },
    ],
    flows: [
      {
        title: 'The question pipeline',
        steps: [
          {
            name: 'Spec',
            text: 'Each question type has written rules: what the argument contains, how the right answer fits, and which traps the wrong answers set. The patterns are measured on released LSATs, but no real question is ever copied or reworded.',
          },
          {
            name: 'Draft',
            text: 'Questions are written in planned batches of 10. Each slot has a set answer letter, subtype and level, so answers and levels stay balanced.',
          },
          {
            name: 'Blind solve, twice',
            text: 'Two independent solvers answer without the key and name their confidence and their runner-up. If they split, the question is revised once and solved again. If they still split, it is cut.',
          },
          {
            name: 'Three audits',
            text: 'A general reviewer, a second-answer hunter and a tutor each solve it blind again and check every explanation. In the last two rounds, all 606 blind answers matched the key.',
          },
          {
            name: 'Live as Preview',
            text: 'The question goes live with a Preview tag until a human LSAT expert has reviewed it. A reported problem sends it back to the audits, to be fixed and solved blind again.',
          },
        ],
      },
      {
        title: 'Reading sets add two checks',
        steps: [
          {
            name: 'Locked to the source',
            text: 'Each passage is checked word for word against the original, so nothing is paraphrased or “improved.”',
          },
          {
            name: 'Answered without the passage',
            text: 'Each set is also solved with the passage hidden. If a question can be answered that way, it is rewritten.',
          },
        ],
      },
      {
        title: 'The website',
        steps: [
          {
            name: 'Static build',
            text: 'An Astro build turns the approved questions, games and guides into plain pages, served from Cloudflare’s network.',
          },
          {
            name: 'Your browser',
            text: 'Answers, stats, the journal and your cards stay in your browser’s storage. You can export everything to one file and import it somewhere else.',
          },
          {
            name: 'A free account, if you want one',
            text: 'Sign in with a six-digit code sent to your email, with no password, and your progress follows you to any device.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'An honest score band',
        text: 'The band is about ±7 points after 10 answers and narrows as you answer more, but never below ±3, about the real test’s own margin. It counts Logical Reasoning only, for now, and the levels are reviewers’ judgment, not measured on real test takers.',
      },
      {
        title: 'Levels from 1 to 5',
        text: 'Levels show how subtle the gap in an argument is and how tempting the best wrong answer is, not how long the question is. The 779 LR questions run 101, 141, 220, 225 and 92 from level 1 to level 5.',
      },
      {
        title: 'LSAT-style, not official',
        text: 'The questions are original, written to the patterns of released tests. Lexpert isn’t affiliated with or endorsed by LSAC, and it says to use it alongside official practice, not instead of it.',
      },
    ],
  },
};
