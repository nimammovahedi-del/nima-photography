import type { Project } from '../projects';

// Lexpert was called Ergo until it moved to lexpert.app; /projects/ergo redirects here.
const f = (n: string) => `/projects/lexpert/${n}`;

export const lexpert: Project = {
  slug: 'lexpert',
  name: 'Lexpert',
  home:
    'Free LSAT prep for both scored sections, with no sign-up and no ads. Drill by type, play 19 short logic games, take timed tests and print your own booklets.',
  summary:
    'LSAT prep for both scored sections, with 1,227 questions and every answer explained. Nineteen short games train one move at a time, and nine full tests run in test-day order with a report at the end. A print studio turns questions and passages into booklets, answer sheets and keys.',
  tags: ['Free', 'No sign-up', 'LSAT'],
  url: 'https://lexpert.app/',
  urlLabel: 'Open Lexpert',
  more: { label: 'How questions are checked', url: 'https://lexpert.app/method/' },
  tagline: 'LSAT prep for both sections: drills, games, timed tests and print booklets, with every answer explained.',
  thumbs: [f('home-sm.webp'), f('games-sm.webp'), f('report-sm.webp')],
  hero: {
    kind: 'image',
    src: f('home.webp'),
    alt: 'Lexpert’s home page: “Prep shouldn’t cost more than the test,” with 779 Logical Reasoning and 448 Reading Comprehension questions beside it',
  },
  why: {
    title: 'Prep shouldn’t cost more than the test',
    paras: [
      'Doing well on the LSAT, and getting into law school, shouldn’t depend on whether you can pay for a course. The big prep companies charge hundreds of dollars for self-study. Lexpert is free to use and covers both scored sections.',
      'I also wanted a better way to practice the logic itself. Most prep gives you questions and explanations. Lexpert also breaks the test into its core moves and turns each one into a short game.',
      'Lexpert is a project of unvault.org, like Unvault. It has no ads, and your progress stays in your own browser unless you make an account.',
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
        'The takeaway is saved to your mistake journal, so the lesson stays with the question you missed.',
      ],
      media: { kind: 'clip', src: f('explained.mp4'), poster: f('explained-poster.webp'), alt: 'Picking a wrong answer, checking it and reading the explanation' },
    },
    {
      title: '19 games, one move at a time',
      paras: [
        'The LSAT rewards a handful of moves done fast and exactly: find the conclusion, deny a claim, follow a chain of rules, spot the flaw. Lexpert turns each move into its own short game.',
        'Thirteen games train Logical Reasoning in three groups. Speed has Blitz, timed questions for 1 to 20 minutes, and Question-type sprint, where you name each stem’s type in 60 seconds. Read the argument and Logic hold the rest. Most games are played in rounds of 5, 10 or 15, and your best scores are saved.',
      ],
      media: { kind: 'image', src: f('games.webp'), alt: 'The Logical Reasoning games page: Speed, Read the argument and Logic, with 13 games from Blitz to Does it apply?' },
    },
    {
      title: 'Read the argument',
      paras: [
        'Five games train reading an argument for its parts. Indicator hunt has you mark every premise and conclusion word in a passage. Find the conclusion, Sentence roles, Read once and Cause check cover the main point, the job of each sentence, the faithful retelling and the other explanation for a cause.',
        'Each answer comes with a short note on why, like the one below the passage here.',
      ],
      media: { kind: 'clip', src: f('indicators.mp4'), poster: f('indicators-poster.webp'), alt: 'Playing Indicator hunt: marking “since” as a premise word and “So” as a conclusion word, then getting “Clean, 2 of 2 found”' },
    },
    {
      title: 'Logic, piece by piece',
      paras: [
        'Six games drill formal logic. Negate it asks for the exact denial, not the opposite. If-then translator turns words like “unless” and “only if” into rules and flips them. Name the flaw, Skeleton match and Does it apply? train flaws, patterns and principles.',
        'In Chain builder you link three statements into one chain, then pick the conclusion that must be true.',
      ],
      media: { kind: 'clip', src: f('chain.mp4'), poster: f('chain-poster.webp'), alt: 'Playing Chain builder: linking no car permit, lives on campus, meal plan and the market into one chain, then picking the answer that must be true' },
    },
    {
      title: 'Games for reading too',
      paras: [
        'Six more games train Reading Comprehension on short, real-style paragraphs. Find the proof, Best summary, Untangle a dense sentence, Break the answer by tapping the word that makes it wrong, Where the author stands, and Who would sign it?, which splits a claim between two voices.',
        'Together the 19 games have more than 1,300 items.',
      ],
      media: { kind: 'image', src: f('games-rc.webp'), alt: 'The Reading Comprehension games page: Find the proof, Best summary, Untangle, Break the answer, Where the author stands and Who would sign it?' },
    },
    {
      title: 'Nine full tests, in test-day order',
      paras: [
        'Each full test has four 35-minute sections, with one experimental section that isn’t scored, as on the real test. You find out which one it was in the report. There’s a 10-minute break after section 2, and a shorter three-section version of each test without the experimental section.',
        'Your record keeps the band from every test, section and diagnostic you finish, newest first.',
      ],
      media: { kind: 'image', src: f('tests.webp'), alt: 'The Tests page: full tests taken, the last section’s 22 of 26, your record of bands, and Tests 1 to 3 (sample data)' },
    },
    {
      title: 'Timed sections',
      paras: [
        'When there isn’t time for a full test, take one timed section: ten Logical Reasoning sections of 24 to 26 questions and six Reading Comprehension sections of four passages each, one of them a comparative pair. Each runs 35 minutes.',
        'Inside a section it works like test day. Move freely, cross out choices, flag a question and jump back from the question map. Once a section is handed in, it’s closed.',
      ],
      media: { kind: 'clip', src: f('section.mp4'), poster: f('section-poster.webp'), alt: 'A timed Logical Reasoning section: answering two questions, flagging one and opening the question map' },
    },
    {
      title: 'A report after every test',
      paras: [
        'The report gives an estimated band, your raw score and your time per question against the real test’s pace. Question types are listed weakest first, with a next step that drills the type that cost you the most.',
        'Below that, every question is listed with your answer, the right one and how long it took, and each opens its full explanation.',
      ],
      media: { kind: 'image', src: f('report.webp'), alt: 'A section report: an estimated score of 163–171 from 22 of 26 right, a next step to drill Principle questions, and the pace table (sample data)' },
    },
    {
      title: 'A print studio',
      paras: [
        'Some people study better on paper. The print studio turns questions into a booklet you can print or save as a PDF. A test booklet uses two dense columns like test day, and a workbook gives two questions a page with room to work.',
        'Reading passages print as passage packs with numbered lines. Each booklet can come with a cover, a bubble answer sheet and an answer key with short explanations, and you can also print your own mistakes.',
      ],
      media: { kind: 'clip', src: f('print.mp4'), poster: f('print-poster.webp'), alt: 'The print studio: switching from Logical Reasoning questions to a reading passage, then from a test booklet to a workbook, with the page preview updating' },
    },
    {
      title: 'Misses come back',
      paras: [
        'Each question you miss goes into a mistake journal, with the reason you pick: a trap, a misread, time, or the type itself. It comes back after 1, 3, 7 and 21 days. A right answer moves it up a step, and a wrong one starts it over.',
        'The journal also counts why you miss and which types you miss most, so you know what to fix first.',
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
      title: 'Know where your score is heading',
      paras: [
        'A diagnostic takes 14 or 28 minutes and gives an estimated band on the 120 to 180 scale, your weakest types and your pace. From then on, Stats keeps the band from your last 80 Logical Reasoning answers, with harder questions counting for more.',
        'Stats also shows your first-try accuracy over time and how you do on each question type. The band is a range on purpose, and Lexpert says plainly that it isn’t your LSAT score.',
      ],
      media: { kind: 'image', src: f('stats.webp'), alt: 'The Stats page with an estimated band of 163–169 and accuracy by question type (sample data)' },
    },
    {
      title: 'Learn the moves',
      paras: [
        'There is a method guide for each of the 15 Logical Reasoning types, and reading guides for the passages. Nine flashcard decks hold 207 cards on indicator words, negations and conditionals, and each card you know comes back after 1, 3, 7 and 21 days. Articles and videos from around the web are sorted by type too.',
        'The diagram pad takes conditional rules, one per line, and writes out each one’s contrapositive. Rules that link up are drawn as a chain.',
      ],
      media: { kind: 'image', src: f('diagram.webp'), alt: 'The diagram pad: three rules about a bill, each with its contrapositive, joined into one four-step chain' },
    },
  ],
  how: {
    title: 'How Lexpert works',
    intro:
      'Lexpert has two halves: a five-step process that writes and checks every question before it goes live, and a static website that serves the approved questions and keeps your progress in your browser.',
    stats: [
      { value: '1,227', label: 'questions, LR and RC' },
      { value: '19', label: 'skill games, 1,300+ items' },
      { value: '9', label: 'full tests in test-day order' },
      { value: '606/606', label: 'blind answers matched the key in the last two audits' },
    ],
    flows: [
      {
        title: 'The question pipeline',
        steps: [
          {
            name: 'Spec',
            text: 'Each of the 15 question types has written rules: what the argument contains, how the right answer fits the gap, and which traps the wrong answers set. The patterns are measured on released LSATs, but no real question is ever copied or reworded.',
          },
          {
            name: 'Draft',
            text: 'Questions are written in planned batches of 10. Before anything is written, each slot gets its answer letter, subtype and level, so right answers spread evenly across A to E and every level gets its share.',
          },
          {
            name: 'Blind solve, twice',
            text: 'Two independent solvers answer without the key and name their confidence and their runner-up choice. If they split, the question is revised once and solved again. If they still split, it is cut. A question that two careful solvers read two ways never goes live.',
          },
          {
            name: 'Three audits',
            text: 'Three reviewers each solve it blind again. A general reviewer checks the whole question, a second-answer hunter looks for another choice that could be defended, and a tutor checks that every explanation teaches. In the last two rounds, all 606 blind answers matched the key.',
          },
          {
            name: 'Live as Preview',
            text: 'The question goes live with a Preview tag until a human LSAT expert has reviewed it. Every explanation has a Report a problem link. Answer-key reports are read first, and a confirmed mistake sends the question back to the audits, to be fixed and solved blind again.',
          },
        ],
      },
      {
        title: 'Reading sets add two checks',
        steps: [
          {
            name: 'Locked to the source',
            text: 'Each passage is checked word for word against the original, with its author, source and license, so nothing is paraphrased or “improved.”',
          },
          {
            name: 'Answered without the passage',
            text: 'Each set is also solved with the passage hidden. If a question can be answered that way, it is rewritten.',
          },
        ],
      },
      {
        title: 'How an explanation is written',
        steps: [
          {
            name: 'Summary',
            text: 'What the argument does, in two sentences.',
          },
          {
            name: 'Why it’s right',
            text: 'How the right answer fits the gap, in plain words.',
          },
          {
            name: 'Why yours isn’t',
            text: 'Each wrong choice gets its own note, so the one you picked is always answered directly.',
          },
          {
            name: 'The other three',
            text: 'One short reason each, quoting the choice.',
          },
          {
            name: 'Takeaway',
            text: 'One sentence to carry to the next question of the type. The audits check all five parts like the question itself.',
          },
        ],
      },
      {
        title: 'The website',
        steps: [
          {
            name: 'Static build',
            text: 'An Astro build turns the approved questions, games, tests and guides into plain pages, served from Cloudflare’s network.',
          },
          {
            name: 'Your browser',
            text: 'Answers, stats, the journal, your cards and your best scores stay in your browser’s storage. You can export everything to one file and import it somewhere else.',
          },
          {
            name: 'An account, if you want one',
            text: 'Sign in with a six-digit code sent to your email, with no password, and your progress follows you to any device.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'Levels from 1 to 5',
        text: 'Levels show how subtle the gap in an argument is and how tempting the best wrong answer is, not how long the question is. At level 1 the gap is plain, and at level 5 the trap is the most natural reading. The 779 LR questions run 101, 141, 220, 225 and 92 from level 1 to level 5.',
      },
      {
        title: 'An honest score band',
        text: 'The band counts every diagnostic answer, then your first try at each Logical Reasoning question, but not Blitz rounds, where the clock rewards guessing. It uses your last 80 answers, weighted by level. It is about ±7 points after 10 answers, ±5 after 20, and never narrower than ±3, about the real test’s own margin. The levels are reviewers’ judgment, not measured on real test takers, so the band shows direction, not your LSAT score.',
      },
      {
        title: 'Tests built like the real one',
        text: 'Logical Reasoning sections get harder toward questions 18 to 22, with the last few a little easier. A blank counts as wrong, and closing the tab doesn’t stop the clock. Tests are built from the practice bank, so a few questions may look familiar.',
      },
      {
        title: 'LSAT-style, not official',
        text: 'The questions are original, written to the patterns of released tests. Lexpert isn’t affiliated with or endorsed by LSAC, and it says to use it alongside official practice, not instead of it.',
      },
    ],
  },
};
