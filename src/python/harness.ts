/**
 * Shared Python execution logic. Works with any Pyodide instance:
 *  - the browser Web Worker (src/python/worker.ts)
 *  - the main-thread fallback (src/python/runner.ts)
 *  - Node during tests (src/content/validate.test.ts)
 *
 * The child's code is real Python, compiled and executed by CPython (Pyodide/WebAssembly).
 */
import type { CodeCheck } from '../content/types';

export interface PyError {
  type: string; // e.g. 'NameError'
  message: string; // e.g. "name 'chocolate' is not defined"
  line: number | null; // 1-based line in the child's code
}

export interface ExecResult {
  output: string; // stdout + stderr text produced by the program
  error: PyError | null;
  /** Message from a failed testCode assertion (only when a check was run). */
  testFailure: string | null;
}

/** Minimal slice of the Pyodide API we rely on (keeps this file free of DOM/Node types). */
export interface PyLike {
  runPython(code: string, options?: { globals?: unknown }): unknown;
  globals: { get(name: string): any };
  setStdout(options: { write: (buf: Uint8Array) => number }): void;
  setStderr(options: { write: (buf: Uint8Array) => number }): void;
  setStdin(options: { stdin: () => string | null | undefined }): void;
}

const HARNESS = String.raw`
import sys, time, traceback, builtins

def __lt_run(src, ns, limit):
    state = {"start": time.time()}
    real_input = builtins.input

    def timed_input(prompt=""):
        try:
            return real_input(prompt)
        finally:
            state["start"] = time.time()

    if limit:
        ns["input"] = timed_input

        def tracer(frame, event, arg):
            if time.time() - state["start"] > limit:
                sys.settrace(None)
                raise TimeoutError("Your program ran for too long. Maybe a loop never stops?")
            return tracer

        sys.settrace(tracer)
    try:
        code = compile(src, "main.py", "exec")
        exec(code, ns)
        return None
    except SystemExit:
        return None
    except BaseException as e:
        line = None
        if isinstance(e, SyntaxError) and getattr(e, "filename", None) == "main.py":
            line = e.lineno
        else:
            for fr in traceback.extract_tb(e.__traceback__):
                if fr.filename == "main.py":
                    line = fr.lineno
        msg = str(e)
        if isinstance(e, SyntaxError):
            msg = e.msg
        return [type(e).__name__, msg, line]
    finally:
        sys.settrace(None)
        try:
            sys.stdout.flush()
            sys.stderr.flush()
        except Exception:
            pass

def __lt_test(src, ns, output):
    ns["__output__"] = output
    try:
        exec(compile(src, "check.py", "exec"), ns)
        return None
    except AssertionError as e:
        return str(e) or "Something is not quite right yet."
    except BaseException as e:
        return type(e).__name__ + ": " + str(e)
`;

const installed = new WeakSet<object>();

function ensureHarness(py: PyLike) {
  if (installed.has(py as object)) return;
  py.runPython(HARNESS);
  installed.add(py as object);
}

export interface ExecOptions {
  /** Called with each chunk of output as it is produced. */
  onOutput?: (text: string) => void;
  /** Returns the next line of input (without newline), or null when there is none. */
  readInput: () => string | null;
  /** Optional Python code run afterwards in the same namespace (see CodeCheck.testCode). */
  testCode?: string;
  /** Seconds before a runaway program is stopped (0 = no limit; used where interrupts are unavailable). */
  timeLimit?: number;
}

export function execute(py: PyLike, code: string, opts: ExecOptions): ExecResult {
  ensureHarness(py);
  const decoder = new TextDecoder();
  let output = '';
  const write = (buf: Uint8Array) => {
    const text = decoder.decode(buf);
    output += text;
    opts.onOutput?.(text);
    return buf.length;
  };
  py.setStdout({ write });
  py.setStderr({ write });
  py.setStdin({
    stdin: () => {
      const line = opts.readInput();
      if (line === null || line === undefined) return null;
      return line + '\n';
    },
  });

  const ns = py.globals.get('dict')();
  ns.set('__name__', '__main__');
  let error: PyError | null = null;
  let testFailure: string | null = null;
  try {
    const raw = py.globals.get('__lt_run')(code, ns, opts.timeLimit ?? 0);
    if (raw) {
      const arr = typeof raw.toJs === 'function' ? raw.toJs() : raw;
      error = { type: String(arr[0]), message: String(arr[1]), line: arr[2] == null ? null : Number(arr[2]) };
      raw.destroy?.();
    }
    if (!error && opts.testCode) {
      const res = py.globals.get('__lt_test')(opts.testCode, ns, output);
      if (res != null) testFailure = String(res);
    }
  } finally {
    ns.destroy?.();
  }
  return { output, error, testFailure };
}

/** Removes trailing spaces on each line and trailing blank lines. */
export function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.replace(/\s+$/, ''))
    .join('\n')
    .replace(/\n+$/, '');
}

export interface CheckVerdict {
  pass: boolean;
  /** Friendly messages explaining what is still missing. */
  problems: string[];
}

/** Compares a finished run (with check inputs) against a CodeCheck. */
export function judge(check: CodeCheck, code: string, result: ExecResult): CheckVerdict {
  const problems: string[] = [];
  if (result.error) {
    problems.push(`Your program stopped with an error (${result.error.type}). Fix it first, then check again.`);
    return { pass: false, problems };
  }
  const out = normalizeOutput(result.output);
  if (check.expectedOutput !== undefined && out !== normalizeOutput(check.expectedOutput)) {
    problems.push('The output is not exactly what we expected. Compare your output with the task carefully.');
  }
  for (const piece of check.outputIncludes ?? []) {
    if (!result.output.includes(piece)) problems.push(`The output should include: ${piece.trim() || JSON.stringify(piece)}`);
  }
  const codeNoComments = code
    .split('\n')
    .map((l) => l.replace(/#.*$/, ''))
    .join('\n');
  for (const piece of check.codeIncludes ?? []) {
    if (!codeNoComments.includes(piece)) problems.push(`Your code should use: ${piece.trim()}`);
  }
  if (result.testFailure) problems.push(result.testFailure);
  return { pass: problems.length === 0, problems };
}
