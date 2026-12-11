/**
 * NUMBER PATTERNS – find the secret rule, then the missing number.
 * Easy: add / take away the same amount, counting in 2s 5s 10s, doubling.
 * Medium: bigger jumps, ×2 ×3 ×10, halving, square numbers, +a −b, growing jumps, a gap in the middle.
 * Hard: Fibonacci-style, two-step rules (×2 then +1), two patterns woven together, shrinking jumps.
 */
import type { Difficulty, PuzzleGenerator, Rng } from '../types';
import { finish, int, maybeExplain, pick } from './helpers';

interface Pattern {
  terms: number[];
  /** The rule in child words, e.g. "add 3 each time". */
  rule: string;
  /** Gentle first hint. */
  nudge: string;
  /** working[i] explains how terms[i] is made (working[0] is unused). */
  working: string[];
}

/** Build a pattern where each term comes from the one before. */
function stepPattern(start: number, len: number, next: (prev: number, i: number) => number, say: (prev: number, i: number, value: number) => string) {
  const terms = [start];
  const working = [''];
  for (let i = 1; i < len; i++) {
    const v = next(terms[i - 1], i);
    terms.push(v);
    working.push(say(terms[i - 1], i, v));
  }
  return { terms, working };
}

const addK = (rng: Rng, kMin: number, kMax: number, startMax: number, len: number): Pattern => {
  const k = int(rng, kMin, kMax);
  const start = int(rng, 1, startMax);
  const { terms, working } = stepPattern(start, len, (p) => p + k, (p, _i, v) => `${p} + ${k} = ${v}`);
  return { terms, working, rule: `add ${k} each time`, nudge: 'How much bigger is each number than the one before it?' };
};

const subK = (rng: Rng, kMin: number, kMax: number, len: number): Pattern => {
  const k = int(rng, kMin, kMax);
  const start = k * (len - 1) + int(rng, 0, 12);
  const { terms, working } = stepPattern(start, len, (p) => p - k, (p, _i, v) => `${p} − ${k} = ${v}`);
  return { terms, working, rule: `take away ${k} each time`, nudge: 'The numbers are getting smaller. How much smaller each time?' };
};

const skipCount = (rng: Rng, len: number): Pattern => {
  const k = pick(rng, [2, 5, 10]);
  const start = k * int(rng, 0, 4);
  const { terms, working } = stepPattern(start, len, (p) => p + k, (p, _i, v) => `${p} + ${k} = ${v}`);
  return { terms, working, rule: `count in ${k}s (add ${k} each time)`, nudge: `Say the numbers out loud. Do they sound like counting in jumps?` };
};

const multiply = (rng: Rng, k: number, startMax: number, len: number): Pattern => {
  const start = int(rng, 1, startMax);
  const word = k === 2 ? 'double the number (× 2) each time' : `multiply by ${k} each time`;
  const { terms, working } = stepPattern(start, len, (p) => p * k, (p, _i, v) => `${p} × ${k} = ${v}`);
  return {
    terms,
    working,
    rule: word,
    nudge: 'The jumps keep getting BIGGER. Is the number being doubled, or multiplied by something?',
  };
};

const halve = (rng: Rng, len: number): Pattern => {
  const end = int(rng, 1, 7);
  const start = end * 2 ** (len - 1);
  const { terms, working } = stepPattern(start, len, (p) => p / 2, (p, _i, v) => `half of ${p} is ${v}`);
  return { terms, working, rule: 'halve the number (÷ 2) each time', nudge: 'Each number is smaller. Is it half of the one before?' };
};

const squares = (rng: Rng, len: number): Pattern => {
  const first = int(rng, 1, 4);
  const terms: number[] = [];
  const working: string[] = [];
  for (let i = 0; i < len; i++) {
    const n = first + i;
    terms.push(n * n);
    working.push(`${n} × ${n} = ${n * n}`);
  }
  return {
    terms,
    working,
    rule: 'square numbers: 1 × 1, 2 × 2, 3 × 3 … (a number times itself)',
    nudge: 'Try multiplying a counting number by ITSELF. What is 2 × 2? 3 × 3?',
  };
};

const alternate = (rng: Rng, len: number): Pattern => {
  const a = int(rng, 3, 7);
  const b = int(rng, 1, a - 1);
  const start = int(rng, 2, 15);
  const { terms, working } = stepPattern(
    start,
    len,
    (p, i) => (i % 2 === 1 ? p + a : p - b),
    (p, i, v) => (i % 2 === 1 ? `${p} + ${a} = ${v}` : `${p} − ${b} = ${v}`),
  );
  return {
    terms,
    working,
    rule: `add ${a}, then take away ${b}, again and again`,
    nudge: 'The numbers go up, then down, then up… Look at the up-jumps and the down-jumps separately.',
  };
};

