/**
 * SUDOKU – 4×4 (easy), 6×6 with 2×3 boxes (medium), 9×9 (hard, 34–38 givens).
 *
 * How a puzzle is made:
 *  1. Start from a valid "base" grid built with a formula.
 *  2. Shuffle it without breaking the rules: swap digit names, swap rows inside a
 *     band, swap whole bands, swap columns inside a stack, swap whole stacks.
 *  3. Empty cells one at a time (random order), putting a cell back if removing it
 *     would allow a second solution. A small backtracking solver counts solutions
 *     (stopping at 2), so every puzzle has exactly ONE answer.
 */
import type { Difficulty, PuzzleGenerator, Rng, SudokuData } from '../types';
import { finish, int, maybeExplain, pick, shuffle } from './helpers';

export interface Spec {
  size: 4 | 6 | 9;
  boxW: number;
  boxH: number;
  minGivens: number;
  maxGivens: number;
}

export const SPECS: Record<Difficulty, Spec> = {
  1: { size: 4, boxW: 2, boxH: 2, minGivens: 7, maxGivens: 9 },
  2: { size: 6, boxW: 3, boxH: 2, minGivens: 16, maxGivens: 19 },
  3: { size: 9, boxW: 3, boxH: 3, minGivens: 34, maxGivens: 38 },
};

const boxIndex = (r: number, c: number, n: number, boxW: number, boxH: number) => Math.floor(r / boxH) * (n / boxW) + Math.floor(c / boxW);

/**
 * Count solutions of a grid (flat array, 0 = empty), stopping once `limit` is reached.
 * Uses bitmasks and always fills the cell with the fewest candidates first.
 */
export function countSolutions(grid: readonly number[], n: number, boxW: number, boxH: number, limit = 2): number {
  const g = grid.slice();
  const rows = new Array<number>(n).fill(0);
  const cols = new Array<number>(n).fill(0);
  const boxes = new Array<number>(n).fill(0);
  for (let i = 0; i < n * n; i++) {
    const v = g[i];
    if (!v) continue;
    const r = Math.floor(i / n);
    const c = i % n;
    const b = boxIndex(r, c, n, boxW, boxH);
    const bit = 1 << v;
    if (rows[r] & bit || cols[c] & bit || boxes[b] & bit) return 0; // broken grid
    rows[r] |= bit;
    cols[c] |= bit;
    boxes[b] |= bit;
  }
  const full = ((1 << (n + 1)) - 1) & ~1; // bits 1..n
  let count = 0;

  const solve = (): void => {
    if (count >= limit) return;
    let best = -1;
    let bestMask = 0;
    let bestCount = 99;
    for (let i = 0; i < n * n; i++) {
      if (g[i]) continue;
      const r = Math.floor(i / n);
      const c = i % n;
      const mask = full & ~(rows[r] | cols[c] | boxes[boxIndex(r, c, n, boxW, boxH)]);
      let k = 0;
      for (let m = mask; m; m &= m - 1) k++;
      if (k < bestCount) {
        best = i;
        bestMask = mask;
        bestCount = k;
        if (k <= 1) break;
      }
    }
    if (best === -1) {
      count++;
      return;
    }
    if (bestCount === 0) return;
    const r = Math.floor(best / n);
    const c = best % n;
    const b = boxIndex(r, c, n, boxW, boxH);
    for (let v = 1; v <= n; v++) {
      const bit = 1 << v;
      if (!(bestMask & bit)) continue;
      g[best] = v;
      rows[r] |= bit;
      cols[c] |= bit;
      boxes[b] |= bit;
      solve();
      rows[r] &= ~bit;
      cols[c] &= ~bit;
      boxes[b] &= ~bit;
      g[best] = 0;
      if (count >= limit) return;
    }
  };
  solve();
  return count;
}

/** A random valid full grid made by shuffling a pattern grid. */
export function randomSolution(spec: Spec, rng: Rng): number[][] {
  const { size: n, boxW, boxH } = spec;
  // Base pattern: always valid for boxes of boxH rows × boxW columns.
  const base = (r: number, c: number) => (boxW * (r % boxH) + Math.floor(r / boxH) + c) % n;
  const digits = shuffle(
    rng,
    Array.from({ length: n }, (_, i) => i + 1),
  );
  // Rows: shuffle bands (groups of boxH rows), and rows inside each band.
  const bands = shuffle(
    rng,
    Array.from({ length: n / boxH }, (_, i) => i),
  );
  const rowOrder = bands.flatMap((band) => shuffle(rng, Array.from({ length: boxH }, (_, i) => band * boxH + i)));
  // Columns: shuffle stacks (groups of boxW columns), and columns inside each stack.
  const stacks = shuffle(
    rng,
    Array.from({ length: n / boxW }, (_, i) => i),
  );
  const colOrder = stacks.flatMap((stack) => shuffle(rng, Array.from({ length: boxW }, (_, i) => stack * boxW + i)));
  let grid = rowOrder.map((r) => colOrder.map((c) => digits[base(r, c)]));
  // Square boxes can also be flipped along the diagonal.
  if (boxW === boxH && rng() < 0.5) grid = grid.map((row, r) => row.map((_, c) => grid[c][r]));
  return grid;
}

