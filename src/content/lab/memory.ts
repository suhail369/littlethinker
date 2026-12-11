/**
 * MEMORY – watch, remember, repeat.
 * sequence mode: pictures light up one by one; tap them in the same order.
 *   Easy 3–4 items from 4 pictures (800 ms each), medium 5–6 from 5 (650 ms), hard 7–8 from 6 (500 ms).
 * grid mode: stars flash on a grid; tap where they were.
 *   Easy 3×3 with 3 stars (3 s), medium 4×4 with 5 stars (3.5 s), hard 5×5 with 7 stars (4 s).
 */
import type { Difficulty, MemoryData, PuzzleGenerator, Rng } from '../types';
import { byLevel, finish, int, maybeExplain, pick, sample } from './helpers';

const SYMBOLS: { e: string; w: string }[] = [
  { e: '🍎', w: 'apple' },
  { e: '🐶', w: 'dog' },
  { e: '⭐', w: 'star' },
  { e: '🚗', w: 'car' },
  { e: '🎈', w: 'balloon' },
  { e: '🌙', w: 'moon' },
  { e: '🐱', w: 'cat' },
  { e: '🌸', w: 'flower' },
  { e: '⚽', w: 'ball' },
  { e: '🍌', w: 'banana' },
  { e: '🐟', w: 'fish' },
  { e: '🎵', w: 'music' },
  { e: '🚀', w: 'rocket' },
  { e: '🍦', w: 'ice cream' },
];

const SEQ_EXPLAIN = [
  'What trick did you use to remember the order? Tell a grown-up.',
  'Could you make a little story with the pictures to remember them? Try it and tell someone!',
  'Why is it easier to remember things in small groups?',
];

const GRID_EXPLAIN = [
  'Did the stars make a shape? Explain how that helped you remember.',
  'What trick did you use to remember where the stars were?',
  'Which star was the hardest to remember, and why?',
];

function sequenceMode(d: Difficulty, rng: Rng) {
  const paletteSize = byLevel(d, 4, 5, 6);
  const length = byLevel(d, int(rng, 3, 4), int(rng, 5, 6), int(rng, 7, 8));
  const palette = sample(rng, SYMBOLS, paletteSize);
  const sequence: number[] = [];
  while (sequence.length < length) {
    const i = Math.floor(rng() * paletteSize);
    const last = sequence[sequence.length - 1];
    const last2 = sequence[sequence.length - 2];
    if (d === 1 && i === last) continue; // easy: no repeats next to each other
    if (i === last && i === last2) continue; // never three in a row
    sequence.push(i);
  }
  const memory: MemoryData = { mode: 'sequence', symbols: palette.map((s) => s.e), sequence, showMs: byLevel(d, 800, 650, 500) };
  const names = sequence.map((i) => palette[i].w);
  const chunks: string[] = [];
  for (let i = 0; i < names.length; i += 3) chunks.push(names.slice(i, i + 3).join('–'));
  return finish({
    category: 'memory',
    difficulty: d,
    title: pick(rng, ['Copy Cat', 'Light-Up Memory', 'Beep Says', 'Remember the Order']),
    prompt: `${pick(rng, ['Watch carefully! 👀', 'Get ready… 👀', 'Eyes on the pictures! 👀'])} ${length} pictures will light up one at a time. Then tap them in the SAME order.`,
    picture: palette.map((s) => s.e).join(' '),
    kind: 'memory',
    memory,
    hints: [
      'Say each picture’s name out loud (or in your head) as it lights up.',
      length <= 4
        ? 'Make up a silly mini-story with the pictures as they light up. Stories are easier to remember than single things!'
        : `Split the list into small groups of 2 or 3, like a phone number. It is easier to remember ${Math.ceil(length / 3)} small groups than ${length} single things.`,
      `It starts with the ${names[0]}. What came after that?`,
    ],
    explanation:
      `The order was: ${sequence.map((i) => palette[i].e).join(' ➜ ')}. ` +
      `In small groups that is "${chunks.join(' … ')}". Saying names out loud and grouping them in chunks are real memory tricks. Computers remember lists in order too! 🧠`,
    explainPrompt: maybeExplain(rng, SEQ_EXPLAIN),
  });
}

function gridMode(d: Difficulty, rng: Rng) {
  const size = byLevel(d, 3, 4, 5);
  const stars = byLevel(d, 3, 5, 7);
  const cells = sample(
    rng,
    Array.from({ length: size * size }, (_, i) => i),
    stars,
  ).sort((a, b) => a - b);
  const memory: MemoryData = { mode: 'grid', symbols: ['⭐'], sequence: cells, gridSize: size, showMs: byLevel(d, 3000, 3500, 4000) };
  const perRow = Array.from({ length: size }, (_, r) => cells.filter((c) => Math.floor(c / size) === r).length);
  const rowWords = perRow.map((k, r) => `row ${r + 1}: ${k}`).join(', ');
  const where = cells.map((c) => `row ${Math.floor(c / size) + 1} column ${(c % size) + 1}`);
  return finish({
    category: 'memory',
    difficulty: d,
    title: pick(rng, ['Star Spotter', 'Where Were the Stars?', 'Twinkle Memory', 'Star Map']),
    prompt: `${stars} stars ⭐ will appear on a ${size}×${size} grid for a few seconds. When they hide, tap every square where a star was!`,
    picture: '⭐ '.repeat(stars).trim(),
    kind: 'memory',
    memory,
    hints: [
      'Look for a shape! Do the stars make a line, a corner, a triangle or a letter?',
      `Count the stars in each row, from the top: ${rowWords}.`,
    ],
    explanation:
      `The stars were at ${where.join('; ')}. ` +
      `Seeing a shape in the stars, or counting them row by row, turns lots of little things into one picture that is easier to remember. 🌟`,
    explainPrompt: maybeExplain(rng, GRID_EXPLAIN),
  });
}

export const memory: PuzzleGenerator = (difficulty: Difficulty, rng: Rng) =>
  rng() < 0.5 ? sequenceMode(difficulty, rng) : gridMode(difficulty, rng);
