/**
 * DEDUCTION – "who has what?" logic grids and treasure-box sign puzzles.
 * Logic grids: we pick a secret answer, then add true clues until exactly ONE arrangement
 * fits (checked by trying every possible arrangement), and remove clues that aren't needed.
 * Easy: 3 children × 3 things, may include one "X has the Y" clue.
 * Medium: 4 × 4 (at most one "has" clue), or 3 treasure boxes where only one sign is true.
 * Hard: 4 × 4 with only "not" clues, 3 children × 2 kinds of things (pets AND snacks),
 *       or 4 treasure boxes where one sign is true / one sign is false.
 */
import type { Difficulty, PuzzleGenerator, Rng } from '../types';
import type { PuzzleDraft } from './helpers';
import { NAMES, choices, finish, listJoin, maybeExplain, pick, sample, shuffle } from './helpers';

interface Item {
  w: string;
  e: string;
}

interface Category {
  intro: string; // "Each child has a different pet."
  items: Item[];
  has: (n: string, i: string) => string;
  not: (n: string, i: string) => string;
  alt: (n: string, i: string) => string;
  who: (i: string) => string;
  what: (n: string) => string;
}

const CATS: Category[] = [
  {
    intro: 'Each child has a different pet.',
    items: [
      { w: 'dog', e: '🐶' },
      { w: 'cat', e: '🐱' },
      { w: 'fish', e: '🐟' },
      { w: 'rabbit', e: '🐰' },
      { w: 'parrot', e: '🦜' },
      { w: 'tortoise', e: '🐢' },
    ],
    has: (n, i) => `${n} owns the ${i}.`,
    not: (n, i) => `${n} does not own the ${i}.`,
    alt: (n, i) => `The ${i}'s owner is not ${n}.`,
    who: (i) => `Who owns the ${i}?`,
    what: (n) => `Which pet does ${n} own?`,
  },
  {
    intro: 'Each child chose a different snack.',
    items: [
      { w: 'apple', e: '🍎' },
      { w: 'banana', e: '🍌' },
      { w: 'grapes', e: '🍇' },
      { w: 'cheese', e: '🧀' },
      { w: 'cookie', e: '🍪' },
      { w: 'carrot', e: '🥕' },
    ],
    has: (n, i) => `${n} chose the ${i}.`,
    not: (n, i) => `${n} did not choose the ${i}.`,
    alt: (n, i) => `The person who chose the ${i} is not ${n}.`,
    who: (i) => `Who chose the ${i}?`,
    what: (n) => `Which snack did ${n} choose?`,
  },
  {
    intro: 'Each child plays a different sport.',
    items: [
      { w: 'football', e: '⚽' },
      { w: 'basketball', e: '🏀' },
      { w: 'tennis', e: '🎾' },
      { w: 'swimming', e: '🏊' },
      { w: 'cycling', e: '🚴' },
    ],
    has: (n, i) => `${n} does ${i}.`,
    not: (n, i) => `${n} does not do ${i}.`,
    alt: (n, i) => `The child who does ${i} is not ${n}.`,
    who: (i) => `Who does ${i}?`,
    what: (n) => `Which sport does ${n} do?`,
  },
  {
    intro: 'Each child plays a different instrument in the school band.',
    items: [
      { w: 'drum', e: '🥁' },
      { w: 'guitar', e: '🎸' },
      { w: 'piano', e: '🎹' },
      { w: 'trumpet', e: '🎺' },
      { w: 'violin', e: '🎻' },
    ],
    has: (n, i) => `${n} plays the ${i}.`,
    not: (n, i) => `${n} does not play the ${i}.`,
    alt: (n, i) => `The ${i} player is not ${n}.`,
    who: (i) => `Who plays the ${i}?`,
    what: (n) => `Which instrument does ${n} play?`,
  },
  {
    intro: 'Each child has a different favourite colour.',
    items: [
      { w: 'red', e: '🔴' },
      { w: 'blue', e: '🔵' },
      { w: 'green', e: '🟢' },
      { w: 'yellow', e: '🟡' },
      { w: 'purple', e: '🟣' },
    ],
    has: (n, i) => `${n}'s favourite colour is ${i}.`,
    not: (n, i) => `${n}'s favourite colour is not ${i}.`,
    alt: (n, i) => `The child who loves ${i} is not ${n}.`,
    who: (i) => `Whose favourite colour is ${i}?`,
    what: (n) => `What is ${n}'s favourite colour?`,
  },
  {
    intro: 'Each child brought a different toy to the park.',
    items: [
      { w: 'kite', e: '🪁' },
      { w: 'yo-yo', e: '🪀' },
      { w: 'teddy', e: '🧸' },
      { w: 'ball', e: '⚽' },
      { w: 'puzzle', e: '🧩' },
    ],
    has: (n, i) => `${n} brought the ${i}.`,
    not: (n, i) => `${n} did not bring the ${i}.`,
    alt: (n, i) => `The child with the ${i} is not ${n}.`,
    who: (i) => `Who brought the ${i}?`,
    what: (n) => `Which toy did ${n} bring?`,
  },
];

