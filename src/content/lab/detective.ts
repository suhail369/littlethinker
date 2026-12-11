/**
 * DETECTIVE – short "who did it?" mysteries.
 * Each suspect has a hat colour, a pet, a snack and a place they were. We pick the culprit,
 * then add true clues one at a time until only ONE suspect fits them all, and finally check
 * that by brute force (every suspect is tested against every clue).
 * Easy: 3 suspects, 2 facts each, mostly "the culprit HAS …" clues.
 * Medium: 4 suspects, 3 facts each, a mix of HAS and does NOT have.
 * Hard: 5 suspects, 4 facts each, mostly NOT clues, and no single clue gives it away.
 */
import type { Difficulty, PuzzleGenerator, Rng } from '../types';
import { NAMES, byLevel, capital, finish, listJoin, maybeExplain, pick, sample, shuffle } from './helpers';

interface Attr {
  key: string;
  values: { w: string; e: string }[];
  /** Profile text, e.g. "🔴 red hat". */
  show: (v: { w: string; e: string }) => string;
  pos: ((v: { w: string; e: string }) => string)[];
  neg: ((v: { w: string; e: string }) => string)[];
}

const snack = (w: string) => (w === 'apple' ? 'an apple' : w === 'banana' ? 'a banana' : w);
const fur = (pet: string) => (pet === 'parrot' ? 'parrot feathers' : `${pet} hairs`);

const ATTRS: Attr[] = [
  {
    key: 'hat',
    values: [
      { w: 'red', e: '🔴' },
      { w: 'blue', e: '🔵' },
      { w: 'green', e: '🟢' },
      { w: 'yellow', e: '🟡' },
    ],
    show: (v) => `${v.e} ${v.w} hat`,
    pos: [(v) => `A witness saw someone in a ${v.w} hat ${v.e} running away.`, (v) => `The culprit was wearing a ${v.w} hat ${v.e}.`],
    neg: [(v) => `The culprit was NOT wearing a ${v.w} hat.`, (v) => `Grandad is sure the hat was not ${v.w}.`],
  },
  {
    key: 'pet',
    values: [
      { w: 'dog', e: '🐶' },
      { w: 'cat', e: '🐱' },
      { w: 'rabbit', e: '🐰' },
      { w: 'parrot', e: '🦜' },
    ],
    show: (v) => `${v.e} ${v.w}`,
    pos: [(v) => `${v.e} ${capital(fur(v.w))} were found at the scene! The culprit has a ${v.w}.`, (v) => `The culprit has a pet ${v.w} ${v.e}.`],
    neg: [(v) => `The culprit does NOT have a ${v.w}.`, (v) => `There were no ${fur(v.w)} anywhere – the culprit does not have a ${v.w}.`],
  },
  {
    key: 'snack',
    values: [
      { w: 'apple', e: '🍎' },
      { w: 'crisps', e: '🥨' },
      { w: 'banana', e: '🍌' },
      { w: 'cheese', e: '🧀' },
    ],
    show: (v) => `${v.e} eating ${snack(v.w)}`,
    pos: [(v) => `Bits of ${v.w} ${v.e} were dropped on the floor. The culprit was eating ${snack(v.w)}.`, (v) => `The culprit had ${snack(v.w)} ${v.e} for a snack.`],
    neg: [(v) => `The culprit was NOT eating ${snack(v.w)}.`, (v) => `Not a single crumb of ${v.w} was found – the culprit wasn't eating ${snack(v.w)}.`],
  },
  {
    key: 'place',
    values: [
      { w: 'park', e: '🌳' },
      { w: 'library', e: '📚' },
      { w: 'kitchen', e: '🍳' },
      { w: 'garden', e: '🌻' },
    ],
    show: (v) => `${v.e} was in the ${v.w}`,
    pos: [(v) => `The culprit was in the ${v.w} ${v.e} just before it happened.`, (v) => `Muddy footprints lead from the ${v.w} ${v.e}. The culprit was there!`],
    neg: [(v) => `The culprit was NOT in the ${v.w}.`, (v) => `The camera in the ${v.w} saw nobody suspicious – the culprit was not there.`],
  },
];

