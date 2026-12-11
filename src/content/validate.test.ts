/**
 * Content validator. Run:  npm test            (everything)
 *                          ONLY=m4 npm test    (only files whose path contains "m4")
 *
 * Checks every lesson, project, puzzle generator, debug case and Python exercise:
 *  - answers point at real options, ids unique, guides complete
 *  - robot levels solvable, decision/function goals reachable
 *  - every Python solution REALLY runs (Pyodide in Node) and passes its own check
 *  - every model teach-back explanation passes the key-idea checker
 */
import { describe, it, expect, beforeAll } from 'vitest';
import { loadPyodide } from 'pyodide';
import type {
  CodeExercise,
  DebugCase,
  Lesson,
  Module,
  Project,
  Puzzle,
  PuzzleGenerator,
  Question,
  TeacherGuide,
  TeachBack,
  LabCategory,
  Difficulty,
} from './types';
import { shortestSolution, compress } from '../engine/robot';
import { assessExplanation, decisionGoalReachable, machineTargetReachable } from '../engine/logic';
import { execute, judge, type PyLike } from '../python/harness';

const ONLY = process.env.ONLY ?? '';
const pick = <T,>(files: Record<string, () => Promise<T>>) =>
  Object.entries(files).filter(([p]) => !ONLY || p.includes(ONLY));

const lessonFiles = pick(import.meta.glob<{ default: Lesson }>('./modules/*/l*.ts'));
const moduleFiles = pick(import.meta.glob<{ default: Module }>('./modules/*/index.ts'));
const projectFiles = pick(import.meta.glob<{ default: Project }>('./projects/p*.ts'));
const labFiles = pick(import.meta.glob<{ generators: Partial<Record<LabCategory, PuzzleGenerator>> }>('./lab/index.ts'));
const debugFiles = pick(import.meta.glob<{ debugCases: DebugCase[] }>('./debug/cases.ts'));
const practiceFiles = pick(import.meta.glob<{ pythonExercises: CodeExercise[] }>('./practice/exercises.ts'));

let py: PyLike;
beforeAll(async () => {
  py = (await loadPyodide()) as unknown as PyLike;
}, 120_000);

function runCode(code: string, inputs: string[] = [], testCode?: string) {
  const queue = [...inputs];
  return execute(py, code, { readInput: () => (queue.length ? queue.shift()! : null), testCode, timeLimit: 5 });
}

function checkExercise(ex: CodeExercise) {
  const res = runCode(ex.solution, ex.check.inputs, ex.check.testCode);
  const verdict = judge(ex.check, ex.solution, res);
  expect(verdict.problems, `Exercise ${ex.id}: solution fails its own check.\nOutput:\n${res.output}\nError: ${JSON.stringify(res.error)}`).toEqual([]);
  expect(ex.hints.length, `${ex.id} needs >= 2 hints`).toBeGreaterThanOrEqual(2);
  expect(ex.task.length).toBeGreaterThan(5);
  // Starter code must at least compile (it may be incomplete but should not be a syntax error unless intentionally a debugging task)
}

const allIds = new Map<string, string>();
function claimId(id: string, where: string) {
  expect(id, `id missing in ${where}`).toBeTruthy();
  const prev = allIds.get(id);
  expect(prev, `Duplicate id "${id}" in ${where} (also in ${prev})`).toBeUndefined();
  allIds.set(id, where);
}

function checkQuestion(q: Question, where: string) {
  claimId(q.id, where);
  expect(q.prompt.length, `${q.id} prompt`).toBeGreaterThan(3);
  expect(q.hint.length, `${q.id} hint`).toBeGreaterThan(3);
  expect(q.explanation.length, `${q.id} explanation`).toBeGreaterThan(3);
  if (q.kind === 'choice') {
    expect(q.options && q.options.length >= 2, `${q.id} needs >= 2 options`).toBe(true);
    expect(Number.isInteger(q.answer), `${q.id} choice answer must be an index`).toBe(true);
    expect(q.answer as number, `${q.id} answer index out of range`).toBeLessThan(q.options!.length);
    expect(q.answer as number).toBeGreaterThanOrEqual(0);
    expect(new Set(q.options).size, `${q.id} duplicate options`).toBe(q.options!.length);
  } else if (q.kind === 'number') {
    expect(typeof q.answer, `${q.id} number answer`).toBe('number');
  } else {
    expect(typeof q.answer, `${q.id} text answer`).toBe('string');
  }
  if (q.easier) checkQuestion(q.easier, where);
  if (q.challenge) checkQuestion(q.challenge, where);
}

