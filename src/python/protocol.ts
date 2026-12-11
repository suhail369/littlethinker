import type { ExecResult } from './harness';

export type ToWorker =
  | { type: 'init'; indexURL: string; ctrl: SharedArrayBuffer; data: SharedArrayBuffer; interrupt: SharedArrayBuffer }
  | { type: 'run'; id: number; code: string; inputs?: string[]; testCode?: string };

export type FromWorker =
  | { type: 'ready' }
  | { type: 'load-error'; message: string }
  | { type: 'out'; id: number; text: string }
  | { type: 'input-request'; id: number }
  | { type: 'done'; id: number; result: ExecResult };

/** ctrl[0]: 0 = waiting, 1 = input available, 2 = cancelled. ctrl[1]: byte length. */
export const INPUT_BYTES = 16 * 1024;