/** Remove cells while the puzzle keeps exactly one solution. */
export function carve(solution: number[][], spec: Spec, target: number, rng: Rng): number[][] {
  const n = spec.size;
  const flat = solution.flat();
  let givens = n * n;
  for (const i of shuffle(
    rng,
    flat.map((_, i) => i),
  )) {
    if (givens <= target) break;
    const keep = flat[i];
    flat[i] = 0;
    if (countSolutions(flat, n, spec.boxW, spec.boxH, 2) === 1) givens--;
    else flat[i] = keep;
  }
  return Array.from({ length: n }, (_, r) => flat.slice(r * n, r * n + n));
}

/** A friendly, specific strategy hint that never states the number itself. */
function strategyHint(givens: number[][], spec: Spec): string {
  const { size: n, boxW, boxH } = spec;
  const empty = (r: number, c: number) => givens[r][c] === 0;
  // 1. A row, column or box with exactly one empty square.
  for (let r = 0; r < n; r++) {
    const gaps = givens[r].filter((v) => v === 0).length;
    if (gaps === 1) return `Look at row ${r + 1} (counting from the top). It has only ONE empty square. Which number from 1 to ${n} is missing?`;
  }
  for (let c = 0; c < n; c++) {
    const gaps = givens.filter((row) => row[c] === 0).length;
    if (gaps === 1) return `Look at column ${c + 1} (counting from the left). It has only ONE empty square. Which number from 1 to ${n} is missing?`;
  }
  for (let b = 0; b < n; b++) {
    const r0 = Math.floor(b / (n / boxW)) * boxH;
    const c0 = (b % (n / boxW)) * boxW;
    let gaps = 0;
    for (let r = r0; r < r0 + boxH; r++) for (let c = c0; c < c0 + boxW; c++) if (empty(r, c)) gaps++;
    if (gaps === 1) return `One of the thick-lined boxes has only ONE empty square (row ${r0 + 1}–${r0 + boxH}, column ${c0 + 1}–${c0 + boxW}). Which number is missing from it?`;
  }
  // 2. A square where only one number fits.
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!empty(r, c)) continue;
      const seen = new Set<number>();
      for (let k = 0; k < n; k++) {
        seen.add(givens[r][k]);
        seen.add(givens[k][c]);
      }
      const r0 = Math.floor(r / boxH) * boxH;
      const c0 = Math.floor(c / boxW) * boxW;
      for (let rr = r0; rr < r0 + boxH; rr++) for (let cc = c0; cc < c0 + boxW; cc++) seen.add(givens[rr][cc]);
      seen.delete(0);
      if (seen.size === n - 1)
        return `Look at the empty square in row ${r + 1}, column ${c + 1}. Check its row, its column AND its box. Only one number is not used yet – that one goes there!`;
    }
  }
  return `Pick one number, like 1. In each box, where could a 1 go? Cross out squares whose row or column already has a 1.`;
}

const EXPLAIN = [
  'Which square did you fill in first? Explain why only one number could go there.',
  'Tell a grown-up the rule of Sudoku in your own words.',
  'Did you ever have to guess? How did you find a square where only one number fits?',
];

export const sudoku: PuzzleGenerator = (difficulty: Difficulty, rng: Rng) => {
  const spec = SPECS[difficulty];
  const n = spec.size;
  const solution = randomSolution(spec, rng);
  const target = int(rng, spec.minGivens, spec.maxGivens);
  const givens = carve(solution, spec, target, rng);
  const data: SudokuData = { size: n, boxW: spec.boxW, boxH: spec.boxH, givens, solution };
  const boxWords = `${spec.boxH}×${spec.boxW}`;
  const name = difficulty === 1 ? 'Mini Sudoku' : difficulty === 2 ? 'Sudoku 6×6' : 'Big Sudoku';
  const flavour = pick(rng, [
    'Fill every empty square.',
    'Can you finish the grid?',
    'Beep started this puzzle but got stuck. Can you help? 🤖',
    'A puzzle with only ONE right answer – find it!',
  ]);
  return finish({
    category: 'sudoku',
    difficulty,
    title: `${name} ${pick(rng, ['🔲', '🧩', '✏️'])}`,
    prompt: `${flavour} Every row ➡️, every column ⬇️ and every ${boxWords} box must have the numbers 1 to ${n}, each exactly once.`,
    kind: 'sudoku',
    sudoku: data,
    hints: [
      `No repeats! A number can only appear once in each row, once in each column and once in each thick-lined box.`,
      strategyHint(givens, spec),
      `Keep going the same way: find a square where only ONE number can fit, fill it in, then look again. No guessing needed!`,
    ],
    explanation:
      `Now every row, every column and every ${boxWords} box has each number from 1 to ${n} exactly once. ` +
      `This puzzle has only ONE correct answer, so you can always find a square where just one number fits – that is pure logic, no guessing. 🎉`,
    explainPrompt: maybeExplain(rng, EXPLAIN),
  });
};