const label = (it: Item) => `${it.e} ${it.w}`;

/** All permutations of 0..n-1. */
export function permutations(n: number): number[][] {
  if (n === 1) return [[0]];
  const out: number[][] = [];
  for (const p of permutations(n - 1)) for (let i = 0; i <= p.length; i++) out.push([...p.slice(0, i), n - 1, ...p.slice(i)]);
  return out;
}

// ---------------------------------------------------------------------------
// One-category grid
// ---------------------------------------------------------------------------

export interface GridClue {
  p: number;
  i: number;
  positive: boolean;
}

export interface Grid {
  n: number;
  solution: number[]; // solution[person] = item
  clues: GridClue[];
}

const clueFits = (assign: number[], c: GridClue) => (assign[c.p] === c.i) === c.positive;

/** Brute force: how many arrangements fit every clue? */
export const countGrid = (g: Grid) => permutations(g.n).filter((a) => g.clues.every((c) => clueFits(a, c))).length;

/**
 * Reasoning a child can do: apply clues, then repeatedly use
 * "this person has only one thing left" and "only one person can have this thing".
 * Returns the order in which people were worked out (with a reason), or null if it gets stuck.
 */
export function propagate(n: number, clues: GridClue[]): { order: { p: number; i: number; how: 'clue' | 'onlyThing' | 'onlyPerson' }[] } | null {
  const poss = Array.from({ length: n }, () => new Array<boolean>(n).fill(true));
  const known = new Array<number>(n).fill(-1);
  const order: { p: number; i: number; how: 'clue' | 'onlyThing' | 'onlyPerson' }[] = [];
  const fix = (p: number, i: number, how: 'clue' | 'onlyThing' | 'onlyPerson') => {
    for (let j = 0; j < n; j++) if (j !== i) poss[p][j] = false;
    for (let q = 0; q < n; q++) if (q !== p) poss[q][i] = false;
    if (known[p] === -1) {
      known[p] = i;
      order.push({ p, i, how });
    }
  };
  for (const c of clues) if (c.positive) fix(c.p, c.i, 'clue');
  for (const c of clues) if (!c.positive) poss[c.p][c.i] = false;
  let changed = true;
  while (changed) {
    changed = false;
    for (let p = 0; p < n; p++) {
      if (known[p] !== -1) continue;
      const left = poss[p].map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
      if (left.length === 0) return null;
      if (left.length === 1) {
        fix(p, left[0], 'onlyThing');
        changed = true;
      }
    }
    for (let i = 0; i < n; i++) {
      const who = poss.map((row, p) => (row[i] ? p : -1)).filter((p) => p >= 0);
      if (who.length === 1 && known[who[0]] === -1) {
        fix(who[0], i, 'onlyPerson');
        changed = true;
      }
    }
  }
  return known.every((k) => k >= 0) ? { order } : null;
}

export function buildGrid(n: number, maxPositive: number, rng: Rng): Grid {
  const solution = shuffle(
    rng,
    Array.from({ length: n }, (_, i) => i),
  );
  const candidates: GridClue[] = [];
  for (let p = 0; p < n; p++) for (let i = 0; i < n; i++) candidates.push({ p, i, positive: solution[p] === i });
  const pool = shuffle(rng, candidates);
  const clues: GridClue[] = [];
  let positives = 0;
  let state = JSON.stringify(stateOf(n, clues));
  for (const c of pool) {
    if (propagate(n, clues)) break;
    if (c.positive && positives >= maxPositive) continue;
    const next = JSON.stringify(stateOf(n, [...clues, c]));
    if (next === state) continue; // adds nothing new
    clues.push(c);
    if (c.positive) positives++;
    state = next;
  }
  // Remove clues that aren't needed (try in random order).
  for (const c of shuffle(rng, clues.slice())) {
    const without = clues.filter((x) => x !== c);
    if (propagate(n, without)) clues.splice(clues.indexOf(c), 1);
  }
  const g: Grid = { n, solution, clues: shuffle(rng, clues) };
  if (countGrid(g) !== 1) throw new Error('deduction: grid is not unique');
  return g;
}

