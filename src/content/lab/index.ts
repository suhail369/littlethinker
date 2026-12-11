/**
 * THINKING LAB – procedural puzzle generators (no code, all thinking).
 *
 * Every generator is a pure function of (difficulty, rng): the same seed always gives
 * the same puzzle, which is what daily challenges rely on. Never use Math.random here.
 */
import type { LabCategory, PuzzleGenerator } from '../types';
import { numberPatterns } from './numberPatterns';
import { logic } from './logic';
import { sudoku } from './sudoku';
import { maze } from './maze';
import { memory } from './memory';
import { patternRecognition } from './patternRecognition';
import { detective } from './detective';
import { mathReasoning } from './mathReasoning';
import { sequencing } from './sequencing';
import { debugging } from './debugging';
import { deduction } from './deduction';
import { decomposition } from './decomposition';

export const generators: Record<LabCategory, PuzzleGenerator> = {
  'number-patterns': numberPatterns,
  logic,
  sudoku,
  maze,
  memory,
  'pattern-recognition': patternRecognition,
  detective,
  'math-reasoning': mathReasoning,
  sequencing,
  debugging,
  deduction,
  decomposition,
};
