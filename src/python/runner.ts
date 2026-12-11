/**
 * PythonRunner – runs children's code with real CPython (Pyodide / WebAssembly).
 *
 * Preferred mode: a Web Worker + SharedArrayBuffer (needs cross-origin isolation, which the Vite
 * dev/preview servers provide). This keeps the page responsive, lets input() pause for an answer
 * typed into the output panel, and lets the Stop button interrupt runaway loops.
 *
 * Fallback mode (if the page is not cross-origin isolated, e.g. some static hosts): Pyodide runs on
 * the main thread, input() uses a browser prompt, and a time limit stops runaway loops.
 */
import { execute, type ExecResult, type PyLike } from './harness';
import { INPUT_BYTES, type FromWorker, type ToWorker } from './protocol';

export type RunnerStatus = 'idle' | 'loading' | 'ready' | 'failed';

export interface RunOptions {
  /** When given, input() reads these lines (automatic checking) instead of asking the child. */
  inputs?: string[];
  testCode?: string;
  onOutput: (text: string) => void;
  /** Called when the program is waiting for the child to type an answer (worker mode). */
  onInputRequest?: () => void;
}

type Listener = (s: RunnerStatus) => void;

function indexURL() {
  return new URL('pyodide/', document.baseURI).href;
}

class PythonRunner {
  status: RunnerStatus = 'idle';
  mode: 'worker' | 'main' = typeof SharedArrayBuffer !== 'undefined' && globalThis.crossOriginIsolated ? 'worker' : 'main';
  error = '';
  private listeners = new Set<Listener>();
  private readyPromise: Promise<void> | null = null;

  // worker mode
  private worker: Worker | null = null;
  private ctrl!: Int32Array;
  private data!: Uint8Array;
  private interrupt!: Uint8Array;
  private runId = 0;
  private current: { id: number; opts: RunOptions; resolve: (r: ExecResult) => void; stopped: boolean } | null = null;

  // main-thread mode
  private py: PyLike | null = null;

  subscribe(fn: Listener) {
    this.listeners.add(fn);
    return () => void this.listeners.delete(fn);
  }
  private setStatus(s: RunnerStatus) {
    this.status = s;
    this.listeners.forEach((fn) => fn(s));
  }

  /** Starts loading Python (about 13 MB the first time, then cached by the browser). */
  load(): Promise<void> {
    if (this.readyPromise) return this.readyPromise;
    this.setStatus('loading');
    this.readyPromise = (this.mode === 'worker' ? this.loadWorker() : this.loadMain()).then(
      () => this.setStatus('ready'),
      (e) => {
        this.error = String(e);
        this.readyPromise = null;
        this.setStatus('failed');
        throw e;
      },
    );
    return this.readyPromise;
  }

  private loadWorker(): Promise<void> {
    return new Promise((resolve, reject) => {
      const ctrlBuf = new SharedArrayBuffer(8);
      const dataBuf = new SharedArrayBuffer(INPUT_BYTES);
      const intBuf = new SharedArrayBuffer(1);
      this.ctrl = new Int32Array(ctrlBuf);
      this.data = new Uint8Array(dataBuf);
      this.interrupt = new Uint8Array(intBuf);
      const w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
      this.worker = w;
      w.onmessage = (ev: MessageEvent<FromWorker>) => {
        const m = ev.data;
        if (m.type === 'ready') resolve();
        else if (m.type === 'load-error') reject(new Error(m.message));
        else if (m.type === 'out' && this.current?.id === m.id) this.current.opts.onOutput(m.text);
        else if (m.type === 'input-request' && this.current?.id === m.id) this.current.opts.onInputRequest?.();
        else if (m.type === 'done' && this.current?.id === m.id) {
          const cur = this.current;
          this.current = null;
          if (cur.stopped && m.result.error?.type === 'EOFError') {
            m.result.error = { type: 'KeyboardInterrupt', message: '', line: null };
          }
          cur.resolve(m.result);
        }
      };
      w.onerror = (e) => reject(new Error(e.message || 'Python worker failed to start'));
      const init: ToWorker = { type: 'init', indexURL: indexURL(), ctrl: ctrlBuf, data: dataBuf, interrupt: intBuf };
      w.postMessage(init);
    });
  }

  private async loadMain(): Promise<void> {
    const mod = await import(/* @vite-ignore */ `${indexURL()}pyodide.mjs`);
    this.py = (await mod.loadPyodide({ indexURL: indexURL() })) as PyLike;
  }

  get running() {
    return this.current !== null;
  }

  async run(code: string, opts: RunOptions): Promise<ExecResult> {
    await this.load();
    if (this.mode === 'main') return this.runMain(code, opts);
    if (this.current) this.stop();
    const id = ++this.runId;
    return new Promise<ExecResult>((resolve) => {
      this.current = { id, opts, resolve, stopped: false };
      const msg: ToWorker = { type: 'run', id, code, inputs: opts.inputs, testCode: opts.testCode };
      this.worker!.postMessage(msg);
    });
  }

  private runMain(code: string, opts: RunOptions): ExecResult {
    const queue = opts.inputs ? [...opts.inputs] : null;
    let lastLine = '';
    return execute(this.py!, code, {
      testCode: opts.testCode,
      timeLimit: 8,
      onOutput: (t) => {
        lastLine = (lastLine + t).split('\n').pop() ?? '';
        opts.onOutput(t);
      },
      readInput: () => {
        if (queue) return queue.length ? queue.shift()! : null;
        const answer = window.prompt(lastLine || 'Your program is asking a question:');
        if (answer !== null) opts.onOutput(answer + '\n');
        lastLine = '';
        return answer;
      },
    });
  }

  /** Sends the child's typed answer to a waiting input(). */
  provideInput(text: string) {
    if (this.mode !== 'worker' || !this.current) return;
    const bytes = new TextEncoder().encode(text).slice(0, INPUT_BYTES);
    this.data.set(bytes);
    Atomics.store(this.ctrl, 1, bytes.length);
    Atomics.store(this.ctrl, 0, 1);
    Atomics.notify(this.ctrl, 0);
  }

  /** Stops the running program (worker mode). If Python does not stop quickly, restarts the worker. */
  stop() {
    if (this.mode !== 'worker' || !this.current) return;
    const cur = this.current;
    cur.stopped = true;
    this.interrupt[0] = 2; // SIGINT → KeyboardInterrupt
    Atomics.store(this.ctrl, 0, 2);
    Atomics.notify(this.ctrl, 0);
    setTimeout(() => {
      if (this.current === cur) {
        this.worker?.terminate();
        this.worker = null;
        this.current = null;
        this.readyPromise = null;
        this.setStatus('idle');
        cur.resolve({ output: '', error: { type: 'KeyboardInterrupt', message: '', line: null }, testFailure: null });
        void this.load();
      }
    }, 1500);
  }
}

export const python = new PythonRunner();
