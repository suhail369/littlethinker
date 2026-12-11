import { useState } from 'react';
import type { FunctionTask } from '../../content/types';
import { runMachine, type MachineInput } from '../../engine/logic';
import { useStore } from '../../store/StoreProvider';
import { QuestionCard } from '../QuestionCard';
import { Button, CodeBlock, Feedback, cx } from '../ui';

const pyVal = (v: MachineInput) => (typeof v === 'number' ? String(v) : JSON.stringify(v));

/** Function machine: put inputs in, press the button, get an output. */
export function FunctionMachine({ task, onSolved }: { task: FunctionTask; onSolved: () => void }) {
  const { recordAnswer } = useStore();
  const m = task.machine;
  const [args, setArgs] = useState<string[]>(m.params.map((_, i) => (m.paramKinds[i] === 'number' ? '3' : '')));
  const [history, setHistory] = useState<{ call: string; out: MachineInput }[]>([]);
  const [spinning, setSpinning] = useState(false);
  const [output, setOutput] = useState<MachineInput | null>(null);
  const [reached, setReached] = useState(false);
  const [qDone, setQDone] = useState(false);
  const [err, setErr] = useState('');

  const call = () => {
    const parsed: MachineInput[] = [];
    for (let i = 0; i < m.params.length; i++) {
      if (m.paramKinds[i] === 'number') {
        if (args[i].trim() === '' || Number.isNaN(Number(args[i]))) return setErr(`“${m.params[i]}” needs a number.`);
        parsed.push(Number(args[i]));
      } else {
        if (args[i].trim() === '') return setErr(`Type something for “${m.params[i]}”.`);
        parsed.push(args[i].trim());
      }
    }
    setErr('');
    setSpinning(true);
    setOutput(null);
    setTimeout(() => {
      const out = runMachine(m, parsed);
      setSpinning(false);
      setOutput(out);
      setHistory((h) => [{ call: `${m.name}(${parsed.map(pyVal).join(', ')})`, out }, ...h].slice(0, 6));
      if (task.mode === 'use' && !reached && String(out) === String(task.targetOutput)) {
        setReached(true);
        recordAnswer(task.id, m.params.length ? 'parameters' : 'functions', true, { attempt: 1, silent: true });
        onSolved();
      }
    }, 650);
  };

  const showQuestion = task.mode === 'guess' && history.length >= 2 && !qDone && task.question;

  return (
    <div className="space-y-4">
      <p className="text-lg font-bold">🎯 {task.instruction}</p>
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="flex flex-col items-center">
          {/* input slots */}
          <div className="mb-[-6px] flex flex-wrap justify-center gap-3">
            {m.params.map((p, i) => (
              <label key={p} className="flex flex-col items-center text-sm font-bold">
                <span className="code-font">{p}</span>
                <input
                  value={args[i]}
                  onChange={(e) => setArgs((a) => a.map((x, k) => (k === i ? e.target.value : x)))}
                  inputMode={m.paramKinds[i] === 'number' ? 'numeric' : 'text'}
                  className="mt-1 w-28 rounded-t-xl border-2 border-b-0 border-rose-300 bg-white px-2 py-2 text-center text-lg font-black"
                  aria-label={`Input ${p}`}
                />
              </label>
            ))}
          </div>
          <div className="relative w-full max-w-xs rounded-[2rem] bg-gradient-to-b from-rose-300 to-rose-400 p-5 text-center shadow-lg">
            <div className={cx('mx-auto mb-2 text-5xl', spinning && 'animate-spin')} aria-hidden>⚙️</div>
            <div className="text-3xl" aria-hidden>{m.emoji}</div>
            <div className="code-font mt-1 rounded-xl bg-white/90 px-3 py-1 text-lg font-black text-rose-800">{m.name}()</div>
            <Button className="mt-3" onClick={call} disabled={spinning}>
              ▶ Run machine
            </Button>
          </div>
          <div className="mt-[-4px] min-h-16 w-56 rounded-b-2xl border-2 border-t-0 border-rose-300 bg-white p-3 text-center" aria-live="polite">
            <span className="text-xs font-bold uppercase text-ink-soft">Output</span>
            <div className="text-2xl font-black text-rose-700">{output === null ? (spinning ? '…' : '—') : String(output)}</div>
          </div>
          {err && <p className="mt-2 text-sm font-bold text-rose-600">{err}</p>}
        </div>
        <div className="space-y-3">
          {task.mode === 'guess' ? (
            <div className="rounded-2xl bg-ink p-4 text-center text-lg font-bold text-white">
              def {m.name}({m.params.join(', ')}):
              <br />
              <span className="text-3xl">❓❓❓</span>
              <p className="text-sm font-normal opacity-80">The code is secret! Test the machine to discover what it does.</p>
            </div>
          ) : (
            <CodeBlock code={`${m.code}\n\n${/\breturn\b/.test(m.code) ? 'result = ' : ''}${m.name}(${m.params.map((_, i) => (m.paramKinds[i] === 'number' ? args[i] || '?' : JSON.stringify(args[i]))).join(', ')})`} />
          )}
          <div className="rounded-2xl bg-white p-3 ring-1 ring-brand-100">
            <p className="text-sm font-bold uppercase tracking-wide text-ink-soft">Machine diary</p>
            {history.length === 0 && <p className="text-ink-soft">Nothing yet. Try the machine!</p>}
            <ul className="code-font text-base">
              {history.map((h, i) => (
                <li key={i}>
                  {h.call} → <b>{pyVal(h.out)}</b>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {task.mode === 'use' && reached && <Feedback kind="good">{task.success}</Feedback>}
      {task.mode === 'use' && !reached && history.length >= 3 && <Feedback kind="hint"><strong>Hint:</strong> {task.hint}</Feedback>}
      {task.mode === 'guess' && history.length < 2 && <Feedback kind="info">Run the machine at least twice with different inputs, then you can guess.</Feedback>}
      {showQuestion && (
        <div className="rounded-3xl bg-brand-50/60 p-4">
          <QuestionCard question={task.question!} onDone={() => { setQDone(true); onSolved(); }} />
        </div>
      )}
      {task.mode === 'guess' && qDone && <Feedback kind="good">{task.success}</Feedback>}
    </div>
  );
}