function checkGuide(g: TeacherGuide, where: string) {
  expect(g.objective.length, `${where} objective`).toBeGreaterThan(10);
  expect(g.script.length, `${where} script paragraphs`).toBeGreaterThanOrEqual(5);
  expect(g.demonstrate.length, `${where} demonstrate`).toBeGreaterThanOrEqual(2);
  expect(g.questions.length, `${where} questions`).toBeGreaterThanOrEqual(5);
  const levels = new Set(g.questions.map((q) => q.level));
  expect(levels.size, `${where} question levels should mix basic/thinking/application/challenge`).toBeGreaterThanOrEqual(3);
  expect(g.mistakes.length, `${where} mistakes`).toBeGreaterThanOrEqual(3);
  expect(g.offline.length, `${where} offline`).toBeGreaterThanOrEqual(2);
  expect(g.exercises.length, `${where} exercises`).toBeGreaterThanOrEqual(2);
  expect(g.homework.length, `${where} homework`).toBeGreaterThanOrEqual(2);
  expect(g.checklist.length, `${where} checklist`).toBeGreaterThanOrEqual(4);
  expect(g.parentNotes.length, `${where} parentNotes`).toBeGreaterThanOrEqual(1);
  expect(g.materials.length, `${where} materials`).toBeGreaterThanOrEqual(1);
  expect(g.ifStuck.length, `${where} ifStuck`).toBeGreaterThan(20);
  expect(g.extension.length, `${where} extension`).toBeGreaterThan(10);
  expect(g.minutes).toBeGreaterThan(0);
}

function checkTeachBack(tb: TeachBack, where: string) {
  expect(tb.keyIdeas.length, `${where} keyIdeas`).toBeGreaterThanOrEqual(2);
  expect(tb.minIdeas).toBeLessThanOrEqual(tb.keyIdeas.length);
  expect(tb.cards.length, `${where} cards`).toBeGreaterThanOrEqual(3);
  expect(tb.distractorCards.length, `${where} distractorCards`).toBeGreaterThanOrEqual(1);
  expect(tb.guided.length, `${where} guided`).toBeGreaterThanOrEqual(2);
  tb.guided.forEach((q) => checkQuestion(q, where));
  const verdict = assessExplanation(tb, tb.example);
  expect(verdict.pass, `${where}: the model example explanation should pass the key-idea checker (found ${verdict.found.join(', ')})`).toBe(true);
}

