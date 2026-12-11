/**
 * LITTLE THINKERS – content schema.
 *
 * Every lesson, activity, teacher guide, project and puzzle in the app is plain data
 * that follows these types. The UI renders it; nothing here is placeholder.
 *
 * WRITING RULES FOR CHILD-FACING TEXT
 *  - Explain as if to a five-year-old: short sentences, everyday examples, no jargon.
 *  - One idea per paragraph. 1–3 short sentences per paragraph.
 *  - Encourage, never scold. Mistakes are part of learning.
 *  - Use emoji as small illustrations, not decoration on every word.
 *
 * WRITING RULES FOR PARENT-FACING TEXT (TeacherGuide)
 *  - The parent may know NOTHING about programming. Explain every technical term.
 *  - Scripts must be ready to read aloud, word for word.
 */

// ---------------------------------------------------------------------------
// Concepts (used for mastery tracking + adaptive learning)
// ---------------------------------------------------------------------------

export type ConceptId =
  | 'thinking' // thinking step by step, logic, problems & solutions
  | 'sequencing' // order of steps matters
  | 'patterns' // spotting patterns
  | 'decomposition' // breaking big problems into small ones
  | 'debugging' // finding and fixing mistakes
  | 'algorithms' // recipes / exact instructions
  | 'input-output' // what goes in, what comes out
  | 'variables' // named boxes holding values
  | 'conditions' // if / else
  | 'comparisons' // > < >= <= == !=
  | 'boolean-logic' // and / or / not
  | 'loops' // repetition, for, while
  | 'functions' // named machines, calling them
  | 'parameters' // inputs to functions
  | 'return-values' // outputs from functions
  | 'lists' // lists of items
  | 'indexes' // positions in lists, counting from zero
  | 'combining' // using several concepts together
  | 'python-basics' // print, running code, syntax
  | 'strings' // text values
  | 'python-input' // input() and converting with int()
  | 'operators'; // + - * / // % and friends

export type Difficulty = 1 | 2 | 3; // 1 = easy, 2 = medium, 3 = hard

export type MascotMood = 'happy' | 'thinking' | 'wave' | 'celebrate' | 'surprised';

// ---------------------------------------------------------------------------
// Questions (used by quiz steps, teach-back guided mode, practice)
// ---------------------------------------------------------------------------

export interface Question {
  /** Unique id across the whole app, e.g. 'm1-l3-q2'. */
  id: string;
  /**
   * choice  – pick one of `options`; `answer` is the 0-based index of the right option.
   * number  – type a number; `answer` is the number.
   * text    – type a short word/phrase; `answer` is a string, compared case-insensitively
   *           with surrounding spaces ignored. Put other acceptable spellings in `accept`.
   */
  kind: 'choice' | 'number' | 'text';
  prompt: string;
  /** Optional code (Python or pseudo-code) shown in a code box above the options. */
  code?: string;
  /** Optional emoji "picture" shown large above the prompt, e.g. '🍎🍎🍎 ➜ ❓'. */
  picture?: string;
  options?: string[];
  answer: number | string;
  accept?: string[];
  /** Shown after the FIRST wrong attempt. A nudge, not the answer. */
  hint: string;
  /**
   * Shown after the SECOND wrong attempt: explain the idea again using a DIFFERENT
   * everyday example than the lesson used. 1–3 sentences.
   */
  reteach?: string;
  /** Shown after a correct answer (or when the answer is revealed): WHY it is right. */
  explanation: string;
  /** Easier variant offered after two wrong attempts (adaptive learning). Must have its own id. */
  easier?: Question;
  /** Harder optional bonus offered after a correct first try. Must have its own id. */
  challenge?: Question;
  concept?: ConceptId;
  difficulty?: Difficulty;
}

// ---------------------------------------------------------------------------
// Activity task types (each interactive widget has its own task shape)
// ---------------------------------------------------------------------------

/** Robot grid game. Coordinates: x = column (0 = left), y = row (0 = top). */
export type Direction = 'N' | 'E' | 'S' | 'W'; // N = up the screen, E = right, S = down, W = left
export type RobotCommand = 'forward' | 'back' | 'left' | 'right' | 'pick';

