/**
 * LOGIC – true/false, "must it be true?", syllogisms with made-up creatures,
 * AND / OR / NOT statements, and taller/faster chains.
 * Easy: one clear rule ("All blips are green. Zim is a blip."), simple has / has-not, 3-person chains.
 * Medium: "we can't tell" traps, the backwards rule, AND / OR, "which MUST be true".
 * Hard: two-rule chains, "some", NOT mixed with AND / OR, 4-person chains.
 */
import type { Difficulty, PuzzleGenerator, Rng } from '../types';
import type { PuzzleDraft } from './helpers';
import { NAMES, choices, finish, listJoin, maybeExplain, pick, sample, shuffle } from './helpers';

// ---------------------------------------------------------------------------
// Made-up creatures (syllogisms)
// ---------------------------------------------------------------------------

const CREATURES = [
  { one: 'blip', many: 'blips', emoji: '🟢' },
  { one: 'zorb', many: 'zorbs', emoji: '👾' },
  { one: 'floogle', many: 'floogles', emoji: '🐙' },
  { one: 'wump', many: 'wumps', emoji: '🦖' },
  { one: 'glorp', many: 'glorps', emoji: '🫧' },
  { one: 'tibble', many: 'tibbles', emoji: '🐹' },
  { one: 'snorkel', many: 'snorkels', emoji: '🐉' },
  { one: 'mooble', many: 'moobles', emoji: '🐮' },
  { one: 'fizzwig', many: 'fizzwigs', emoji: '🧚' },
  { one: 'quibble', many: 'quibbles', emoji: '🦔' },
];

/** Words that fit "are ___" and "is ___". */
const PROPS = [
  'green', 'fluffy', 'spotty', 'stripy', 'bouncy', 'purple', 'tiny', 'very ticklish', 'good at juggling',
  'scared of socks', 'fond of pancakes', 'afraid of the dark', 'able to whistle', 'covered in glitter', 'sleepy after lunch',
];

const ALIENS = ['Zim', 'Pip', 'Lulu', 'Bop', 'Tink', 'Mo', 'Fizz', 'Nim', 'Wob', 'Kiki', 'Dot', 'Zuzu'];

const YES = 'Yes – it MUST be true';
const NO = 'No – it CANNOT be true';
const CANT = 'We can’t tell';

const article = (w: string) => (/^[aeiou]/.test(w) ? 'an' : 'a');

interface Syllo {
  facts: string[];
  question: string;
  answer: string;
  why: string;
  hint2: string;
}

type SylloMaker = (A: (typeof CREATURES)[number], B: (typeof CREATURES)[number], P: string, x: string) => Syllo;