const growingJumps = (rng: Rng, len: number): Pattern => {
  const start = int(rng, 1, 10);
  const first = int(rng, 1, 3);
  const { terms, working } = stepPattern(
    start,
    len,
    (p, i) => p + first + i - 1,
    (p, i, v) => `${p} + ${first + i - 1} = ${v}`,
  );
  return {
    terms,
    working,
    rule: `the jump grows by 1 each time (+${first}, +${first + 1}, +${first + 2} …)`,
    nudge: 'Write down the jumps between the numbers. Do the JUMPS make a pattern?',
  };
};

const fibonacci = (rng: Rng, len: number): Pattern => {
  const a = int(rng, 1, 5);
  const b = int(rng, a, a + 4);
  const terms = [a, b];
  const working = ['', ''];
  for (let i = 2; i < len; i++) {
    terms.push(terms[i - 1] + terms[i - 2]);
    working.push(`${terms[i - 2]} + ${terms[i - 1]} = ${terms[i]}`);
  }
  return {
    terms,
    working,
    rule: 'add the two numbers before to make the next one',
    nudge: 'The jumps are not the same. Try adding two numbers that sit next to each other.',
  };
};

const twoStep = (rng: Rng, len: number): Pattern => {
  const kind = pick(rng, ['x2+1', 'x2-1', 'x3-1', 'x2+2', '+1x2'] as const);
  const start = int(rng, kind === 'x2-1' ? 2 : 1, 4);
  const ops: Record<typeof kind, [(p: number) => number, (p: number, v: number) => string, string]> = {
    'x2+1': [(p) => p * 2 + 1, (p, v) => `${p} × 2 = ${p * 2}, then + 1 = ${v}`, 'double it, then add 1'],
    'x2-1': [(p) => p * 2 - 1, (p, v) => `${p} × 2 = ${p * 2}, then − 1 = ${v}`, 'double it, then take away 1'],
    'x3-1': [(p) => p * 3 - 1, (p, v) => `${p} × 3 = ${p * 3}, then − 1 = ${v}`, 'multiply by 3, then take away 1'],
    'x2+2': [(p) => p * 2 + 2, (p, v) => `${p} × 2 = ${p * 2}, then + 2 = ${v}`, 'double it, then add 2'],
    '+1x2': [(p) => (p + 1) * 2, (p, v) => `${p} + 1 = ${p + 1}, then × 2 = ${v}`, 'add 1, then double it'],
  };
  const [f, say, rule] = ops[kind];
  const { terms, working } = stepPattern(start, len, (p) => f(p), (p, _i, v) => say(p, v));
  return {
    terms,
    working,
    rule: `two steps every time: ${rule}`,
    nudge: 'This rule has TWO steps. Each number is about double (or triple) the one before… but not exactly. What else happens?',
  };
};

const interleaved = (rng: Rng, len: number): Pattern => {
  const a0 = int(rng, 1, 6);
  const ka = int(rng, 1, 3);
  const b0 = int(rng, 10, 30);
  const kb = pick(rng, [5, 10, -1, -2]);
  const terms: number[] = [];
  const working: string[] = [];
  for (let i = 0; i < len; i++) {
    const j = Math.floor(i / 2);
    if (i % 2 === 0) {
      terms.push(a0 + j * ka);
      working.push(j === 0 ? '' : `${a0 + (j - 1) * ka} + ${ka} = ${a0 + j * ka}`);
    } else {
      terms.push(b0 + j * kb);
      working.push(j === 0 ? '' : `${b0 + (j - 1) * kb} ${kb > 0 ? '+' : '−'} ${Math.abs(kb)} = ${b0 + j * kb}`);
    }
  }
  const bWord = kb > 0 ? `add ${kb}` : `take away ${-kb}`;
  return {
    terms,
    working: working.map((w, i) => (w ? `${i % 2 === 0 ? 'small pattern' : 'big pattern'}: ${w}` : w)),
    rule: `two patterns take turns: the 1st, 3rd, 5th… numbers add ${ka}; the 2nd, 4th, 6th… numbers ${bWord}`,
    nudge: 'Cover every second number with your finger. Do the numbers that are left make a pattern on their own?',
  };
};

const shrinkingJumps = (rng: Rng, len: number): Pattern => {
  const start = int(rng, 40, 100);
  const first = int(rng, 1, 2);
  const { terms, working } = stepPattern(
    start,
    len,
    (p, i) => p - (first + i - 1),
    (p, i, v) => `${p} − ${first + i - 1} = ${v}`,
  );
  return {
    terms,
    working,
    rule: `take away a little more each time (−${first}, −${first + 1}, −${first + 2} …)`,
    nudge: 'The numbers go down, but by how much? Write the jumps underneath.',
  };
};

const triangular = (rng: Rng, len: number): Pattern => {
  const firstN = int(rng, 1, 3);
  const terms: number[] = [];
  const working: string[] = [];
  for (let i = 0; i < len; i++) {
    const n = firstN + i;
    terms.push((n * (n + 1)) / 2);
    working.push(i === 0 ? '' : `${terms[i - 1]} + ${n} = ${terms[i]}`);
  }
  return {
    terms,
    working,
    rule: 'triangle numbers: add 1 more than last time (like building a triangle of dots, one row longer each time)',
    nudge: 'Imagine stacking dots in a triangle: 1 dot, then a row of 2 underneath, then a row of 3… What are the jumps?',
  };
};

