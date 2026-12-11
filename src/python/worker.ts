/// <reference lib="webworker" />
import { execute, type PyLike } from './harness';
import type { FromWorker, ToWorker } from './protocol';

declare const self: DedicatedWorkerGlobalScope;

let py: (PyLike & { setInterruptBuffer(b: Uint8Array): void; checkInterrupt(): void }) | null = null;
let ctrl: Int32Array;
let data: Uint8Array;
let interrupt: Uint8Array;

const post = (m: FromWorker) => self.postMessage(m);

self.onmessage = async (ev: MessageEvent<ToWorker>) => {
  const msg = ev.data;
  if (msg.type === 'init') {
    ctrl = new Int32Array(msg.ctrl);
    data = new Uint8Array(msg.data);
    interrupt = new Uint8Array(msg.interrupt);
    try {
      const mod = await import(/* @vite-ignore */ `${msg.indexURL}pyodide.mjs`);
      py = await mod.loadPyodide({ indexURL: msg.indexURL });
      py!.setInterruptBuffer(interrupt);
      post({ type: 'ready' });
    } catch (e) {
      post({ type: 'load-error', message: String(e) });
    }
    return;
  }
  if (msg.type === 'run' && py) {
    const { id } = msg;
    interrupt[0] = 0;
    const queue = msg.inputs ? [...msg.inputs] : null;
    const decoder = new TextDecoder();
    const result = execute(py, msg.code, {
      testCode: msg.testCode,
      onOutput: (text) => post({ type: 'out', id, text }),
      readInput: () => {
        if (queue) return queue.length ? queue.shift()! : null;
        Atomics.store(ctrl, 0, 0);
        post({ type: 'input-request', id });
        Atomics.wait(ctrl, 0, 0);
        if (Atomics.load(ctrl, 0) === 2) {
          Atomics.store(ctrl, 0, 0);
          return null; // cancelled: the interrupt flag makes Python stop
        }
        const len = Atomics.load(ctrl, 1);
        const text = decoder.decode(data.slice(0, len));
        Atomics.store(ctrl, 0, 0);
        return text;
      },
    });
    post({ type: 'done', id, result });
  }
};