/** Possibility table after simple reasoning – used to know whether a clue adds anything. */
function stateOf(n: number, clues: GridClue[]): boolean[][] {
  const poss = Array.from({ length: n }, () => new Array<boolean>(n).fill(true));
  for (const c of clues) {
    if (c.positive) {
      for (let j = 0; j < n; j++) if (j !== c.i) poss[c.p][j] = false;
      for (let q = 0; q < n; q++) if (q !== c.p) poss[q][c.i] = false;
    } else poss[c.p][c.i] = false;
  }
  return poss;
}

function gridPuzzle(d: Difficulty, rng: Rng): PuzzleDraft {
  const n = d === 1 ? 3 : 4;
  const cat = pick(rng, CATS);
  const names = sample(rng, NAMES, n);
  const items = sample(rng, cat.items, n);
  const g = buildGrid(n, d === 1 ? 1 : d === 2 ? 1 : 0, rng);
  const clueText = g.clues.map((c) =>
    c.positive ? cat.has(names[c.p], label(items[c.i])) : d > 1 && rng() < 0.4 ? cat.alt(names[c.p], label(items[c.i])) : cat.not(names[c.p], label(items[c.i])),
  );
  // Ask about someone who is NOT given away directly by a "has" clue.
  const direct = new Set(g.clues.filter((c) => c.positive).map((c) => c.p));
  const askable = names.map((_, p) => p).filter((p) => !direct.has(p));
  const p = pick(rng, askable.length ? askable : names.map((_, q) => q));
  const askWho = rng() < 0.5;
  const answerItem = items[g.solution[p]];
  let question: string;
  let options: string[];
  let answer: number;
  if (askWho) {
    question = cat.who(label(answerItem));
    ({ options, answer } = choices(
      rng,
      names[p],
      names.filter((_, q) => q !== p),
    ));
  } else {
    question = cat.what(names[p]);
    ({ options, answer } = choices(
      rng,
      label(answerItem),
      items.filter((it) => it !== answerItem).map(label),
    ));
  }
  const steps = propagate(n, g.clues)!.order.map(({ p: q, i, how }) =>
    how === 'clue'
      ? `A clue tells us straight away: ${cat.has(names[q], label(items[i]))}`
      : how === 'onlyThing'
        ? `${names[q]} has only one choice left that isn't crossed out: ${label(items[i])}.`
        : `Only ${names[q]} can still have ${label(items[i])}.`,
  );
  const table = names.map((nm, q) => `${nm} – ${label(items[g.solution[q]])}`).join(', ');
  return {
    category: 'deduction',
    difficulty: d,
    title: pick(rng, ['Who Has What?', 'Logic Grid', 'Clue Grid', 'Think It Through']),
    prompt: `${cat.intro} The children are ${names.join(', ')}. The things are ${items.map(label).join(', ')}.\nUse the clues to work it out. ${question}`,
    clues: clueText,
    picture: items.map((it) => it.e).join(' '),
    kind: 'choice',
    options,
    answer,
    hints: [
      `Draw a grid: names down the side, things along the top. Put ✗ in every box a clue rules out.`,
      `When a row has only ONE box without a ✗, that must be the answer for that person. It also means nobody else can have that thing!`,
      ...(d > 1 ? ['"The person with the … is not …" is just another way of saying "… does not have the …".'] : []),
    ],
    explanation: `First cross out everything the clues rule out. ${steps.join(' ')} So: ${table}. There is only one way that fits every clue. 🧠`,
  };
}

// ---------------------------------------------------------------------------
// Two categories: pets AND snacks (hard)
// ---------------------------------------------------------------------------

export interface Grid2Clue {
  kind: 'PA' | 'PS' | 'AS';
  x: number;
  y: number;
  positive: boolean;
}

export interface Grid2 {
  pets: number[]; // pets[person]
  snacks: number[]; // snacks[person]
  clues: Grid2Clue[];
}

const fits2 = (pets: number[], snacks: number[], c: Grid2Clue) => {
  const truth = c.kind === 'PA' ? pets[c.x] === c.y : c.kind === 'PS' ? snacks[c.x] === c.y : snacks[pets.indexOf(c.x)] === c.y;
  return truth === c.positive;
};

export function countGrid2(clues: Grid2Clue[]): number {
  let count = 0;
  for (const a of permutations(3)) for (const s of permutations(3)) if (clues.every((c) => fits2(a, s, c))) count++;
  return count;
}