describe.runIf(lessonFiles.length > 0)('lessons', () => {
  for (const [path, load] of lessonFiles) {
    it(path, async () => {
      const lesson = (await load()).default;
      const dir = path.split('/')[2];
      expect(lesson.moduleId, `${path}: moduleId should be ${dir}`).toBe(dir);
      expect(lesson.id.startsWith(`${dir}-l`), `${path}: id`).toBe(true);
      expect(lesson.steps.length, `${path}: steps`).toBeGreaterThanOrEqual(3);
      const interactive = lesson.steps.filter((s) => s.type !== 'story' && s.type !== 'examples' && s.type !== 'walkthrough');
      expect(interactive.length, `${path}: needs interactive steps`).toBeGreaterThanOrEqual(1);
      checkGuide(lesson.guide, path);
      if (lesson.teachBack) checkTeachBack(lesson.teachBack, path);

      for (const step of lesson.steps) {
        switch (step.type) {
          case 'story':
            expect(step.paragraphs.length).toBeGreaterThanOrEqual(1);
            break;
          case 'examples':
            expect(step.cards.length).toBeGreaterThanOrEqual(2);
            break;
          case 'quiz':
            expect(step.questions.length).toBeGreaterThanOrEqual(1);
            step.questions.forEach((q) => checkQuestion(q, path));
            break;
          case 'robot':
            for (const lvl of step.levels) {
              claimId(lvl.id, path);
              const inside = (p: { x: number; y: number }) => p.x >= 0 && p.y >= 0 && p.x < lvl.cols && p.y < lvl.rows;
              expect(inside(lvl.start) && inside(lvl.goal), `${lvl.id} start/goal inside board`).toBe(true);
              for (const it of lvl.items ?? []) expect(inside(it), `${lvl.id} item inside`).toBe(true);
              if ((lvl.items ?? []).length) expect(lvl.commands, `${lvl.id} has items so needs 'pick'`).toContain('pick');
              const sol = shortestSolution(lvl);
              expect(sol, `${lvl.id} must be solvable with its commands`).not.toBeNull();
              if (lvl.strict && lvl.maxCards) {
                const n = lvl.allowRepeat ? compress(sol!).length : sol!.length;
                expect(n, `${lvl.id} strict maxCards too small (shortest ${n})`).toBeLessThanOrEqual(lvl.maxCards);
              }
            }
            break;
          case 'order':
            for (const t of step.tasks) {
              claimId(t.id, path);
              expect(t.steps.length).toBeGreaterThanOrEqual(3);
              expect(new Set(t.steps).size, `${t.id} duplicate steps`).toBe(t.steps.length);
            }
            break;
          case 'spot':
            for (const t of step.tasks) {
              claimId(t.id, path);
              const max = t.mode === 'wrong-line' ? t.lines.length - 1 : t.lines.length;
              expect(t.answer, `${t.id} answer range`).toBeLessThanOrEqual(max);
              expect(t.answer).toBeGreaterThanOrEqual(0);
              expect(t.fixAnswer, `${t.id} fixAnswer`).toBeLessThan(t.fixOptions.length);
            }
            break;
          case 'variables':
            for (const t of step.tasks) {
              claimId(t.id, path);
              for (const g of t.goal) expect(g.name, `${t.id} goal name`).toMatch(/^[a-z_][a-z0-9_]*$/);
            }
            break;
          case 'decision':
            for (const t of step.tasks) {
              claimId(t.id, path);
              expect(decisionGoalReachable(t), `${t.id} goal '${t.goal}' must be reachable with the sliders`).toBe(true);
              expect(t.variable.start).toBeGreaterThanOrEqual(t.variable.min);
              expect(t.variable.start).toBeLessThanOrEqual(t.variable.max);
              if (t.question) checkQuestion(t.question, path);
            }
            break;
          case 'loop':
            for (const t of step.tasks) {
              claimId(t.id, path);
              if (t.mode === 'count') expect(Array.isArray(t.target), `${t.id} count target must be number[]`).toBe(true);
              else expect(typeof t.target, `${t.id} target must be a number`).toBe('number');
              if (t.mode === 'while') {
                expect(t.whileVar && t.whileStart !== undefined && t.whileStep, `${t.id} while settings`).toBeTruthy();
                expect(t.whileStep!).toBeGreaterThan(0);
              }
            }
            break;
          case 'function':
            for (const t of step.tasks) {
              claimId(t.id, path);
              expect(t.machine.params.length).toBe(t.machine.paramKinds.length);
              if (t.mode === 'use') {
                expect(t.targetOutput, `${t.id} use-mode needs targetOutput`).toBeDefined();
                expect(machineTargetReachable(t.machine, t.targetOutput!), `${t.id} target must be reachable`).toBe(true);
              } else {
                expect(t.question, `${t.id} guess-mode needs question`).toBeDefined();
              }
              if (t.question) checkQuestion(t.question, path);
              // machine code must be valid Python defining the function
              const res = runCode(t.machine.code);
              expect(res.error, `${t.id} machine.code must be valid Python`).toBeNull();
            }
            break;
          case 'list':
            for (const t of step.tasks) {
              claimId(t.id, path);
              const have = new Set([...t.start, ...t.palette]);
              for (const g of t.goal) expect(have.has(g), `${t.id}: goal item ${g} must come from start or palette`).toBe(true);
              if (t.findItem) expect(t.start).toContain(t.findItem);
              expect(t.ops.length).toBeGreaterThanOrEqual(1);
            }
            break;
          case 'code':
            for (const ex of step.exercises) {
              claimId(ex.id, path);
              checkExercise(ex);
            }
            break;
          case 'walkthrough': {
            const n = step.code.split('\n').length;
            expect(step.lines.length, `${path} walkthrough: one explanation per code line (${n} lines)`).toBe(n);
            const res = runCode(step.code);
            expect(res.error, `${path} walkthrough code should run without errors`).toBeNull();
            break;
          }
        }
      }
    }, 60_000);
  }
});