const SYLLO: Record<'allYes' | 'noNo' | 'backwards' | 'tollens' | 'chainYes' | 'chainNo' | 'some' | 'notA', SylloMaker> = {
  allYes: (A, _B, P, x) => ({
    facts: [`All ${A.many} are ${P}.`, `${x} is ${article(A.one)} ${A.one}.`],
    question: `Is ${x} ${P}?`,
    answer: YES,
    why: `EVERY ${A.one} is ${P}, with no exceptions. ${x} is ${article(A.one)} ${A.one}, so ${x} has to be ${P} too.`,
    hint2: `${x} belongs to the ${A.many} group. What does the first sentence say about EVERYONE in that group?`,
  }),
  noNo: (A, _B, P, x) => ({
    facts: [`No ${A.many} are ${P}.`, `${x} is ${article(A.one)} ${A.one}.`],
    question: `Is ${x} ${P}?`,
    answer: NO,
    why: `NOT ONE ${A.one} is ${P}. ${x} is ${article(A.one)} ${A.one}, so ${x} cannot be ${P}.`,
    hint2: `"No ${A.many}" means not a single one. Is ${x} one of the ${A.many}?`,
  }),
  backwards: (A, _B, P, x) => ({
    facts: [`All ${A.many} are ${P}.`, `${x} is ${P}.`],
    question: `Is ${x} ${article(A.one)} ${A.one}?`,
    answer: CANT,
    why: `All ${A.many} are ${P} – but other creatures might be ${P} too! Knowing ${x} is ${P} does not tell us what kind of creature ${x} is. (All cats have tails, but a dog has a tail too!)`,
    hint2: `Could something that is NOT ${article(A.one)} ${A.one} also be ${P}? The sentences never say it can't.`,
  }),
  tollens: (A, _B, P, x) => ({
    facts: [`All ${A.many} are ${P}.`, `${x} is not ${P}.`],
    question: `Is ${x} ${article(A.one)} ${A.one}?`,
    answer: NO,
    why: `If ${x} were ${article(A.one)} ${A.one}, ${x} would HAVE to be ${P}. But ${x} is not ${P}, so ${x} cannot be ${article(A.one)} ${A.one}.`,
    hint2: `Pretend ${x} IS ${article(A.one)} ${A.one}. What would that mean? Does it fit with the second sentence?`,
  }),
  chainYes: (A, B, P, x) => ({
    facts: [`All ${A.many} are ${B.many}.`, `All ${B.many} are ${P}.`, `${x} is ${article(A.one)} ${A.one}.`],
    question: `Is ${x} ${P}?`,
    answer: YES,
    why: `${x} is ${article(A.one)} ${A.one}. Every ${A.one} is ${article(B.one)} ${B.one}, so ${x} is ${article(B.one)} ${B.one}. Every ${B.one} is ${P}, so ${x} must be ${P}. It is a chain: ${A.one} ➜ ${B.one} ➜ ${P}.`,
    hint2: `Follow the chain one link at a time: ${x} is ${article(A.one)} ${A.one}. So what else is ${x}?`,
  }),
  chainNo: (A, B, P, x) => ({
    facts: [`All ${A.many} are ${B.many}.`, `No ${B.many} are ${P}.`, `${x} is ${article(A.one)} ${A.one}.`],
    question: `Is ${x} ${P}?`,
    answer: NO,
    why: `${x} is ${article(A.one)} ${A.one}, and every ${A.one} is ${article(B.one)} ${B.one}, so ${x} is ${article(B.one)} ${B.one}. No ${B.many} are ${P}, so ${x} cannot be ${P}.`,
    hint2: `First work out: is ${x} ${article(B.one)} ${B.one}? Then read what the rules say about ${B.many}.`,
  }),
  some: (A, _B, P, x) => ({
    facts: [`Some ${A.many} are ${P}.`, `${x} is ${article(A.one)} ${A.one}.`],
    question: `Is ${x} ${P}?`,
    answer: CANT,
    why: `"Some" means only part of the group. ${x} might be one of the ${P} ones… or might not! We don't have enough information.`,
    hint2: `"Some" is not the same as "all". Does the sentence tell us WHICH ${A.many} are ${P}?`,
  }),
  notA: (A, _B, P, x) => ({
    facts: [`All ${A.many} are ${P}.`, `${x} is not ${article(A.one)} ${A.one}.`],
    question: `Is ${x} ${P}?`,
    answer: CANT,
    why: `The rule only tells us about ${A.many}. ${x} is not ${article(A.one)} ${A.one}, so the rule says nothing about ${x}. ${x} might be ${P} or might not.`,
    hint2: `The rule is about ${A.many} only. Does it say anything about creatures that are NOT ${A.many}?`,
  }),
};

function syllogism(d: Difficulty, rng: Rng): PuzzleDraft {
  const kinds: (keyof typeof SYLLO)[] =
    d === 1 ? ['allYes', 'noNo', 'allYes'] : d === 2 ? ['backwards', 'tollens', 'noNo', 'allYes'] : ['chainYes', 'chainNo', 'some', 'notA', 'tollens'];
  const kind = pick(rng, kinds);
  const [A, B] = sample(rng, CREATURES, 2);
  const P = pick(rng, PROPS);
  const x = pick(rng, ALIENS);
  const s = SYLLO[kind](A, B, P, x);
  // Fixed, friendly order: Yes / No / We can't tell (easy questions skip "can't tell").
  const options = d === 1 && s.answer !== CANT ? [YES, NO] : [YES, NO, CANT];
  return {
    category: 'logic',
    difficulty: d,
    title: pick(rng, ['Creature Logic', 'Planet Zog Puzzle', 'Must It Be True?', 'Alien Logic']),
    prompt: `On planet Zog ${A.emoji} these sentences are all TRUE:\n${s.facts.map((f) => `• ${f}`).join('\n')}\n${s.question}`,
    picture: `${A.emoji} 🪐`,
    kind: 'choice',
    options,
    answer: options.indexOf(s.answer),
    hints: [
      'Only use what the sentences say. Pretend you have never met these creatures before!',
      s.hint2,
      ...(d > 1 ? ['If the sentences don’t give you enough information to be SURE, the answer is "we can’t tell".'] : []),
    ],
    explanation: s.why,
  };
}

// ---------------------------------------------------------------------------
// AND / OR / NOT with a basket of things
// ---------------------------------------------------------------------------

const THINGS = [
  { e: '🍎', w: 'an apple' },
  { e: '🍌', w: 'a banana' },
  { e: '🧃', w: 'a juice box' },
  { e: '🍪', w: 'a cookie' },
  { e: '🧀', w: 'some cheese' },
  { e: '🥕', w: 'a carrot' },
  { e: '🍇', w: 'some grapes' },
  { e: '🥪', w: 'a sandwich' },
  { e: '🧁', w: 'a cupcake' },
  { e: '🍓', w: 'a strawberry' },
];