export interface RobotLevel {
  id: string;
  /** Short mission text, e.g. 'Help Beep reach the 🔋 battery!' */
  mission: string;
  cols: number; // 3–8
  rows: number; // 3–8
  start: { x: number; y: number; dir: Direction };
  goal: { x: number; y: number; emoji: string };
  /** Blocked squares the robot may not enter. */
  walls?: { x: number; y: number }[];
  /** Objects the robot must collect with 'pick' (stand on the square, then 'pick') before reaching the goal. */
  items?: { x: number; y: number; emoji: string }[];
  /** Which command buttons are available. 'left'/'right' TURN the robot 90° on the spot. */
  commands: RobotCommand[];
  /** If true, each command can get a "× N" repeat count (used in the loops module). */
  allowRepeat?: boolean;
  /** Optional: solve in at most this many command cards (a gentle challenge, never required to pass unless `strict`). */
  maxCards?: number;
  strict?: boolean;
  hint: string;
}

/** Put scrambled steps in the right order. */
export interface OrderTask {
  id: string;
  title: string; // 'Make a jam sandwich'
  emoji: string;
  /** Steps in the CORRECT order. The UI shuffles them. 3–8 steps. */
  steps: string[];
  /** Optional wrong/useless steps mixed in; the child must leave them out. */
  distractors?: string[];
  hint: string;
  explanation: string; // why this order
}

/** Find the mistake in a list of instructions (or code lines). */
export interface SpotTask {
  id: string;
  title: string;
  intro: string; // 'Beep followed these steps to brush teeth. Something went wrong!'
  /** The instructions as shown (one per line). */
  lines: string[];
  /** Render lines in a monospace code box. */
  isCode?: boolean;
  /**
   * wrong-line: the child taps the wrong line; `answer` = 0-based index of that line.
   * missing-step: the child taps the GAP where a step is missing; `answer` = the gap index
   *               (gap 0 = before line 0, gap N = after the last line).
   */
  mode: 'wrong-line' | 'missing-step';
  answer: number;
  /** After finding it, the child picks the fix from these options. */
  fixOptions: string[];
  fixAnswer: number;
  hint: string;
  explanation: string;
}

export type VarValue = number | string;

/** Variable box simulator: the child creates named boxes and puts values inside. */
export interface VariableTask {
  id: string;
  instruction: string; // 'Make a box called apples and put 5 inside.'
  /** Boxes that already exist when the task starts. */
  start?: { name: string; value: VarValue }[];
  /** The task is complete when every goal box exists with exactly this value. Names are lowercase snake_case. */
  goal: { name: string; value: VarValue }[];
  hint: string;
  /** Message shown when done. */
  success: string;
}

export type CompareOp = '>' | '<' | '>=' | '<=' | '==' | '!=';

export interface DecisionVariable {
  name: string; // python-style name, e.g. 'score'
  label: string; // child label, e.g. 'Your score'
  emoji: string;
  min: number;
  max: number;
  start: number;
  step?: number;
}

/** IF / ELSE decision game. The child moves sliders and watches which branch runs. */
export interface DecisionTask {
  id: string;
  title: string;
  story: string; // one-sentence situation
  variable: DecisionVariable;
  op: CompareOp;
  value: number;
  /** Optional second condition joined with and / or. */
  second?: { join: 'and' | 'or'; variable: DecisionVariable; op: CompareOp; value: number };
  ifText: string; // shown when the condition is True, e.g. 'You win! 🏆'
  elseText: string; // shown when False, e.g. 'Try again! 💪'
  /** Goal: make the program show the if-branch ('if') or the else-branch ('else'). */
  goal: 'if' | 'else';
  goalText: string; // 'Move the slider so the program says You win!'
  hint: string;
  /** Follow-up question about this decision (optional but recommended). */
  question?: Question;
}

/** Loop simulator. The child picks how many times / sets up the loop and runs it. */
export interface LoopTask {
  id: string;
  instruction: string; // 'Make Beep clap 5 times.'
  emoji: string; // '👏'
  verb: string; // 'clap'
  /**
   * repeat – child picks N; shows `for i in range(N):` with the action inside.
   * count  – child picks start/stop; shows counting numbers: `for number in range(start, stop):` printing number.
   * while  – starts at `whileStart`, each turn subtracts `whileStep`, runs while value > 0
   *          (`while energy > 0:`). Child picks `whileStart` (or `whileStep` if `pick` = 'step').
   */
  mode: 'repeat' | 'count' | 'while';
  /** Goal number of actions (repeat / while) or the list of numbers that must be printed (count). */
  target: number | number[];
  whileVar?: string; // e.g. 'energy'
  whileStart?: number;
  whileStep?: number;
  pick?: 'start' | 'step';
  hint: string;
  success: string;
}