type Maker = (rng: Rng) => Pattern;

const EASY: Maker[] = [
  (r) => addK(r, 1, 5, 12, 6),
  (r) => addK(r, 2, 4, 20, 6),
  (r) => subK(r, 1, 4, 6),
  (r) => skipCount(r, 6),
  (r) => multiply(r, 2, 3, 5),
];

const MEDIUM: Maker[] = [
  (r) => addK(r, 6, 12, 30, 6),
  (r) => subK(r, 5, 9, 6),
  (r) => multiply(r, 2, 6, 6),
  (r) => multiply(r, 3, 3, 5),
  (r) => multiply(r, 10, 9, 4),
  (r) => halve(r, 5),
  (r) => squares(r, 5),
  (r) => alternate(r, 7),
  (r) => growingJumps(r, 6),
];

const HARD: Maker[] = [
  (r) => fibonacci(r, 7),
  (r) => twoStep(r, 5),
  (r) => interleaved(r, 7),
  (r) => shrinkingJumps(r, 6),
  (r) => triangular(r, 6),
  (r) => squares(r, 6),
  (r) => alternate(r, 8),
];

const FRAMES: ((seq: string) => string)[] = [
  (s) => `Look at these numbers: ${s}. What number comes next?`,
  (s) => `🐸 Freddy the frog hops along stones with these numbers: ${s}. Which number is on the next stone?`,
  (s) => `🤖 Beep is counting in a secret way: ${s}. What will Beep say next?`,
  (s) => `🏠 The houses on Pattern Street have these numbers: ${s}. What number is the next house?`,
  (s) => `🎈 Balloons float up in a line with these numbers: ${s}. What number is on the next balloon?`,
  (s) => `🚂 The carriages of the Number Train say: ${s}. What does the next carriage say?`,
];

const MIDDLE_FRAMES: ((seq: string) => string)[] = [
  (s) => `Oops! One number fell off the line: ${s}. Which number belongs where the ❓ is?`,
  (s) => `🧩 One stepping stone is missing: ${s}. What number goes on the missing stone?`,
  (s) => `🤖 Beep spilled juice on one number: ${s}. What was the number under the ❓?`,
];

const TITLES = ['Number Detective', 'What Comes Next?', 'Secret Number Rule', 'Pattern Hunter', 'Crack the Code'];

const EXPLAIN = [
  'Tell someone the secret rule you found, in your own words.',
  'How did you find the rule? Explain it like you are teaching a friend.',
  'How could you check your answer is right before you press the button?',
  'Make up your own number pattern with a secret rule. Can a grown-up guess it?',
];

export const numberPatterns: PuzzleGenerator = (difficulty: Difficulty, rng: Rng) => {
  const pool = difficulty === 1 ? EASY : difficulty === 2 ? MEDIUM : HARD;
  const pat = pick(rng, pool)(rng);
  const n = pat.terms.length;
  // Medium and hard sometimes hide a number in the middle instead of at the end.
  const middle = difficulty > 1 && rng() < 0.3;
  const hidden = middle ? int(rng, 2, n - 2) : n - 1;
  const shownTerms = middle ? pat.terms : pat.terms.slice(0, n - 1);
  const seq = [...shownTerms.map((t, i) => (i === hidden ? '❓' : String(t))), ...(middle ? [] : ['❓'])].join(', ');
  const answer = pat.terms[hidden];
  const prompt = middle ? pick(rng, MIDDLE_FRAMES)(seq) : pick(rng, FRAMES)(seq);

  // Hint 2: show the first change only (never the hidden one).
  const firstKnown = pat.working.findIndex((w, i) => i > 0 && w && i !== hidden && i - 1 !== hidden && i - 2 !== hidden);
  const peek = firstKnown > 0 ? pat.working[firstKnown] : '';
  const hints = [
    pat.nudge,
    peek ? `Here is one step of the rule: ${peek}. Does the same thing happen every time?` : `Write the numbers in a row and look at what happens between each pair.`,
    `The secret rule is: ${pat.rule}. Use it on the numbers next to the ❓.`,
  ];

  const workingShown = pat.working.filter(Boolean);
  const explanation =
    `The rule is: ${pat.rule}. ` +
    `Here is the working: ${workingShown.join('; ')}. ` +
    `So the number under the ❓ is ${answer}. 🎉`;

  return finish({
    category: 'number-patterns',
    difficulty,
    title: pick(rng, TITLES),
    prompt,
    picture: seq.split(', ').join('  '),
    kind: 'number',
    answer,
    hints,
    explanation,
    explainPrompt: maybeExplain(rng, EXPLAIN),
  });
};
