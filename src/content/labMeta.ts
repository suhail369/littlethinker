import type { LabCategory } from './types';

export interface LabCategoryInfo {
  id: LabCategory;
  name: string;
  emoji: string;
  blurb: string; // child-facing
  skill: string; // parent-facing: which thinking skill it trains
}

export const LAB_CATEGORIES: LabCategoryInfo[] = [
  { id: 'number-patterns', name: 'Number Patterns', emoji: '🔢', blurb: 'Find the secret rule and the next number.', skill: 'Pattern recognition & inductive reasoning' },
  { id: 'pattern-recognition', name: 'Shape Patterns', emoji: '🔷', blurb: 'What comes next? Which one is the odd one out?', skill: 'Visual pattern recognition' },
  { id: 'logic', name: 'Logic Puzzles', emoji: '🧠', blurb: 'True or false? What MUST be true?', skill: 'Logical reasoning' },
  { id: 'deduction', name: 'Who Has What?', emoji: '🗂️', blurb: 'Use clues to work out who has each thing.', skill: 'Deduction & elimination' },
  { id: 'detective', name: 'Detective Cases', emoji: '🕵️', blurb: 'Read the clues and catch the cookie thief!', skill: 'Deductive reasoning & critical thinking' },
  { id: 'sudoku', name: 'Sudoku', emoji: '🔲', blurb: 'Every row, column and box gets each number once.', skill: 'Constraint reasoning & persistence' },
  { id: 'maze', name: 'Mazes', emoji: '🌀', blurb: 'Find the way out – or plan the whole route first!', skill: 'Spatial reasoning & planning (algorithms)' },
  { id: 'memory', name: 'Memory Challenge', emoji: '🧩', blurb: 'Watch carefully, then repeat what you saw.', skill: 'Working memory & attention' },
  { id: 'math-reasoning', name: 'Maths Thinking', emoji: '➗', blurb: 'Story problems, missing numbers and balance scales.', skill: 'Mathematical reasoning' },
  { id: 'sequencing', name: 'What Comes First?', emoji: '📋', blurb: 'Put the steps in the right order.', skill: 'Sequencing & algorithmic thinking' },
  { id: 'debugging', name: 'Spot the Bug', emoji: '🐞', blurb: 'One step is wrong. Can you find it and fix it?', skill: 'Debugging & attention to detail' },
  { id: 'decomposition', name: 'Big into Small', emoji: '🪓', blurb: 'Break a big job into small pieces.', skill: 'Problem decomposition' },
];

export const labInfo = (id: LabCategory) => LAB_CATEGORIES.find((c) => c.id === id)!;
export const DIFFICULTY_NAME = { 1: 'Easy', 2: 'Medium', 3: 'Hard' } as const;
