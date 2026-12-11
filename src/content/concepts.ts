import type { ConceptId, LabCategory } from './types';

export interface ConceptInfo {
  id: ConceptId;
  /** Child-friendly name. */
  name: string;
  /** Parent-facing description. */
  parent: string;
  emoji: string;
  /** Concepts that should be understood first (used to step back when a child struggles). */
  prerequisites: ConceptId[];
  /** Lesson that teaches it best (first place it appears). */
  lesson: string;
  /** Thinking Lab categories that exercise the same muscle. */
  lab: LabCategory[];
}

export const CONCEPTS: Record<ConceptId, ConceptInfo> = {
  thinking: { id: 'thinking', name: 'Clear thinking', emoji: '🧠', parent: 'Giving exact, unambiguous instructions and reasoning step by step.', prerequisites: [], lesson: 'm1-l1', lab: ['logic', 'deduction'] },
  sequencing: { id: 'sequencing', name: 'Putting steps in order', emoji: '🔢', parent: 'Understanding that the order of instructions changes the result.', prerequisites: ['thinking'], lesson: 'm1-l3', lab: ['sequencing'] },
  patterns: { id: 'patterns', name: 'Spotting patterns', emoji: '🔍', parent: 'Finding the rule behind a sequence of numbers or shapes.', prerequisites: [], lesson: 'm1-l4', lab: ['number-patterns', 'pattern-recognition'] },
  decomposition: { id: 'decomposition', name: 'Breaking problems into pieces', emoji: '🧩', parent: 'Splitting a big problem into smaller, manageable sub-problems.', prerequisites: ['sequencing'], lesson: 'm1-l6', lab: ['decomposition'] },
  debugging: { id: 'debugging', name: 'Finding mistakes', emoji: '🐞', parent: 'Locating and fixing errors (“bugs”) in instructions or code.', prerequisites: ['sequencing'], lesson: 'm1-l5', lab: ['debugging'] },
  algorithms: { id: 'algorithms', name: 'Algorithms (recipes)', emoji: '📜', parent: 'A precise list of ordered steps that solves a problem.', prerequisites: ['sequencing'], lesson: 'm2-l1', lab: ['sequencing', 'maze'] },
  'input-output': { id: 'input-output', name: 'Input and output', emoji: '🔄', parent: 'Information that goes into a process and the result that comes out.', prerequisites: ['algorithms'], lesson: 'm2-l2', lab: ['math-reasoning'] },
  variables: { id: 'variables', name: 'Variables (named boxes)', emoji: '📦', parent: 'A named storage place for a value that a program can read and change.', prerequisites: ['algorithms'], lesson: 'm3-l1', lab: ['memory', 'math-reasoning'] },
  conditions: { id: 'conditions', name: 'If / else decisions', emoji: '🔀', parent: 'Choosing between actions depending on whether something is true.', prerequisites: ['variables'], lesson: 'm4-l1', lab: ['logic'] },
  comparisons: { id: 'comparisons', name: 'Comparing (> < ==)', emoji: '⚖️', parent: 'Checking whether values are bigger, smaller or equal – the result is True or False.', prerequisites: ['variables'], lesson: 'm4-l2', lab: ['logic', 'math-reasoning'] },
  'boolean-logic': { id: 'boolean-logic', name: 'AND / OR', emoji: '🔗', parent: 'Combining conditions: AND needs both true, OR needs at least one true.', prerequisites: ['comparisons'], lesson: 'm4-l3', lab: ['logic', 'deduction'] },
  loops: { id: 'loops', name: 'Loops (repeating)', emoji: '🔁', parent: 'Repeating instructions a number of times or while something is true.', prerequisites: ['sequencing', 'variables'], lesson: 'm5-l1', lab: ['number-patterns', 'pattern-recognition'] },
  functions: { id: 'functions', name: 'Functions (machines)', emoji: '⚙️', parent: 'A named, reusable block of instructions that runs when it is called.', prerequisites: ['algorithms'], lesson: 'm6-l1', lab: ['decomposition'] },
  parameters: { id: 'parameters', name: 'Function inputs', emoji: '📥', parent: 'Values passed into a function so it can work with different data.', prerequisites: ['functions', 'variables'], lesson: 'm6-l3', lab: ['math-reasoning'] },
  'return-values': { id: 'return-values', name: 'Function outputs', emoji: '📤', parent: 'The result a function hands back to the code that called it.', prerequisites: ['parameters'], lesson: 'm6-l4', lab: ['math-reasoning'] },
  lists: { id: 'lists', name: 'Lists', emoji: '📋', parent: 'An ordered collection of values stored under one name.', prerequisites: ['variables'], lesson: 'm7-l1', lab: ['memory', 'sequencing'] },
  indexes: { id: 'indexes', name: 'Counting from zero', emoji: '0️⃣', parent: 'Item positions in a list; Python starts counting at 0.', prerequisites: ['lists'], lesson: 'm7-l2', lab: ['memory'] },
  combining: { id: 'combining', name: 'Combining ideas', emoji: '🧪', parent: 'Using variables, decisions, loops, functions and lists together.', prerequisites: ['loops', 'conditions', 'functions', 'lists'], lesson: 'm8-l1', lab: ['decomposition', 'debugging'] },
  'python-basics': { id: 'python-basics', name: 'Python basics', emoji: '🐍', parent: 'Writing and running Python: print, quotes, comments, reading errors.', prerequisites: ['variables'], lesson: 'm9-l1', lab: ['debugging'] },
  strings: { id: 'strings', name: 'Text (strings)', emoji: '🔤', parent: 'Pieces of text in quotes, which can be joined and changed.', prerequisites: ['python-basics'], lesson: 'm9-l3', lab: ['pattern-recognition'] },
  'python-input': { id: 'python-input', name: 'Asking questions (input)', emoji: '⌨️', parent: 'Reading what the user types with input(), and turning it into a number with int().', prerequisites: ['strings'], lesson: 'm9-l4', lab: ['math-reasoning'] },
  operators: { id: 'operators', name: 'Maths in code', emoji: '➗', parent: 'Arithmetic operators such as + − * / // % in Python.', prerequisites: ['variables'], lesson: 'm9-l2', lab: ['math-reasoning', 'number-patterns'] },
};

export const ALL_CONCEPTS = Object.keys(CONCEPTS) as ConceptId[];