const MYSTERIES = [
  { what: 'Someone ate the last cookie 🍪 from the jar!', emoji: '🍪' },
  { what: 'Someone left muddy footprints 👣 all over the kitchen floor!', emoji: '👣' },
  { what: 'Someone drew a moustache on the class poster 🖍️!', emoji: '🖍️' },
  { what: 'Someone hid the TV remote 📺 in the fridge!', emoji: '📺' },
  { what: 'Someone let the hamster 🐹 out of its cage!', emoji: '🐹' },
  { what: 'Someone took the last slice of pizza 🍕!', emoji: '🍕' },
  { what: 'Someone put a whoopee cushion 💨 on the teacher’s chair!', emoji: '💨' },
  { what: 'Someone built a giant sandcastle 🏰 in the sandpit – but who?', emoji: '🏰' },
  { what: 'Someone left a secret birthday present 🎁 on Beep’s desk. Who was it?', emoji: '🎁' },
  { what: 'Someone drew a smiley face 😀 on the steamy bathroom mirror!', emoji: '😀' },
  { what: 'Someone borrowed Gran’s bicycle 🚲 without asking!', emoji: '🚲' },
  { what: 'Someone fed the goldfish 🐠 three times today – it is very full!', emoji: '🐠' },
  { what: 'Someone swapped the sugar and the salt 🧂 in the kitchen!', emoji: '🧂' },
  { what: 'Someone tied all the shoelaces 👟 together!', emoji: '👟' },
];

export interface Clue {
  text: string;
  attr: number; // index into the chosen attributes
  value: number; // value index
  positive: boolean;
}

export interface Mystery {
  names: string[];
  attrs: Attr[];
  /** profiles[s][a] = value index of attribute a for suspect s */
  profiles: number[][];
  culprit: number;
  clues: Clue[];
}

export const fits = (profile: number[], c: Clue) => (profile[c.attr] === c.value) === c.positive;

/** Brute force: which suspects match every clue? */
export const matching = (m: Mystery) => m.profiles.map((_, i) => i).filter((i) => m.clues.every((c) => fits(m.profiles[i], c)));

export function buildMystery(d: Difficulty, rng: Rng): Mystery {
  const nSuspects = byLevel(d, 3, 4, 5);
  const nAttrs = byLevel(d, 2, 3, 4);
  const minClues = byLevel(d, 2, 3, 4);
  const names = sample(rng, NAMES, nSuspects);
  const attrs = sample(rng, ATTRS, nAttrs);

  // Distinct profiles, so the culprit can always be singled out.
  let profiles: number[][] = [];
  for (let tries = 0; tries < 50; tries++) {
    profiles = names.map(() => attrs.map((a) => Math.floor(rng() * a.values.length)));
    if (new Set(profiles.map((p) => p.join())).size === nSuspects) break;
  }
  // Safety net: make profiles distinct by construction if the random ones clash.
  if (new Set(profiles.map((p) => p.join())).size !== nSuspects) profiles = names.map((_, i) => attrs.map((_a, ai) => Math.floor(i / 4 ** ai) % 4));

  const culprit = Math.floor(rng() * nSuspects);
  const cp = profiles[culprit];

  // Every true clue we could give.
  const all: Clue[] = [];
  attrs.forEach((a, ai) => {
    a.values.forEach((_, vi) => {
      if (vi === cp[ai]) all.push({ text: '', attr: ai, value: vi, positive: true });
      else all.push({ text: '', attr: ai, value: vi, positive: false });
    });
  });

  const preferPositive = d === 1 ? 0.8 : d === 2 ? 0.45 : 0.15;
  const clues: Clue[] = [];
  let left = profiles.map((_, i) => i);
  for (let guard = 0; left.length > 1 && guard < 40; guard++) {
    const useful = all.filter((c) => !clues.includes(c) && left.some((i) => !fits(profiles[i], c)));
    const removes = (c: Clue) => left.filter((i) => !fits(profiles[i], c)).length;
    // Don't finish too early: prefer clues that leave at least 2 suspects until we have enough clues.
    const needMore = clues.length + 1 < minClues;
    let pool = needMore ? useful.filter((c) => removes(c) < left.length - 1) : useful;
    if (!pool.length) pool = useful;
    // Hard: avoid a single clue that removes everybody else at once (unless nothing else works).
    if (d === 3) {
      const gentle = pool.filter((c) => removes(c) < left.length - 1 || left.length <= 2);
      if (gentle.length) pool = gentle;
    }
    const wantPositive = rng() < preferPositive;
    const typed = pool.filter((c) => c.positive === wantPositive);
    const c = pick(rng, typed.length ? typed : pool);
    clues.push(c);
    left = left.filter((i) => fits(profiles[i], c));
  }

  for (const c of clues) {
    const a = attrs[c.attr];
    c.text = pick(rng, c.positive ? a.pos : a.neg)(a.values[c.value]);
  }
  const m: Mystery = { names, attrs, profiles, culprit, clues: d === 3 ? shuffle(rng, clues) : clues };
  const fit = matching(m);
  if (fit.length !== 1 || fit[0] !== culprit) throw new Error('detective: clues do not single out the culprit');
  return m;
}