/** The rule a function machine follows. Param names are referenced with {name} in templates. */
export type MachineRule =
  | { kind: 'add'; n: number }
  | { kind: 'subtract'; n: number }
  | { kind: 'multiply'; n: number }
  | { kind: 'square' }
  | { kind: 'sum' } // adds all number params
  | { kind: 'biggest' } // largest of the number params
  | { kind: 'template'; template: string }; // text output, e.g. 'Hello, {name}! 👋'

export interface FunctionMachine {
  name: string; // python name, e.g. 'double'
  emoji: string;
  /** Parameter names; empty array = no inputs (e.g. say_hello). */
  params: string[];
  /** Kind of each parameter. Same length as params. */
  paramKinds: ('number' | 'text')[];
  rule: MachineRule;
  /** Python source shown on the machine, e.g. 'def double(n):\n    return n * 2'. Must match `rule`. */
  code: string;
}

export interface FunctionTask {
  id: string;
  instruction: string; // 'Use the machine to make 10.'
  machine: FunctionMachine;
  /**
   * use   – the child feeds inputs until the output equals `targetOutput`.
   * guess – the machine's code is hidden; the child tests inputs, then answers `question`
   *         (e.g. 'What does this machine do?').
   */
  mode: 'use' | 'guess';
  targetOutput?: number | string;
  question?: Question;
  hint: string;
  success: string;
}

/** List simulator. Items are short strings (usually emoji or short words). */
export type ListOp = 'append' | 'insert' | 'remove' | 'change' | 'pop' | 'find';

export interface ListTask {
  id: string;
  instruction: string; // 'Add 🍌 to the END of the list.'
  listName: string; // python name, e.g. 'fruits'
  start: string[];
  /** Done when the list equals this exactly (same items, same order). For 'find' tasks, set goal = start. */
  goal: string[];
  /** Items the child can choose from when adding/changing. */
  palette: string[];
  /** Which buttons are available. */
  ops: ListOp[];
  /** For 'find' tasks: the item to find; done when the child finds its index. */
  findItem?: string;
  hint: string;
  success: string;
}

/** A real Python exercise, run with Pyodide in the browser. */
export interface CodeCheck {
  /** Whole output must equal this (trailing spaces/newlines ignored). */
  expectedOutput?: string;
  /** Output must contain each of these strings (case-sensitive). */
  outputIncludes?: string[];
  /** The child's code must contain each of these strings (e.g. 'for ', 'def '). */
  codeIncludes?: string[];
  /**
   * Python run AFTER the child's code, in the same namespace. Use assert statements with a
   * friendly message, e.g. "assert chocolates == 10, 'chocolates should be 10'".
   * Captured output from the child's program is available as the variable __output__ (a str).
   */
  testCode?: string;
  /** Lines fed to input() during the automatic check, in order. */
  inputs?: string[];
}

export interface CodeExercise {
  id: string;
  title: string;
  /** What to do, child-friendly, 1–3 sentences. */
  task: string;
  starter: string;
  solution: string;
  /** Progressive hints: first a nudge, last nearly the answer. At least 2. */
  hints: string[];
  check: CodeCheck;
  /** Shown after success: what they just did. */
  explanation: string;
  concept?: ConceptId;
  difficulty?: Difficulty;
}

// ---------------------------------------------------------------------------
// Lesson steps (child-facing flow, shown one at a time)
// ---------------------------------------------------------------------------

export type LessonStep =
  /** Short story / explanation screen. 1–5 short paragraphs. */
  | { type: 'story'; title: string; paragraphs: string[]; mascot?: MascotMood; picture?: string }
  /** Example cards (everyday examples of the idea). 2–6 cards. */
  | { type: 'examples'; title: string; intro?: string; cards: { emoji: string; title: string; text: string }[] }
  /** Questions answered one by one with hints, re-teaching and easier/harder variants. */
  | { type: 'quiz'; title: string; intro?: string; questions: Question[] }
  | { type: 'robot'; title: string; intro: string; levels: RobotLevel[] }
  | { type: 'order'; title: string; intro: string; tasks: OrderTask[] }
  | { type: 'spot'; title: string; intro: string; tasks: SpotTask[] }
  | { type: 'variables'; title: string; intro: string; tasks: VariableTask[] }
  | { type: 'decision'; title: string; intro: string; tasks: DecisionTask[] }
  | { type: 'loop'; title: string; intro: string; tasks: LoopTask[] }
  | { type: 'function'; title: string; intro: string; tasks: FunctionTask[] }
  | { type: 'list'; title: string; intro: string; tasks: ListTask[] }
  /** Real Python exercises (only from Module 3 onwards). */
  | { type: 'code'; title: string; intro: string; exercises: CodeExercise[] }
  /**
   * "Explain every line": shows a small program and a plain-language explanation of each line.
   * The child can press Run to execute it for real. `lines[i]` explains line i of `code`.
   */
  | { type: 'walkthrough'; title: string; intro: string; code: string; lines: string[] };

