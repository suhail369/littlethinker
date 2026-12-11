import { generators } from '../content/lab';
import type { Difficulty, LabCategory, Puzzle } from '../content/types';
import { freshRng, seeded } from './rng';

/** A new puzzle, avoiding ones seen recently in this session. */
const recent: string[] = [];
export function newPuzzle(cat: LabCategory, d: Difficulty): Puzzle {
  let p = generators[cat](d, freshRng());
  for (let tries = 0; tries < 6 && recent.includes(p.id); tries++) p = generators[cat](d, freshRng());
  recent.push(p.id);
  if (recent.length > 60) recent.shift();
  return p;
}

/** Deterministic puzzle for a key (daily challenges). */
export function seededPuzzle(cat: LabCategory, d: Difficulty, key: string): Puzzle {
  return generators[cat](d, seeded(key));
}

export function suggestedDifficulty(rating: number | undefined, age: number): Difficulty {
  const base = rating ?? (age >= 13 ? 1.4 : 1);
  return Math.max(1, Math.min(3, Math.round(base))) as Difficulty;
}