describe.runIf(moduleFiles.length > 0)('modules', () => {
  for (const [path, load] of moduleFiles) {
    it(path, async () => {
      const m = (await load()).default;
      expect(m.lessons.length).toBeGreaterThanOrEqual(1);
      m.lessons.forEach((l) => expect(l.moduleId).toBe(m.id));
    });
  }
});

describe.runIf(projectFiles.length > 0)('projects', () => {
  for (const [path, load] of projectFiles) {
    it(path, async () => {
      const p = (await load()).default;
      checkGuide(p.guide, path);
      expect(p.steps.length, `${path} steps`).toBeGreaterThanOrEqual(3);
      expect(p.challenges.length, `${path} challenges`).toBeGreaterThanOrEqual(3);
      expect(p.plan.length).toBeGreaterThanOrEqual(2);
      const res = runCode(p.solution, p.check.inputs, p.check.testCode);
      const verdict = judge(p.check, p.solution, res);
      expect(verdict.problems, `${path} solution must pass its check.\nOutput:\n${res.output}\nError: ${JSON.stringify(res.error)}`).toEqual([]);
      const starter = runCode(p.starter, p.check.inputs);
      expect(starter.error?.type, `${path} starter should not be a SyntaxError`).not.toBe('SyntaxError');
    }, 60_000);
  }
});

function checkPuzzle(p: Puzzle, cat: string) {
  const where = `${cat}/${p.id}`;
  expect(p.category).toBe(cat);
  expect(p.hints.length, `${where} hints`).toBeGreaterThanOrEqual(2);
  expect(p.explanation.length, `${where} explanation`).toBeGreaterThan(5);
  switch (p.kind) {
    case 'choice':
      expect(p.options!.length).toBeGreaterThanOrEqual(2);
      expect(new Set(p.options).size, `${where} duplicate options ${JSON.stringify(p.options)}`).toBe(p.options!.length);
      expect(Number.isInteger(p.answer)).toBe(true);
      expect(p.answer as number).toBeLessThan(p.options!.length);
      break;
    case 'number':
      expect(typeof p.answer).toBe('number');
      expect(Number.isFinite(p.answer as number)).toBe(true);
      break;
    case 'text':
      expect(typeof p.answer).toBe('string');
      break;
    case 'order':
      expect(p.items!.length).toBeGreaterThanOrEqual(3);
      expect(new Set(p.items).size).toBe(p.items!.length);
      break;
    case 'spot':
      expect(p.spot!.wrong).toBeLessThan(p.spot!.lines.length);
      expect(p.spot!.fixAnswer).toBeLessThan(p.spot!.fixOptions.length);
      break;
    case 'sudoku': {
      const s = p.sudoku!;
      const n = s.size;
      for (let r = 0; r < n; r++) {
        expect(new Set(s.solution[r]).size).toBe(n);
        expect(new Set(s.solution.map((row) => row[r])).size).toBe(n);
        for (let c = 0; c < n; c++) if (s.givens[r][c]) expect(s.givens[r][c]).toBe(s.solution[r][c]);
      }
      break;
    }
    case 'maze': {
      const m = p.maze!;
      // BFS reachability
      const seen = new Set<string>([`${m.start.x},${m.start.y}`]);
      const q = [m.start];
      while (q.length) {
        const c = q.shift()!;
        const o = m.open[c.y][c.x];
        const nb = [
          o.n && { x: c.x, y: c.y - 1 },
          o.s && { x: c.x, y: c.y + 1 },
          o.e && { x: c.x + 1, y: c.y },
          o.w && { x: c.x - 1, y: c.y },
        ].filter(Boolean) as { x: number; y: number }[];
        for (const n of nb) {
          const k = `${n.x},${n.y}`;
          if (!seen.has(k) && n.x >= 0 && n.y >= 0 && n.x < m.cols && n.y < m.rows) {
            seen.add(k);
            q.push(n);
          }
        }
      }
      expect(seen.has(`${m.goal.x},${m.goal.y}`), `${where} maze goal reachable`).toBe(true);
      break;
    }
    case 'memory':
      for (const i of p.memory!.sequence) {
        if (p.memory!.mode === 'sequence') expect(i).toBeLessThan(p.memory!.symbols.length);
        else expect(i).toBeLessThan((p.memory!.gridSize ?? 3) ** 2);
      }
      break;
  }
}

