/**
 * Small helpers shared by every Thinking Lab generator.
 *
 * Every generator is a PURE function of (difficulty, rng): it must only use the
 * `rng` it is given (never Math.random), so the same seed always rebuilds the
 * same puzzle. That is what makes daily challenges and "try again" work.
 */
import type { Difficulty, LabCategory, Puzzle, Rng } from '../types';

/** Whole number from min to max (both included). */
export function int(rng: Rng, min: number, max: number): number {
  return min + Math.floor(rng() * (max - min + 1));
}

/** One random element. */
export function pick<T>(rng: Rng, arr: readonly T[]): T {
  return arr[Math.floor(rng() * arr.length)];
}

/** A shuffled copy (Fisher–Yates). */
export function shuffle<T>(rng: Rng, arr: readonly T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}

/** n different random elements. */
export function sample<T>(rng: Rng, arr: readonly T[], n: number): T[] {
  return shuffle(rng, arr).slice(0, n);
}

/** True with probability p. */
export function chance(rng: Rng, p: number): boolean {
  return rng() < p;
}

/** Pick the value that belongs to a difficulty. */
export function byLevel<T>(d: Difficulty, easy: T, medium: T, hard: T): T {
  return d === 1 ? easy : d === 2 ? medium : hard;
}

/** Short, stable (FNV-1a) hash of a string, in base 36. */
export function hash(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

/** `${category}-${difficulty}-${hash of the content}` – stable for the same seed. */
export function makeId(category: LabCategory, difficulty: Difficulty, content: unknown): string {
  return `${category}-${difficulty}-${hash(JSON.stringify(content))}`;
}

export type PuzzleDraft = Omit<Puzzle, 'id'>;

/** Adds the stable id. */
export function finish(draft: PuzzleDraft): Puzzle {
  const content = [
    draft.title,
    draft.prompt,
    draft.clues,
    draft.code,
    draft.picture,
    draft.options,
    draft.answer,
    draft.items,
    draft.sudoku?.givens,
    draft.maze,
    draft.memory,
    draft.spot,
  ];
  const puzzle: Puzzle = { id: makeId(draft.category, draft.difficulty, content), ...draft };
  // Drop optional fields that were left undefined, so puzzles stay tidy plain data.
  const bag = puzzle as unknown as Record<string, unknown>;
  for (const key of Object.keys(bag)) if (bag[key] === undefined) delete bag[key];
  return puzzle;
}

/**
 * Build shuffled multiple-choice options. Duplicates (and copies of the right
 * answer) are dropped so every option is a unique string.
 */
export function choices(rng: Rng, correct: string, wrong: readonly string[]): { options: string[]; answer: number } {
  const unique: string[] = [];
  for (const w of wrong) if (w !== correct && !unique.includes(w)) unique.push(w);
  const options = shuffle(rng, [correct, ...unique]);
  return { options, answer: options.indexOf(correct) };
}

/** On roughly a third of puzzles, ask the child to explain their thinking. */
export function maybeExplain(rng: Rng, prompts: readonly string[]): string | undefined {
  const roll = rng();
  const which = pick(rng, prompts);
  return roll < 0.34 ? which : undefined;
}

/** "a, b and c" */
export function listJoin(items: readonly string[], last = 'and'): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} ${last} ${items[items.length - 1]}`;
}

/** "1 apple" / "3 apples" (simple English plurals only). */
export function plural(n: number, one: string, many = `${one}s`): string {
  return `${n} ${n === 1 ? one : many}`;
}

export const ORDINAL = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];

export function capital(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Children's first names used across generators. */
export const NAMES = [
  'Mia', 'Leo', 'Sam', 'Zara', 'Omar', 'Ruby', 'Finn', 'Aisha', 'Jack', 'Priya', 'Theo', 'Lily',
  'Noah', 'Ella', 'Ben', 'Yusuf', 'Ivy', 'Max', 'Nina', 'Kofi', 'Rosa', 'Arlo', 'Hana', 'Eli',
];

/** Generic explain prompts that suit any puzzle. */
export const GENERIC_EXPLAIN = [
  'Explain how you worked it out, as if you were teaching a friend.',
  'What was the very first thing you noticed? Tell someone in your own words.',
  'How could you check that your answer is right?',
];