export function buildGrid2(rng: Rng): Grid2 {
  const pets = shuffle(rng, [0, 1, 2]);
  const snacks = shuffle(rng, [0, 1, 2]);
  const all: Grid2Clue[] = [];
  for (let x = 0; x < 3; x++)
    for (let y = 0; y < 3; y++) {
      all.push({ kind: 'PA', x, y, positive: pets[x] === y });
      all.push({ kind: 'PS', x, y, positive: snacks[x] === y });
      all.push({ kind: 'AS', x, y, positive: snacks[pets.indexOf(x)] === y });
    }
  // Prefer "not" clues and pet–snack links: they make the child combine facts.
  const ordered = shuffle(rng, all).sort((a, b) => Number(a.positive && a.kind !== 'AS') - Number(b.positive && b.kind !== 'AS'));
  const clues: Grid2Clue[] = [];
  let count = 36;
  for (const c of ordered) {
    if (count === 1) break;
    const next = countGrid2([...clues, c]);
    if (next < count) {
      clues.push(c);
      count = next;
    }
  }
  for (const c of shuffle(rng, clues.slice())) {
    const without = clues.filter((x) => x !== c);
    if (countGrid2(without) === 1) clues.splice(clues.indexOf(c), 1);
  }
  if (countGrid2(clues) !== 1) throw new Error('deduction: two-category grid is not unique');
  return { pets, snacks, clues: shuffle(rng, clues) };
}

const PETS: Item[] = CATS[0].items;
const SNACKS: Item[] = CATS[1].items;

function twoCategoryPuzzle(d: Difficulty, rng: Rng): PuzzleDraft {
  const names = sample(rng, NAMES, 3);
  const pets = sample(rng, PETS, 3);
  const snacks = sample(rng, SNACKS, 3);
  const g = buildGrid2(rng);
  const text = (c: Grid2Clue) => {
    if (c.kind === 'PA') return c.positive ? `${names[c.x]} owns the ${label(pets[c.y])}.` : `${names[c.x]} does not own the ${label(pets[c.y])}.`;
    if (c.kind === 'PS') return c.positive ? `${names[c.x]} chose the ${label(snacks[c.y])}.` : `${names[c.x]} did not choose the ${label(snacks[c.y])}.`;
    return c.positive ? `The ${pets[c.x].w}'s owner chose the ${label(snacks[c.y])}.` : `The ${pets[c.x].w}'s owner did not choose the ${label(snacks[c.y])}.`;
  };
  const q = pick(rng, ['snackOfPet', 'ownerOfPet', 'petOf'] as const);
  let question: string;
  let correct: string;
  let wrong: string[];
  const pIdx = Math.floor(rng() * 3);
  if (q === 'snackOfPet') {
    const pet = g.pets[pIdx];
    question = `Which snack did the ${pets[pet].w}'s owner choose?`;
    correct = label(snacks[g.snacks[pIdx]]);
    wrong = snacks.filter((_, k) => k !== g.snacks[pIdx]).map(label);
  } else if (q === 'ownerOfPet') {
    question = `Who owns the ${label(pets[g.pets[pIdx]])}?`;
    correct = names[pIdx];
    wrong = names.filter((_, k) => k !== pIdx);
  } else {
    question = `Which pet does ${names[pIdx]} own?`;
    correct = label(pets[g.pets[pIdx]]);
    wrong = pets.filter((_, k) => k !== g.pets[pIdx]).map(label);
  }
  const { options, answer } = choices(rng, correct, wrong);
  const table = names.map((nm, k) => `${nm} – ${label(pets[g.pets[k]])} and ${label(snacks[g.snacks[k]])}`).join('; ');
  return {
    category: 'deduction',
    difficulty: d,
    title: 'Double Logic Grid',
    prompt: `${names.join(', ')} each own a different pet (${pets.map(label).join(', ')}) and each chose a different snack (${snacks.map(label).join(', ')}).\nUse the clues to work it out. ${question}`,
    clues: g.clues.map(text),
    picture: `${pets.map((p) => p.e).join('')} ${snacks.map((s) => s.e).join('')}`,
    kind: 'choice',
    options,
    answer,
    hints: [
      'Make two grids: names × pets, and names × snacks. Fill in what the clues say about each person first.',
      'A clue like "the dog\'s owner chose the apple" links the two grids: once you know who owns the dog, you know who chose the apple too!',
    ],
    explanation: `Only one arrangement fits every clue: ${table}. Try changing anything and at least one clue breaks. 🧠`,
  };
}

// ---------------------------------------------------------------------------
// Treasure boxes: only one sign is true (or only one is false)
// ---------------------------------------------------------------------------

export interface BoxSign {
  text: string;
  test: (t: number) => boolean; // t = 0-based treasure box
}

