import { describe, it, expect, beforeAll } from 'vitest';
import { loadPyodide } from 'pyodide';
import { execute, judge, type PyLike } from './harness';

let py: PyLike;
beforeAll(async () => {
  py = (await loadPyodide()) as unknown as PyLike;
});

const run = (code: string, inputs: string[] = [], testCode?: string) => {
  const q = [...inputs];
  return execute(py, code, { readInput: () => (q.length ? q.shift()! : null), testCode, timeLimit: 3 });
};

describe('python harness', () => {
  it('runs print', () => {
    expect(run('chocolates = 5\nprint(chocolates)').output).toBe('5\n');
  });
  it('feeds input() and shows the prompt', () => {
    const r = run('name = input("Name? ")\nprint("Hi", name)', ['Sam']);
    expect(r.output).toBe('Name? Hi Sam\n');
  });
  it('reports error type and line', () => {
    const r = run('x = 1\nprint(chocolate)');
    expect(r.error).toEqual({ type: 'NameError', message: "name 'chocolate' is not defined", line: 2 });
  });
  it('reports syntax errors with line', () => {
    const r = run('print("hi")\nif x > 3\n    print(x)');
    expect(r.error?.type).toBe('SyntaxError');
    expect(r.error?.line).toBe(2);
  });
  it('stops runaway loops', () => {
    const r = run('while True:\n    pass');
    expect(r.error?.type).toBe('TimeoutError');
  });
  it('runs test code with __output__', () => {
    const r = run('total = 3 + 4\nprint(total)', [], "assert total == 7, 'total should be 7'\nassert '7' in __output__");
    expect(r.testFailure).toBeNull();
    const bad = run('total = 3 + 3', [], "assert total == 7, 'total should be 7'");
    expect(bad.testFailure).toBe('total should be 7');
  });
  it('judges output', () => {
    const code = 'for i in range(3):\n    print(i)';
    expect(judge({ expectedOutput: '0\n1\n2', codeIncludes: ['for '] }, code, run(code)).pass).toBe(true);
    expect(judge({ outputIncludes: ['5'] }, code, run(code)).pass).toBe(false);
  });
  it('isolates runs from each other', () => {
    run('secret = 42');
    expect(run('print(secret)').error?.type).toBe('NameError');
  });
});