type Thing = (typeof THINGS)[number];

interface Statement {
  text: string;
  value: boolean;
  why: string;
}

function boolStatement(d: Difficulty, rng: Rng, name: string, has: Thing[], hasNot: Thing[]): Statement {
  const inBag = (t: Thing) => has.includes(t);
  const any = () => pick(rng, [...has, ...hasNot]);
  const two = () => sample(rng, [...has, ...hasNot], 2);
  const yesNo = (t: Thing) => (inBag(t) ? `${name} DOES have ${t.w} ${t.e}` : `${name} does NOT have ${t.w} ${t.e}`);
  const forms: (() => Statement)[] = [];
  if (d === 1) {
    forms.push(() => {
      const t = any();
      return { text: `${name} has ${t.w} ${t.e}.`, value: inBag(t), why: `${yesNo(t)}.` };
    });
    forms.push(() => {
      const t = any();
      return { text: `${name} does NOT have ${t.w} ${t.e}.`, value: !inBag(t), why: `${yesNo(t)}, so this sentence is ${!inBag(t) ? 'true' : 'false'}.` };
    });
  }
  if (d === 2) {
    forms.push(() => {
      const [a, b] = two();
      const v = inBag(a) && inBag(b);
      return {
        text: `${name} has ${a.w} ${a.e} AND ${b.w} ${b.e}.`,
        value: v,
        why: `AND needs BOTH parts to be true. ${yesNo(a)}. ${yesNo(b)}. So the sentence is ${v ? 'true' : 'false'}.`,
      };
    });
    forms.push(() => {
      const [a, b] = two();
      const v = inBag(a) || inBag(b);
      return {
        text: `${name} has ${a.w} ${a.e} OR ${b.w} ${b.e}.`,
        value: v,
        why: `OR needs AT LEAST ONE part to be true. ${yesNo(a)}. ${yesNo(b)}. So the sentence is ${v ? 'true' : 'false'}.`,
      };
    });
  }
  if (d === 3) {
    forms.push(() => {
      const [a, b] = two();
      const v = inBag(a) && !inBag(b);
      return {
        text: `${name} has ${a.w} ${a.e} AND does NOT have ${b.w} ${b.e}.`,
        value: v,
        why: `Both parts must be true. ${yesNo(a)}. ${yesNo(b)}. So the sentence is ${v ? 'true' : 'false'}.`,
      };
    });
    forms.push(() => {
      const [a, b] = two();
      const v = !(inBag(a) || inBag(b));
      return {
        text: `${name} has NEITHER ${a.w} ${a.e} NOR ${b.w} ${b.e}.`,
        value: v,
        why: `"Neither… nor" means NOT this one and NOT that one. ${yesNo(a)}. ${yesNo(b)}. So the sentence is ${v ? 'true' : 'false'}.`,
      };
    });
    forms.push(() => {
      const [a, b, c] = sample(rng, [...has, ...hasNot], 3);
      const v = (inBag(a) || inBag(b)) && inBag(c);
      return {
        text: `${name} has (${a.w} ${a.e} OR ${b.w} ${b.e}) AND ${c.w} ${c.e}.`,
        value: v,
        why: `Work out the brackets first: ${yesNo(a)}, ${yesNo(b)}, so the OR part is ${inBag(a) || inBag(b) ? 'true' : 'false'}. Then ${yesNo(c)}. AND needs both, so the sentence is ${v ? 'true' : 'false'}.`,
      };
    });
  }
  return pick(rng, forms)();
}

function andOr(d: Difficulty, rng: Rng): PuzzleDraft {
  const name = pick(rng, NAMES);
  const nHas = d === 1 ? 2 : 3;
  const chosen = sample(rng, THINGS, nHas + (d === 1 ? 2 : 3));
  const has = chosen.slice(0, nHas);
  const hasNot = chosen.slice(nHas);
  const st = boolStatement(d, rng, name, has, hasNot);
  const T = 'True ✅';
  const F = 'False ❌';
  return {
    category: 'logic',
    difficulty: d,
    title: pick(rng, ['Lunchbox Logic', 'True or False?', 'AND, OR, NOT']),
    prompt: `${name}'s lunchbox has: ${listJoin(has.map((t) => `${t.w} ${t.e}`))}. Nothing else!\nIs this sentence true or false?\n"${st.text}"`,
    picture: `🍱 ${has.map((t) => t.e).join(' ')}`,
    kind: 'choice',
    options: [T, F],
    answer: st.value ? 0 : 1,
    hints: [
      `Look at the lunchbox. Check each thing in the sentence one at a time.`,
      d === 1
        ? `Is it in the lunchbox or not? Be careful with the word NOT – it flips the answer!`
        : `Remember: AND needs BOTH parts true. OR needs at least ONE part true. NOT flips true and false.`,
    ],
    explanation: st.why,
  };
}