// ---------------------------------------------------------------------------
// "NOW YOU ARE THE TEACHER!" – explain it yourself
// ---------------------------------------------------------------------------

export interface TeachBack {
  /** e.g. 'Can you explain what a loop is to a friend who has never heard about programming?' */
  prompt: string;
  /**
   * The key ideas a good explanation includes. The child's typed text is checked for ANY of
   * `words` (lowercase, partial-word match). Give 4–10 words/short phrases per idea,
   * including everyday wording children actually use.
   */
  keyIdeas: { label: string; words: string[] }[];
  /** How many key ideas are needed to pass (usually 2). */
  minIdeas: number;
  /**
   * "Arrange the explanation cards" mode: correct cards in order, plus distractor cards that
   * do NOT belong. 3–5 correct, 1–3 distractors.
   */
  cards: string[];
  distractorCards: string[];
  /** "Answer guided questions" mode: 2–4 simple questions. */
  guided: Question[];
  /** A model explanation in child language, shown after they finish. */
  example: string;
}

// ---------------------------------------------------------------------------
// Teacher guide (parent-facing)
// ---------------------------------------------------------------------------

export type GuideQuestionLevel = 'basic' | 'thinking' | 'application' | 'challenge';

export interface TeacherGuide {
  /** Learning objective: "By the end, your child can ..." */
  objective: string;
  minutes: number;
  /** Household items etc. Use simple things: paper, cups, coins, a toy. */
  materials: string[];
  /** Plain-English meanings of every technical word used in this lesson, for the parent. */
  parentNotes: { term: string; meaning: string }[];
  /** Ready-to-read-aloud teaching script. 5–10 paragraphs, warm and simple. */
  script: string[];
  /** Exactly what to show on screen or with real objects, step by step. */
  demonstrate: string[];
  /** At least 5, mixing all four levels. */
  questions: { level: GuideQuestionLevel; q: string; answer: string }[];
  /** At least 3. */
  mistakes: { mistake: string; why: string; fix: string }[];
  /** Activities needing no computer. At least 2. */
  offline: string[];
  /** Practical exercises to do during the lesson. At least 2. */
  exercises: string[];
  /** Small independent practice tasks. At least 2. */
  homework: string[];
  /** "How to know they understood" checklist. At least 4. */
  checklist: string[];
  /** Alternative explanation using an entirely different everyday example. */
  ifStuck: string;
  /** Extension activity for advanced learners. */
  extension: string;
}

// ---------------------------------------------------------------------------
// Lessons & modules
// ---------------------------------------------------------------------------

export interface Lesson {
  /** 'm{module}-l{n}', e.g. 'm1-l1'. */
  id: string;
  moduleId: string;
  /** Child-facing title, e.g. 'Can You Teach a Robot?' */
  title: string;
  emoji: string;
  /** One child-facing sentence. */
  summary: string;
  concepts: ConceptId[];
  steps: LessonStep[];
  /** Include on every major lesson (most lessons). */
  teachBack?: TeachBack;
  guide: TeacherGuide;
}

export type ModuleColor = 'violet' | 'sky' | 'mint' | 'peach' | 'sun' | 'rose' | 'teal' | 'indigo' | 'lime' | 'amber';

export interface Module {
  id: string; // 'm1'
  number: number;
  title: string; // 'Thinking Like a Programmer'
  emoji: string;
  color: ModuleColor;
  /** One or two child-facing sentences. */
  description: string;
  lessons: Lesson[];
}

// ---------------------------------------------------------------------------
// Projects (Module 10)
// ---------------------------------------------------------------------------

export interface ProjectStep {
  title: string;
  /** What to do in this step, child language. */
  explain: string;
  /** Code to add or look at in this step (shown read-only, can be copied into the editor). */
  code?: string;
  hint: string;
}