describe.runIf(labFiles.length > 0)('thinking lab generators', () => {
  for (const [path, load] of labFiles) {
    it(path, async () => {
      const { generators } = await load();
      const cats: LabCategory[] = [
        'number-patterns', 'logic', 'sudoku', 'maze', 'memory', 'pattern-recognition',
        'detective', 'math-reasoning', 'sequencing', 'debugging', 'deduction', 'decomposition',
      ];
      for (const cat of cats) {
        const gen = generators[cat];
        expect(gen, `generator for ${cat}`).toBeTruthy();
        for (const d of [1, 2, 3] as Difficulty[]) {
          const prompts = new Set<string>();
          for (let seed = 1; seed <= 40; seed++) {
            let s = seed * 9301 + d * 49297;
            const rng = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
            const p = gen!(d, rng);
            checkPuzzle(p, cat);
            expect(p.difficulty).toBe(d);
            prompts.add(JSON.stringify([p.prompt, p.clues, p.options, p.items, p.sudoku?.givens, p.maze?.open, p.memory?.sequence, p.spot?.lines]));
          }
          expect(prompts.size, `${cat} difficulty ${d}: 40 seeds should give >= 12 different puzzles`).toBeGreaterThanOrEqual(12);
        }
      }
    }, 60_000);
  }
});

describe.runIf(debugFiles.length > 0)('debugging detective', () => {
  for (const [path, load] of debugFiles) {
    it(path, async () => {
      const { debugCases } = await load();
      expect(debugCases.length).toBeGreaterThanOrEqual(30);
      for (const c of debugCases) {
        claimId(c.id, path);
        expect(c.bugLine, c.id).toBeLessThan(c.lines.length);
        expect(c.fixAnswer, c.id).toBeLessThan(c.fixOptions.length);
        if (c.stage === 'python') {
          expect(c.buggyCode && c.fixedCode, `${c.id} python cases need buggyCode + fixedCode`).toBeTruthy();
          const bad = runCode(c.buggyCode!);
          const good = runCode(c.fixedCode!);
          expect(good.error, `${c.id} fixedCode must run without error`).toBeNull();
          expect(bad.error !== null || bad.output !== good.output, `${c.id} buggyCode must behave differently`).toBe(true);
        }
      }
      const stages = new Set(debugCases.map((c) => c.stage));
      expect(stages.size).toBe(6);
    }, 120_000);
  }
});

describe.runIf(practiceFiles.length > 0)('python practice exercises', () => {
  for (const [path, load] of practiceFiles) {
    it(path, async () => {
      const { pythonExercises } = await load();
      expect(pythonExercises.length).toBeGreaterThanOrEqual(30);
      for (const ex of pythonExercises) {
        claimId(ex.id, path);
        checkExercise(ex);
      }
    }, 120_000);
  }
});
