import { useMemo, useState } from 'react';
import type { ConceptId } from '../../content/types';
import { encourage, praise } from '../../engine/rewards';
import { useStore } from '../../store/StoreProvider';
import { Button, Feedback, cx, shuffle } from '../ui';

export interface OrderData {
  id: string;
  title: string;
  emoji?: string;
  steps: string[];
  distractors?: string[];
  hint: string;
  explanation: string;
}

/** Tap scrambled steps to put them in order. Works with touch, mouse and keyboard. */
export function OrderActivity({
  task,
  onSolved,
  concept = 'sequencing',
  record = true,
  onAttempt,
}: {
  task: OrderData;
  onSolved: (firstTry: boolean) => void;
  concept?: ConceptId;
  record?: boolean;
  onAttempt?: (correct: boolean) => void;
}) {
  const { recordAnswer } = useStore();
  const pool0 = useMemo(() => {
    let s = shuffle([...task.steps, ...(task.distractors ?? [])]);
    // never start already solved
    if (s.slice(0, task.steps.length).every((x, i) => x === task.steps[i])) s = [...s.slice(1), s[0]];
    return s;
  }, [task]);
  const [chosen, setChosen] = useState<string[]>([]);
  const [checked, setChecked] = useState<null | boolean[]>(null);
  const [tries, setTries] = useState(0);
  const [done, setDone] = useState(false);
  const [msg, setMsg] = useState('');
  const pool = pool0.filter((s) => !chosen.includes(s));

  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= chosen.length) return;
    const c = [...chosen];
    [c[i], c[j]] = [c[j], c[i]];
    setChosen(c);
    setChecked(null);
  };

  const check = () => {
    const n = tries + 1;
    setTries(n);
    const marks = chosen.map((s, i) => s === task.steps[i]);
    setChecked(marks);
    const ok = chosen.length === task.steps.length && marks.every(Boolean);
    if (record) recordAnswer(task.id, concept, ok, { attempt: n });
    onAttempt?.(ok);
    if (ok) {
      setDone(true);
      setMsg(praise(n > 1));
      onSolved(n === 1);
    } else if (chosen.some((s) => task.distractors?.includes(s))) {
      setMsg('Some of your steps don’t belong in these instructions at all. Can you spot which ones?');
    } else if (chosen.length < task.steps.length) {
      setMsg(`You still need ${task.steps.length - chosen.length} more step${task.steps.length - chosen.length === 1 ? '' : 's'}.`);
    } else {
      setMsg(`${encourage()} The green steps are in the right place. Move the others.`);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-black">
        {task.emoji && <span className="mr-2" aria-hidden>{task.emoji}</span>}
        {task.title}
      </h3>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-wide text-ink-soft">Mixed-up steps – tap to use</p>
          <div className="flex flex-col gap-2">
            {pool.map((s) => (
              <button
                key={s}
                disabled={done}
                onClick={() => {
                  setChosen((c) => [...c, s]);
                  setChecked(null);
                }}
                className="rounded-2xl border-2 border-brand-100 bg-white px-4 py-3 text-left font-semibold transition hover:-translate-y-0.5 hover:border-brand-400 hover:shadow"
              >
                {s}
              </button>
            ))}
            {pool.length === 0 && <p className="text-ink-soft">All steps used!</p>}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-wide text-ink-soft">Your order</p>
          <ol className="flex min-h-24 flex-col gap-2 rounded-2xl border-2 border-dashed border-brand-200 bg-brand-50/40 p-2">
            {chosen.length === 0 && <li className="p-2 text-ink-soft">Tap the steps in the order they should happen.</li>}
            {chosen.map((s, i) => (
              <li
                key={s}
                className={cx(
                  'flex items-center gap-2 rounded-xl bg-white px-3 py-2 font-semibold shadow-sm ring-2',
                  checked ? (checked[i] ? 'ring-emerald-300 bg-emerald-50' : 'ring-rose-200 bg-rose-50') : 'ring-transparent',
                )}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-black text-brand-700">{i + 1}</span>
                <span className="flex-1">{s}</span>
                {!done && (
                  <span className="flex shrink-0 gap-0.5">
                    <button aria-label="Move up" onClick={() => move(i, -1)} className="rounded-lg px-2 py-1 hover:bg-brand-50">↑</button>
                    <button aria-label="Move down" onClick={() => move(i, 1)} className="rounded-lg px-2 py-1 hover:bg-brand-50">↓</button>
                    <button
                      aria-label="Remove"
                      onClick={() => {
                        setChosen((c) => c.filter((x) => x !== s));
                        setChecked(null);
                      }}
                      className="rounded-lg px-2 py-1 text-ink-soft hover:bg-rose-50 hover:text-rose-600"
                    >
                      ✕
                    </button>
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
      {!done && (
        <Button size="lg" onClick={check} disabled={chosen.length === 0}>
          Check my order
        </Button>
      )}
      {msg && <Feedback kind={done ? 'good' : 'try'}>{done ? <><p className="font-black">{msg}</p><p>{task.explanation}</p></> : msg}</Feedback>}
      {!done && tries >= 1 && (
        <Feedback kind="hint">
          <strong>Hint:</strong> {task.hint}
        </Feedback>
      )}
      {!done && tries >= 3 && (
        <Button
          variant="ghost"
          onClick={() => {
            setChosen(task.steps);
            setChecked(task.steps.map(() => true));
            setDone(true);
            setMsg('Here is the right order. Read it from top to bottom – can you see why?');
            onSolved(false);
          }}
        >
          Show me the right order
        </Button>
      )}
    </div>
  );
}
