import type { CompareOp, DecisionTask, FunctionMachine, MachineRule, TeachBack } from '../content/types';

// ---------------------------------------------------------------- decisions

export function compare(a: number, op: CompareOp, b: number): boolean {
  switch (op) {
    case '>': return a > b;
    case '<': return a < b;
    case '>=': return a >= b;
    case '<=': return a <= b;
    case '==': return a === b;
    case '!=': return a !== b;
  }
}

/** Child-friendly reading of an operator. */
export const OP_WORDS: Record<CompareOp, string> = {
  '>': 'is greater than',
  '<': 'is less than',
  '>=': 'is greater than or equal to',
  '<=': 'is less than or equal to',
  '==': 'is equal to',
  '!=': 'is not equal to',
};

export function evaluateDecision(task: DecisionTask, v1: number, v2?: number) {
  const first = compare(v1, task.op, task.value);
  if (!task.second) return { first, second: undefined as boolean | undefined, result: first };
  const second = compare(v2 ?? task.second.variable.start, task.second.op, task.second.value);
  const result = task.second.join === 'and' ? first && second : first || second;
  return { first, second, result };
}

function range(min: number, max: number, step = 1) {
  const out: number[] = [];
  for (let v = min; v <= max + 1e-9; v += step) out.push(Math.round(v * 1000) / 1000);
  return out;
}

/** True if some slider position(s) reach the task's goal branch. */
export function decisionGoalReachable(task: DecisionTask): boolean {
  const want = task.goal === 'if';
  const a = range(task.variable.min, task.variable.max, task.variable.step ?? 1);
  if (!task.second) return a.some((v) => evaluateDecision(task, v).result === want);
  const b = range(task.second.variable.min, task.second.variable.max, task.second.variable.step ?? 1);
  return a.some((v1) => b.some((v2) => evaluateDecision(task, v1, v2).result === want));
}

/** Python source for a decision task, e.g. if score >= 100: ... */
export function decisionCode(task: DecisionTask): string {
  const cond = task.second
    ? `${task.variable.name} ${task.op} ${task.value} ${task.second.join} ${task.second.variable.name} ${task.second.op} ${task.second.value}`
    : `${task.variable.name} ${task.op} ${task.value}`;
  return `if ${cond}:\n    print(${JSON.stringify(task.ifText)})\nelse:\n    print(${JSON.stringify(task.elseText)})`;
}

// ---------------------------------------------------------------- function machines

export type MachineInput = number | string;

export function applyRule(rule: MachineRule, params: string[], args: MachineInput[]): MachineInput {
  const nums = args.map((a) => (typeof a === 'number' ? a : Number(a)));
  switch (rule.kind) {
    case 'add': return nums[0] + rule.n;
    case 'subtract': return nums[0] - rule.n;
    case 'multiply': return nums[0] * rule.n;
    case 'square': return nums[0] * nums[0];
    case 'sum': return nums.reduce((s, n) => s + n, 0);
    case 'biggest': return Math.max(...nums);
    case 'template':
      return params.reduce((txt, p, i) => txt.split(`{${p}}`).join(String(args[i] ?? '')), rule.template);
  }
}

export function runMachine(m: FunctionMachine, args: MachineInput[]): MachineInput {
  return applyRule(m.rule, m.params, args);
}

/** Can some input produce the target? Numbers: searched in -50..200; text: template pattern match. */
export function machineTargetReachable(m: FunctionMachine, target: MachineInput): boolean {
  if (m.params.length === 0) return String(runMachine(m, [])) === String(target);
  if (m.rule.kind === 'template') {
    const escaped = m.rule.template.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    let pattern = escaped;
    for (const p of m.params) pattern = pattern.split(`\\{${p}\\}`).join('(.+)');
    return new RegExp(`^${pattern}$`).test(String(target));
  }
  const vals = range(-50, 200);
  if (m.params.length === 1) return vals.some((v) => runMachine(m, [v]) === target);
  const small = range(-20, 60);
  return small.some((a) => small.some((b) => runMachine(m, m.params.length === 2 ? [a, b] : [a, b, b]) === target));
}

// ---------------------------------------------------------------- teach back

export interface TeachBackVerdict {
  found: string[]; // labels of key ideas found
  missing: string[];
  pass: boolean;
}

function normalize(text: string) {
  return ` ${text.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ')} `;
}

/** Checks whether an explanation contains the key ideas (not an exact sentence). */
export function assessExplanation(tb: TeachBack, text: string): TeachBackVerdict {
  const t = normalize(text);
  const found: string[] = [];
  const missing: string[] = [];
  for (const idea of tb.keyIdeas) {
    const hit = idea.words.some((w) => {
      const word = normalize(w).trim();
      return word.length > 0 && t.includes(word.length <= 3 ? ` ${word} ` : word);
    });
    (hit ? found : missing).push(idea.label);
  }
  const words = t.trim().split(' ').filter(Boolean).length;
  return { found, missing, pass: found.length >= tb.minIdeas && words >= 6 };
}