export function buildBoxes(nBoxes: number, rule: 'oneTrue' | 'oneFalse', rng: Rng): { signs: BoxSign[]; treasure: number } {
  const want = rule === 'oneTrue' ? 1 : nBoxes - 1;
  for (let tries = 0; tries < 3000; tries++) {
    const signs: BoxSign[] = [];
    for (let k = 0; k < nBoxes; k++) {
      const j = Math.floor(rng() * nBoxes);
      const kind = Math.floor(rng() * 4);
      if (kind === 0) signs.push({ text: 'The treasure is in this box.', test: (t) => t === k });
      else if (kind === 1) signs.push({ text: 'The treasure is NOT in this box.', test: (t) => t !== k });
      else if (kind === 2 && j !== k) signs.push({ text: `The treasure is in box ${j + 1}.`, test: (t) => t === j });
      else signs.push({ text: `The treasure is NOT in box ${(j === k ? (k + 1) % nBoxes : j) + 1}.`, test: (t) => t !== (j === k ? (k + 1) % nBoxes : j) });
    }
    const fitting = Array.from({ length: nBoxes }, (_, t) => t).filter((t) => signs.filter((s) => s.test(t)).length === want);
    if (fitting.length === 1 && new Set(signs.map((s) => s.text)).size > 1) return { signs, treasure: fitting[0] };
  }
  throw new Error('deduction: could not build a treasure-box puzzle');
}

function boxPuzzle(d: Difficulty, rng: Rng): PuzzleDraft {
  const nBoxes = d === 3 ? 4 : 3;
  const rule = d === 3 && rng() < 0.5 ? 'oneFalse' : 'oneTrue';
  const { signs, treasure } = buildBoxes(nBoxes, rule, rng);
  const ruleText = rule === 'oneTrue' ? 'ONLY ONE sign is telling the truth' : 'ONLY ONE sign is telling a fib (all the others are true)';
  const prize = pick(rng, ['💎 diamond', '👑 crown', '🪙 gold coins', '🍫 giant chocolate bar', '🧸 golden teddy']);
  const boxes = Array.from({ length: nBoxes }, (_, k) => `Box ${k + 1}`);
  const checks = boxes.map((b, t) => {
    const trues = signs.map((s, k) => (s.test(t) ? k + 1 : 0)).filter(Boolean);
    const ok = t === treasure;
    const which = trues.length === 0 ? 'no sign is true' : trues.length === 1 ? `only sign ${trues[0]} is true` : `signs ${listJoin(trues.map(String))} are true`;
    return `If it were in ${b}: ${which} (${trues.length} true, ${nBoxes - trues.length} fib${nBoxes - trues.length === 1 ? '' : 's'}) ${ok ? '✔' : '✗'}.`;
  });
  const wrongBox = pick(
    rng,
    boxes.map((_, k) => k).filter((k) => k !== treasure),
  );
  return {
    category: 'deduction',
    difficulty: d,
    title: pick(rng, ['Treasure Boxes', 'Which Box?', 'Truth or Fib?']),
    prompt: `One of these ${nBoxes} boxes hides the ${prize}. Each box has a sign, but ${ruleText}! Which box has the treasure?`,
    clues: signs.map((s, k) => `Sign on box ${k + 1}: "${s.text}"`),
    picture: boxes.map(() => '📦').join(' '),
    kind: 'choice',
    options: boxes,
    answer: treasure,
    hints: [
      'Try one box at a time. Pretend the treasure is in it, then check every sign: true or false?',
      `Pretend the treasure is in box ${wrongBox + 1}. How many signs would be true? Does that match the rule?`,
    ],
    explanation: `${checks.join(' ')} Only ${boxes[treasure]} matches the rule (${rule === 'oneTrue' ? 'exactly one true sign' : 'exactly one fib'}), so the treasure is there! 🎉`,
  };
}

const EXPLAIN = [
  'Explain which clue you used first, and why it was a good place to start.',
  'Tell a grown-up how you crossed things out until only one answer was left.',
  'Make up a "who has what?" puzzle about your family for someone else to solve.',
];

export const deduction: PuzzleGenerator = (difficulty: Difficulty, rng: Rng) => {
  const makers =
    difficulty === 1 ? [gridPuzzle] : difficulty === 2 ? [gridPuzzle, gridPuzzle, boxPuzzle] : [gridPuzzle, twoCategoryPuzzle, boxPuzzle];
  const draft = pick(rng, makers)(difficulty, rng);
  draft.explainPrompt = maybeExplain(rng, EXPLAIN);
  return finish(draft);
};