const EXPLAIN = [
  'Explain to a grown-up how you crossed out each suspect.',
  'Which clue was the most useful? Why?',
  'Make up your own mystery with three toys as suspects. Can someone solve it?',
];

export const detective: PuzzleGenerator = (difficulty: Difficulty, rng: Rng) => {
  const m = buildMystery(difficulty, rng);
  const story = pick(rng, MYSTERIES);
  const profileLine = (s: number) => `• ${m.names[s]}: ${m.attrs.map((a, ai) => a.show(a.values[m.profiles[s][ai]])).join(', ')}`;
  const prompt =
    `${story.what} Detective, here are the suspects:\n` +
    m.names.map((_, s) => profileLine(s)).join('\n') +
    `\nRead the clues. Who did it?`;

  // Walk through the elimination, clue by clue.
  let left = m.names.map((_, i) => i);
  const steps: string[] = [];
  const firstStepOut: string[] = [];
  m.clues.forEach((c, ci) => {
    const out = left.filter((i) => !fits(m.profiles[i], c));
    if (out.length) {
      const reasons = out.map((i) => {
        const a = m.attrs[c.attr];
        return `${m.names[i]} (${a.show(a.values[m.profiles[i][c.attr]])})`;
      });
      steps.push(`Clue ${ci + 1} rules out ${listJoin(reasons)}.`);
      if (!firstStepOut.length) firstStepOut.push(`Clue ${ci + 1} already rules out ${listJoin(out.map((i) => m.names[i]))}.`);
    } else {
      steps.push(`Clue ${ci + 1} doesn’t rule out anyone new.`);
    }
    left = left.filter((i) => fits(m.profiles[i], c));
  });
  const culprit = m.names[m.culprit];

  return finish({
    category: 'detective',
    difficulty,
    title: `${pick(rng, ['The Case of the', 'The Mystery of the', 'Who Did It?'])} ${story.emoji}`,
    prompt,
    clues: m.clues.map((c) => c.text),
    picture: `🕵️ ${m.names.map(() => '🧑').join('')}`,
    kind: 'choice',
    options: m.names,
    answer: m.culprit,
    hints: [
      'Take ONE clue at a time. Cross out every suspect who does NOT match it.',
      `${firstStepOut[0] ?? 'Start with clue 1.'} Who is still left?`,
      ...(difficulty > 1 ? ['Careful with NOT clues: they cross out the people who DO have that thing.'] : []),
    ],
    explanation: `${steps.join(' ')} Only ${culprit} matches every clue, so ${culprit} did it! 🔍`,
    explainPrompt: maybeExplain(rng, EXPLAIN),
  });
};
