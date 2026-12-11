import { useEffect, useState } from 'react';
import type { DecisionTask, DecisionVariable } from '../../content/types';
import { decisionCode, evaluateDecision, OP_WORDS } from '../../engine/logic';
import { useStore } from '../../store/StoreProvider';
import { QuestionCard } from '../QuestionCard';
import { CodeBlock, Feedback, cx } from '../ui';

function Slider({ v, value, onChange }: { v: DecisionVariable; value: number; onChange: (n: number) => void }) {
  return (
    <label className="block rounded-2xl bg-white p-4 ring-1 ring-brand-100">
      <span className="flex items-center justify-between text-lg font-bold">
        <span>
          <span aria-hidden>{v.emoji}</span> {v.label} <span className="code-font text-sm text-ink-soft">({v.name})</span>
        </span>
        <span className="rounded-xl bg-brand-50 px-3 py-1 text-2xl font-black text-brand-700">{value}</span>
      </span>
      <input
        type="range"
        min={v.min}
        max={v.max}
        step={v.step ?? 1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-[var(--color-brand-500)]"
        aria-label={v.label}
      />
      <span className="flex justify-between text-xs text-ink-soft">
        <span>{v.min}</span>
        <span>{v.max}</span>
      </span>
    </label>
  );
}

/** IF / ELSE decision game: move the slider(s), watch which branch runs. */
export function DecisionGame({ task, onSolved }: { task: DecisionTask; onSolved: () => void }) {
  const { recordAnswer } = useStore();
  const [a, setA] = useState(task.variable.start);
  const [b, setB] = useState(task.second?.variable.start ?? 0);
  const [moved, setMoved] = useState(false);
  const [reached, setReached] = useState(false);
  const [qDone, setQDone] = useState(false);
  const ev = evaluateDecision(task, a, b);
  const goalNow = (task.goal === 'if') === ev.result;

  const change = (fn: (n: number) => void) => (n: number) => {
    fn(n);
    setMoved(true);
  };
  useEffect(() => {
    if (moved && goalNow && !reached) {
      setReached(true);
      recordAnswer(task.id, 'conditions', true, { attempt: 1, silent: true });
      if (!task.question) onSolved();
    }
  }, [moved, goalNow, reached, task, onSolved, recordAnswer]);

  const tf = (x: boolean) => (x ? <span className="text-emerald-600">True ✅</span> : <span className="text-rose-500">False ❌</span>);

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-black">{task.title}</h3>
      <p className="text-lg">{task.story}</p>
      <p className="rounded-2xl bg-amber-50 px-4 py-2 font-bold text-amber-900">🎯 {task.goalText}</p>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider v={task.variable} value={a} onChange={change(setA)} />
        {task.second && <Slider v={task.second.variable} value={b} onChange={change(setB)} />}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          <CodeBlock code={decisionCode(task)} />
          <div className="rounded-2xl bg-white p-4 text-lg ring-1 ring-brand-100">
            <p className="text-sm font-bold uppercase tracking-wide text-ink-soft">The computer checks:</p>
            <p>
              Is <b>{task.variable.name}</b> ({a}) {OP_WORDS[task.op]} {task.value}? {tf(ev.first)}
            </p>
            {task.second && (
              <>
                <p>
                  Is <b>{task.second.variable.name}</b> ({b}) {OP_WORDS[task.second.op]} {task.second.value}? {tf(ev.second!)}
                </p>
                <p className="mt-1 font-bold">
                  {task.second.join === 'and' ? 'AND: both must be True' : 'OR: at least one must be True'} → {tf(ev.result)}
                </p>
              </>
            )}
          </div>
        </div>
        <div className="grid gap-3">
          <div className={cx('rounded-2xl p-4 ring-2 transition-all', ev.result ? 'bg-emerald-50 ring-emerald-400 scale-[1.02]' : 'bg-white opacity-50 ring-brand-100')}>
            <p className="text-sm font-black uppercase text-emerald-700">IF branch {ev.result && '← runs!'}</p>
            <p className="text-2xl font-black">{task.ifText}</p>
          </div>
          <div className={cx('rounded-2xl p-4 ring-2 transition-all', !ev.result ? 'bg-sky-50 ring-sky-400 scale-[1.02]' : 'bg-white opacity-50 ring-brand-100')}>
            <p className="text-sm font-black uppercase text-sky-700">ELSE branch {!ev.result && '← runs!'}</p>
            <p className="text-2xl font-black">{task.elseText}</p>
          </div>
        </div>
      </div>
      {reached && <Feedback kind="good">You did it! The program now says “{task.goal === 'if' ? task.ifText : task.elseText}”. Try moving the slider more to see exactly where it changes!</Feedback>}
      {!reached && moved && <Feedback kind="hint"><strong>Hint:</strong> {task.hint}</Feedback>}
      {reached && task.question && !qDone && (
        <div className="rounded-3xl bg-brand-50/60 p-4">
          <QuestionCard question={task.question} onDone={() => { setQDone(true); onSolved(); }} />
        </div>
      )}
    </div>
  );
}
