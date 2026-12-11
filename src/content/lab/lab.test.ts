/**
 * Targeted tests for the Thinking Lab generators.  Run:  npx vitest run src/content/lab
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Difficulty, LabCategory, Rng } from '../types';
import { generators } from './index';
import { SPECS, countSolutions } from './sudoku';
import { buildMystery, matching } from './detective';
import { buildBoxes, buildGrid, buildGrid2, countGrid, countGrid2, permutations } from './deduction';
import { carveMaze } from './maze';
import { SCENARIOS } from './sequencing';
import { LIFE_CASES } from './debugging';

/** Same generator as the content validator uses. */
function rngFor(seed: number, d: number): Rng {
  let s = seed * 9301 + d * 49297;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

const CATS = Object.keys(generators) as LabCategory[];
const LEVELS: Difficulty[] = [1, 2, 3];

afterEach(() => vi.restoreAllMocks());

describe('all generators', () => {
  it('are pure: the same seed gives the same puzzle, and Math.random is never used', () => {
    vi.spyOn(Math, 'random').mockImplementation(() => {
      throw new Error('Math.random must not be used by lab generators');
    });
    for (const cat of CATS)
      for (const d of LEVELS)
        for (let seed = 1; seed <= 15; seed++) {
          const a = generators[cat](d, rngFor(seed, d));
          const b = generators[cat](d, rngFor(seed, d));
          expect(a, `${cat} d${d} seed ${seed}`).toEqual(b);
          expect(a.id.startsWith(`${cat}-${d}-`)).toBe(true);
        }
  });

  it('give hints, explanations, unique options, and an explain prompt on roughly a third of puzzles', () => {
    let withExplain = 0;
    let total = 0;
    for (const cat of CATS)
      for (const d of LEVELS)
        for (let seed = 1; seed <= 60; seed++) {
          const p = generators[cat](d, rngFor(seed, d));
          total++;
          if (p.explainPrompt) withExplain++;
          expect(p.hints.length).toBeGreaterThanOrEqual(2);
          expect(p.title.length).toBeGreaterThan(2);
          expect(p.prompt.length).toBeGreaterThan(10);
          expect(p.explanation.length).toBeGreaterThan(20);
          if (p.options) expect(new Set(p.options).size, `${p.id} options ${JSON.stringify(p.options)}`).toBe(p.options.length);
          if (p.kind === 'number') {
            expect(Number.isInteger(p.answer), `${p.id} whole-number answer`).toBe(true);
            expect(p.answer as number, `${p.id} non-negative answer`).toBeGreaterThanOrEqual(0);
            // A hint must never just state the answer.
            for (const h of p.hints) expect(h.trim(), `${p.id} hint gives the answer`).not.toBe(String(p.answer));
          }
          for (const text of [p.title, p.prompt, p.explanation, ...p.hints, ...(p.clues ?? []), ...(p.options ?? [])])
            expect(text, `${p.id} contains undefined/NaN`).not.toMatch(/undefined|NaN|\[object/);
        }
    const share = withExplain / total;
    expect(share).toBeGreaterThan(0.25);
    expect(share).toBeLessThan(0.42);
  });

  it('give lots of different puzzles (far more than the validator minimum)', () => {
    for (const cat of CATS)
      for (const d of LEVELS) {
        const ids = new Set<string>();
        for (let seed = 1; seed <= 40; seed++) ids.add(generators[cat](d, rngFor(seed, d)).id);
        expect(ids.size, `${cat} d${d}`).toBeGreaterThanOrEqual(30);
      }
  });
});

describe('sudoku', () => {
  it('every puzzle is a valid grid with exactly ONE solution', () => {
    for (const d of LEVELS) {
      const spec = SPECS[d];
      for (let seed = 1; seed <= 25; seed++) {
        const p = generators.sudoku(d, rngFor(seed, d));
        const s = p.sudoku!;
        const n = s.size;
        expect(n).toBe(spec.size);
        // boxes valid too (validator checks rows/columns)
        for (let b = 0; b < n; b++) {
          const r0 = Math.floor(b / (n / s.boxW)) * s.boxH;
          const c0 = (b % (n / s.boxW)) * s.boxW;
          const vals = new Set<number>();
          for (let r = r0; r < r0 + s.boxH; r++) for (let c = c0; c < c0 + s.boxW; c++) vals.add(s.solution[r][c]);
          expect(vals.size).toBe(n);
        }
        const givens = s.givens.flat().filter(Boolean).length;
        if (d === 3) {
          expect(givens).toBeGreaterThanOrEqual(34);
          expect(givens).toBeLessThanOrEqual(38);
        }
        expect(countSolutions(s.givens.flat(), n, s.boxW, s.boxH, 3)).toBe(1);
      }
    }
  });

  it('the solver counts several solutions for an almost-empty grid', () => {
    const grid = new Array(16).fill(0);
    grid[0] = 1;
    expect(countSolutions(grid, 4, 2, 2, 2)).toBe(2);
  });

  it('builds a 9×9 puzzle quickly', () => {
    const t0 = performance.now();
    for (let seed = 1; seed <= 10; seed++) generators.sudoku(3, rngFor(seed, 3));
    const avg = (performance.now() - t0) / 10;
    expect(avg).toBeLessThan(150); // typically well under 50 ms
  });
});

describe('detective', () => {
  it('exactly one suspect matches every clue, and it is the answer', () => {
    for (const d of LEVELS)
      for (let seed = 1; seed <= 60; seed++) {
        const m = buildMystery(d, rngFor(seed, d));
        expect(matching(m)).toEqual([m.culprit]);
        expect(m.clues.length).toBeGreaterThanOrEqual(d === 1 ? 1 : 2);
        const p = generators.detective(d, rngFor(seed, d));
        expect(p.clues!.length).toBeGreaterThanOrEqual(1);
        expect(p.options!.length).toBe(d + 2);
      }
  });
});

describe('deduction', () => {
  it('logic grids have exactly one solution, matching the secret answer', () => {
    for (const n of [3, 4])
      for (let seed = 1; seed <= 60; seed++) {
        const g = buildGrid(n, n === 3 ? 1 : 0, rngFor(seed, n));
        expect(countGrid(g)).toBe(1);
        const only = permutations(n).find((a) => g.clues.every((c) => (a[c.p] === c.i) === c.positive));
        expect(only).toEqual(g.solution);
      }
  });

  it('two-category grids have exactly one solution', () => {
    for (let seed = 1; seed <= 60; seed++) expect(countGrid2(buildGrid2(rngFor(seed, 7)).clues)).toBe(1);
  });

  it('treasure boxes have exactly one box that obeys the rule', () => {
    for (const [n, rule] of [
      [3, 'oneTrue'],
      [4, 'oneTrue'],
      [4, 'oneFalse'],
    ] as const)
      for (let seed = 1; seed <= 60; seed++) {
        const { signs, treasure } = buildBoxes(n, rule, rngFor(seed, n));
        const want = rule === 'oneTrue' ? 1 : n - 1;
        const ok = Array.from({ length: n }, (_, t) => t).filter((t) => signs.filter((s) => s.test(t)).length === want);
        expect(ok).toEqual([treasure]);
      }
  });
});

describe('maze', () => {
  it('passages are open on both sides, outer walls are closed, and the maze is perfect', () => {
    for (const d of LEVELS)
      for (let seed = 1; seed <= 30; seed++) {
        const m = generators.maze(d, rngFor(seed, d)).maze!;
        expect(m.cols).toBe(d === 1 ? 5 : d === 2 ? 6 : 8);
        expect(m.mode).toBe(d === 1 ? 'walk' : 'program');
        let passages = 0;
        for (let y = 0; y < m.rows; y++)
          for (let x = 0; x < m.cols; x++) {
            const o = m.open[y][x];
            if (y === 0) expect(o.n).toBe(false);
            if (x === 0) expect(o.w).toBe(false);
            if (y === m.rows - 1) expect(o.s).toBe(false);
            if (x === m.cols - 1) expect(o.e).toBe(false);
            if (o.e) {
              expect(m.open[y][x + 1].w).toBe(true);
              passages++;
            }
            if (o.s) {
              expect(m.open[y + 1][x].n).toBe(true);
              passages++;
            }
            if (o.w) expect(m.open[y][x - 1].e).toBe(true);
            if (o.n) expect(m.open[y - 1][x].s).toBe(true);
          }
        // A perfect maze is a tree: cells − 1 passages, and (with the validator's BFS) all connected.
        expect(passages).toBe(m.cols * m.rows - 1);
      }
  });

  it('carving visits every cell', () => {
    const open = carveMaze(7, 7, rngFor(3, 3));
    for (const row of open) for (const c of row) expect(c.n || c.e || c.s || c.w).toBe(true);
  });
});

describe('content banks', () => {
  it('sequencing has at least 30 scenarios with distinct steps', () => {
    expect(SCENARIOS.length).toBeGreaterThanOrEqual(30);
    for (const s of SCENARIOS) {
      expect(s.steps.length, s.task).toBeGreaterThanOrEqual(6);
      expect(new Set(s.steps).size, s.task).toBe(s.steps.length);
    }
  });

  it('debugging has at least 30 everyday bug variants, each pointing at a real line', () => {
    expect(LIFE_CASES.length * 2).toBeGreaterThanOrEqual(30);
    for (const c of LIFE_CASES)
      for (const b of [c.easy, c.medium]) {
        expect(b.at).toBeLessThan(c.steps.length);
        expect(b.wrong).not.toBe(c.steps[b.at]);
        expect(b.others).not.toContain(c.steps[b.at]);
      }
  });
});