// ---------------------------------------------------------------------------
// Taller / faster chains ("which must be true?")
// ---------------------------------------------------------------------------

const COMPARE = [
  { more: 'taller than', less: 'shorter than', most: 'tallest', least: 'shortest', emoji: '📏' },
  { more: 'faster than', less: 'slower than', most: 'fastest', least: 'slowest', emoji: '🏃' },
  { more: 'older than', less: 'younger than', most: 'oldest', least: 'youngest', emoji: '🎂' },
  { more: 'heavier than', less: 'lighter than', most: 'heaviest', least: 'lightest', emoji: '⚖️' },
];

function chain(d: Difficulty, rng: Rng): PuzzleDraft {
  const n = d === 3 ? 4 : 3;
  const order = sample(rng, NAMES, n); // order[0] is the MOST (tallest)
  const c = pick(rng, COMPARE);
  const facts: string[] = [];
  for (let i = 0; i < n - 1; i++) {
    const flip = d > 1 && rng() < 0.5;
    facts.push(flip ? `${order[i + 1]} is ${c.less} ${order[i]}.` : `${order[i]} is ${c.more} ${order[i + 1]}.`);
  }
  const shownFacts = d === 1 ? facts : shuffle(rng, facts);
  const lineUp = order.join(' ➜ ');
  const why = `Put everyone in a line from ${c.most} to ${c.least}: ${lineUp}.`;

  const qType = d === 1 ? pick(rng, ['most', 'least'] as const) : d === 2 ? pick(rng, ['must', 'least', 'must'] as const) : pick(rng, ['must', 'second', 'must'] as const);
  let question: string;
  let correct: string;
  let wrong: string[];
  let explanation: string;
  if (qType === 'most' || qType === 'least') {
    const who = qType === 'most' ? order[0] : order[n - 1];
    question = `Who is the ${qType === 'most' ? c.most : c.least}?`;
    correct = who;
    wrong = order.filter((p) => p !== who);
    explanation = `${why} So the ${qType === 'most' ? c.most : c.least} is ${who}.`;
  } else if (qType === 'second') {
    question = `Who is the SECOND ${c.most}?`;
    correct = order[1];
    wrong = order.filter((p) => p !== order[1]);
    explanation = `${why} The second one in the line is ${order[1]}.`;
  } else {
    // "Which MUST be true?" – one true comparison that is NOT written in the facts, plus false ones.
    const i = 0;
    const j = n - 1; // first vs last: never stated directly
    correct = rng() < 0.5 ? `${order[i]} is ${c.more} ${order[j]}.` : `${order[j]} is ${c.less} ${order[i]}.`;
    const falseOnes = [
      `${order[j]} is ${c.more} ${order[i]}.`,
      `${order[1]} is the ${c.most}.`,
      `${order[i]} is ${c.less} ${order[1]}.`,
      `${order[n - 1]} is ${c.more} ${order[n - 2]}.`,
    ];
    wrong = sample(rng, falseOnes, 3);
    question = 'Which sentence MUST be true?';
    explanation = `${why} So "${correct}" must be true. The other sentences don't fit the line-up.`;
  }
  const { options, answer } = choices(rng, correct, wrong);
  return {
    category: 'logic',
    difficulty: d,
    title: pick(rng, ['Line Them Up', 'Who Is the Most?', 'Logic Line-Up']),
    prompt: `${c.emoji} Read the clues:\n${shownFacts.map((f) => `• ${f}`).join('\n')}\n${question}`,
    picture: `${c.emoji} ${order.map(() => '🧍').join('')}`,
    kind: 'choice',
    options,
    answer,
    hints: [
      `Draw a line on paper. Put the ${c.most} person at one end and the ${c.least} at the other.`,
      d === 1
        ? `Use the first clue to place two people. Where does the third person go?`
        : `"${c.less}" is just "${c.more}" turned around: "A is ${c.less} B" means "B is ${c.more} A". Place two people at a time.`,
    ],
    explanation,
  };
}

const EXPLAIN = [
  'Explain to a grown-up WHY your answer must be right.',
  'Which word in the puzzle was the most important? Why?',
  'Make up your own puzzle like this one for a friend.',
  'How did you check that the other answers were wrong?',
];

export const logic: PuzzleGenerator = (difficulty: Difficulty, rng: Rng) => {
  const kind = pick(rng, ['syllogism', 'syllogism', 'andor', 'chain'] as const);
  const draft = kind === 'syllogism' ? syllogism(difficulty, rng) : kind === 'andor' ? andOr(difficulty, rng) : chain(difficulty, rng);
  draft.explainPrompt = maybeExplain(rng, EXPLAIN);
  return finish(draft);
};
