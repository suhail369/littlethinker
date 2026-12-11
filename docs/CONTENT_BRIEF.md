# LITTLE THINKERS – Content Writer Brief

You are writing **real teaching content** for LITTLE THINKERS, a React/TypeScript website that teaches two children
(aged 11 and 13) logical thinking and programming **as if they were five years old**. A parent who knows nothing
about programming uses the built-in Teacher Guide to teach each lesson.

## Philosophy (never forget)

- We are not just teaching code. **We are teaching children to think**: step-by-step reasoning, patterns,
  breaking big problems into small ones, decisions, debugging, creativity.
- Thinking first, syntax later. Before Module 3 there is **no Python at all**. From Module 3 Python appears
  gently, always after the idea has been shown visually.
- Extremely simple language. Everyday examples (food, toys, games, school, pets, sport). Short sentences.
- Mistakes are part of learning. Never scold. Celebrate bugs as clues.
- No lorem ipsum, no placeholders, no “TODO”, no generic repeated questions. Every question must be specific
  and genuinely teach something.

## Files you must read first

1. `src/content/types.ts` – the schema. Doc comments explain how each widget behaves. **Do not edit it.**
2. `src/content/modules/m1/l1.ts` – the reference lesson. Match or exceed its quality and completeness.
3. `src/engine/robot.ts`, `src/engine/logic.ts`, `src/python/harness.ts` – how robot levels, decisions,
   function machines, teach-back checking and Python checks actually work. **Do not edit them.**

Only create/edit the files you are assigned. Other writers are working on other files at the same time.

## Lesson file shape

Each lesson is its own file `src/content/modules/mN/lK.ts`:

```ts
import type { Lesson } from '../../types';
const lesson: Lesson = { ... };
export default lesson;
```

Module index files (`src/content/modules/mN/index.ts`) already exist and import `./l1`, `./l2` … — keep the
lesson numbering exactly as assigned.

Recommended step flow per lesson (6–9 steps):

1. `story` hook with Beep the robot (mascot) – what we will learn and why it matters.
2. `examples` – 3–6 everyday examples of the idea.
3. Interactive widget step(s) – the heart of the lesson (robot / order / spot / variables / decision / loop /
   function / list / code). 3–6 tasks per widget step, gently increasing in difficulty.
4. A second `story` or `walkthrough` that deepens the idea (Python appears here from Module 3 on).
5. Another interactive step (harder / application).
6. `quiz` – 4–6 questions. Every question has `hint`, `reteach` (a DIFFERENT everyday example) and
   `explanation`. At least two questions have an `easier` variant, at least one has a `challenge` variant.

Every lesson has:
- `teachBack` (“NOW YOU ARE THE TEACHER!”). The `example` explanation must itself contain at least `minIdeas`
  of the key ideas (the validator runs the checker on it). Give generous `words` lists that real children
  would type (e.g. “again”, “over and over”, “lots of times”, “repeat”).
- `guide` (TeacherGuide) – complete, warm, parent-friendly: read-aloud script (6–10 paragraphs), what to
  demonstrate, ≥6 questions mixing basic/thinking/application/challenge with answers, ≥3 common mistakes
  (mistake / why / fix), ≥2 offline activities, ≥2 exercises, ≥2 homework, ≥4 checklist items, an
  `ifStuck` alternative explanation with a completely different everyday example, an `extension` for fast
  learners, and `parentNotes` that explain EVERY technical word for a non-programmer parent.

## IDs

Every question / task / level / exercise id must be unique in the whole app. Prefix with the lesson id:
`m3-l2-q1`, `m3-l2-v1`, `m3-l2-c1`, `m2-l3-r4` … (projects: `p4-…`, practice: `px-…`, debug: `dbg-…`).

## Python rules (Module 3 onwards, projects, practice)

- Code is REALLY executed with Pyodide (CPython). Use only the standard library.
- Indent with 4 spaces. Keep programs tiny and readable. Use friendly names (`chocolates`, `score`).
- A `CodeExercise.solution` MUST pass its own `check` – the validator runs it.
- For programs that use `input()`, put answers in `check.inputs` and prefer `outputIncludes` over
  `expectedOutput` (the input prompt is printed without the typed answer, so lines join up).