export interface Project {
  id: string; // 'p1'
  number: number;
  title: string; // 'Number Guessing Game'
  emoji: string;
  whatWeBuild: string; // 1–2 sentences
  whatItDoes: string[]; // bullet points
  concepts: ConceptId[];
  /** Child-language names of the ideas we need, e.g. ['Variables to remember the secret number', ...]. */
  conceptsNeeded: string[];
  /** "What we need to do" – the plan, broken into small pieces. */
  plan: string[];
  steps: ProjectStep[];
  /** Code the editor starts with. */
  starter: string;
  /** Full example solution. */
  solution: string;
  /** Automatic check run when the child presses "Check my project". */
  check: CodeCheck;
  /** Independent challenges to extend the project. At least 3. */
  challenges: string[];
  guide: TeacherGuide;
}

// ---------------------------------------------------------------------------
// Thinking Lab puzzles (generated) & Debugging Detective cases
// ---------------------------------------------------------------------------

export type LabCategory =
  | 'number-patterns'
  | 'logic'
  | 'sudoku'
  | 'maze'
  | 'memory'
  | 'pattern-recognition'
  | 'detective'
  | 'math-reasoning'
  | 'sequencing'
  | 'debugging'
  | 'deduction'
  | 'decomposition';

export interface SudokuData {
  size: 4 | 6 | 9;
  boxW: number; // box width (4→2, 6→3, 9→3)
  boxH: number; // box height (4→2, 6→2, 9→3)
  givens: number[][]; // 0 = empty
  solution: number[][];
}

export interface MazeData {
  cols: number;
  rows: number;
  /** For each cell [row][col]: which sides are OPEN (no wall). */
  open: { n: boolean; e: boolean; s: boolean; w: boolean }[][];
  start: { x: number; y: number };
  goal: { x: number; y: number };
  /** walk = move step by step with arrows; program = plan all arrow commands first, then run. */
  mode: 'walk' | 'program';
}

export interface MemoryData {
  /** sequence: watch symbols light up in order, then repeat. grid: remember where symbols were. */
  mode: 'sequence' | 'grid';
  symbols: string[]; // the buttons/symbols available
  /** sequence mode: indexes into symbols, in order. grid mode: cell indexes that hold a star. */
  sequence: number[];
  gridSize?: number; // grid mode: N×N
  showMs: number; // how long to show each item / the grid
}

export interface Puzzle {
  id: string; // stable for a given seed
  category: LabCategory;
  difficulty: Difficulty;
  title: string;
  prompt: string;
  clues?: string[];
  code?: string;
  picture?: string;
  kind: 'choice' | 'number' | 'text' | 'order' | 'sudoku' | 'maze' | 'memory' | 'spot';
  options?: string[]; // choice
  answer?: number | string; // choice index / number / text
  accept?: string[];
  items?: string[]; // order: items in CORRECT order
  sudoku?: SudokuData;
  maze?: MazeData;
  memory?: MemoryData;
  spot?: { lines: string[]; wrong: number; isCode?: boolean; fixOptions: string[]; fixAnswer: number };
  /** Progressive hints, at least 2: gentle first, more direct later. Never the bare answer. */
  hints: string[];
  /** Why the answer is correct (shown after solving or after an attempt + reveal). */
  explanation: string;
  /** Optional "Explain your reasoning" prompt shown after solving. */
  explainPrompt?: string;
}

export type Rng = () => number; // returns [0, 1)

export type PuzzleGenerator = (difficulty: Difficulty, rng: Rng) => Puzzle;

export type DebugStage = 'real-life' | 'sequence' | 'conditions' | 'loops' | 'functions' | 'python';

export interface DebugCase {
  id: string;
  stage: DebugStage;
  difficulty: Difficulty;
  title: string;
  /** The story: what the instructions/program is supposed to do. */
  story: string;
  /** What actually happened (the symptom). */
  symptom: string;
  lines: string[];
  isCode: boolean;
  /** 0-based index of the line with the bug. */
  bugLine: number;
  fixOptions: string[];
  fixAnswer: number;
  hint: string;
  /** Why the bug happens. */
  why: string;
  /** How to fix it and what correct behaviour looks like. */
  howToFix: string;
  /** For stage 'python' only: the buggy program (runnable) and the fixed program, so the child can run both for real. */
  buggyCode?: string;
  fixedCode?: string;
}