- `testCode` runs after the child’s program in the same namespace; `__output__` holds the printed output.
  Write assertions with friendly messages: `assert score == 10, "score should end up as 10"`.
- Use `codeIncludes` to require the concept being taught (e.g. `['for ']`, `['def ']`, `['if ']`).
- Avoid `random` in checked exercises unless the check does not depend on the random value.
- `walkthrough.lines` must have exactly one explanation per line of `code` (blank lines included – explain
  them as “An empty line to keep things tidy.”). Walkthrough code must run without errors and without input().

## Robot levels

`forward`/`back` move one square relative to the direction Beep faces; `left`/`right` turn on the spot.
The level is solved when, after the last card, Beep stands on the goal having picked every item. The validator
BFS-checks that each level is solvable with its `commands`. Coordinates: x = column from left, y = row from top,
`N` = facing up the screen.

## Validate your work (do this before you finish)

```bash
export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH
cd /Users/suhail/Desktop/Suhail/AI-Testing/Claude/Teaching/logical-thinking
ONLY=<your path fragment, e.g. modules/m3> npx vitest run src/content/validate.test.ts
npx tsc -p tsconfig.app.json --noEmit 2>&1 | grep '<your path fragment>'
```

Fix every failure in YOUR files. Ignore type errors in files you do not own (other people are mid-edit).
When done, reply with: the files you wrote, a one-line summary per lesson, and anything in the schema you
wished you had (don’t change the schema yourself).

## Full curriculum (so your lessons fit the journey)

- **M1 Thinking Like a Programmer** – l1 Can You Teach a Robot? (done) · l2 Problems & Solutions (what is
  thinking, logic, a problem, a solution, an instruction) · l3 The Sandwich Challenge (scrambled sandwich
  instructions, step-by-step) · l4 Pattern Detective (2,4,6,8,? · 3,6,12,24,? · 1,4,9,16,? + shape patterns) ·
  l5 Find the Mistake (wrong & missing steps in real-life instructions) · l6 Big Problems, Small Pieces
  (decomposition)
- **M2 Algorithms** – l1 Algorithms Are Recipes · l2 What Goes In, What Comes Out (input/output) ·
  l3 Robot Maze Algorithms · l4 Treasure Hunts & Missing Steps
- **M3 Variables** – l1 Boxes With Names · l2 Changing What’s Inside · l3 Numbers and Words in Boxes ·
  l4 Your First Python Code (`chocolates = 5` / `print(chocolates)` – explain every line)
- **M4 Conditions** – l1 If It Rains… (if/else) · l2 Bigger, Smaller, Equal (comparisons) · l3 AND & OR ·
  l4 Decisions in Python (`if score >= 100: print("You win!") else: print("Try again!")`)
- **M5 Loops** – l1 Again and Again (repetition) · l2 Counting Loops (for/range) · l3 While Loops
  (loop conditions) · l4 Loops in Python
- **M6 Functions** – l1 Magic Machines (what & why) · l2 Build & Call Your Own (`def say_hello():`) ·
  l3 Machines With Inputs (parameters) · l4 Machines That Give Back (return values)
- **M7 Lists** – l1 One List, Many Things · l2 Counting From Zero (indexes) · l3 Add, Remove, Change ·
  l4 Looping Through Lists
- **M8 Putting It All Together** – l1 The Thinking Toolbox · l2 Mix & Match Challenges · l3 Mini Programs
- **M9 Python Programming** – l1 Hello, Python! (print, running code, comments) · l2 Numbers & Operators ·
  l3 Strings: Playing With Words · l4 Talking to Your Program (input, int) · l5 Decisions in Python
  (if/elif/else, and/or) · l6 Loops in Python (for, range, while, break) · l7 Functions in Python
  (def, parameters, return) · l8 Lists in Python · l9 Bug Hunting in Python (reading error messages)
- **M10 Projects** – p1 Number Guessing Game · p2 Calculator · p3 Quiz Game · p4 Rock-Paper-Scissors ·
  p5 Student Marks Calculator · p6 Shopping List · p7 Number Counter · p8 Simple Text Adventure ·
  p9 Quiz Scoreboard (no passwords) · p10 Maths Games Collection
- **Thinking Lab** (generated puzzles, 12 categories × 3 difficulties) and **Debugging Detective** (cases).
