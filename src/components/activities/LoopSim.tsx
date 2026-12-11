import { useEffect, useRef, useState } from 'react';
import type { LoopTask } from '../../content/types';
import { useStore } from '../../store/StoreProvider';
import { Button, CodeBlock, Feedback } from '../ui';

function Stepper({ label, value, set, min, max }: { label: string; value: number; set: (n: number) => void; min: number; max: number }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl bg-white p-3 ring-1 ring-brand-100">
      <span className="font-bold">{label}</span>
      <Button size="sm" variant="soft" aria-label={`${label} minus one`} onClick={() => set(Math.max(min, value - 1))}>−</Button>
      <span className="min-w-10 text-center text-2xl font-black text-brand-700" aria-live="polite">{value}</span>
      <Button size="sm" variant="soft" aria-label={`${label} plus one`} onClick={() => set(Math.min(max, value + 1))}>+</Button>
    </div>
  );
}

/** Loop simulator: repeat N times, counting loops with range(), and while loops. */
export function LoopSim({ task, onSolved }: { task: LoopTask; onSolved: () => void }) {
  const { recordAnswer } = useStore();
  const target = task.target;
  const [n, setN] = useState(3);
  const [start, setStart] = useState(1);
  const [stop, setStop] = useState(4);
  const [step, setStep] = useState(1);
  const [wStart, setWStart] = useState(task.whileStart ?? 10);
  const [wStep, setWStep] = useState(task.whileStep ?? 1);
  const [shown, setShown] = useState<string[]>([]);
  const [counter, setCounter] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; msg: string } | null>(null);
  const [tries, setTries] = useState(0);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const action = `${task.emoji} ${task.verb}`;
  let code = '';
  let frames: { out: string; counter: number | null }[] = [];
  let infinite = false;
  if (task.mode === 'repeat') {
    code = `for i in range(${n}):\n    print("${action}")`;
    frames = Array.from({ length: n }, (_, i) => ({ out: task.emoji, counter: i + 1 }));
  } else if (task.mode === 'count') {
    code = step === 1 ? `for number in range(${start}, ${stop}):\n    print(number)` : `for number in range(${start}, ${stop}, ${step}):\n    print(number)`;
    for (let v = start; v < stop && frames.length < 40; v += step) frames.push({ out: String(v), counter: v });
  } else {
    const v = task.whileVar ?? 'energy';
    code = `${v} = ${wStart}\nwhile ${v} > 0:\n    print("${action}")\n    ${v} = ${v} - ${wStep}`;
    let e = wStart;
    while (e > 0 && frames.length < 12) {
      frames.push({ out: task.emoji, counter: e });
      e -= wStep;
    }
    infinite = wStep <= 0 && wStart > 0;
  }

  const run = () => {
    timers.current.forEach(clearTimeout);
    setShown([]);
    setResult(null);
    setRunning(true);
    const speed = frames.length > 12 ? 180 : 330;
    frames.forEach((f, i) =>
      timers.current.push(
        window.setTimeout(() => {
          setShown((s) => [...s, f.out]);
          setCounter(f.counter);
        }, (i + 1) * speed),
      ),
    );
    timers.current.push(
      window.setTimeout(() => {
        setRunning(false);
        const t = tries + 1;
        setTries(t);
        let ok = false;
        let msg = '';
        if (infinite) {
          msg = `Uh-oh! ${task.whileVar} never gets smaller, so “${task.whileVar} > 0” is always True. This loop would NEVER stop – we stopped it for you. That’s called an infinite loop!`;
        } else if (task.mode === 'count') {
          const got = frames.map((f) => Number(f.out));
          const want = target as number[];
          ok = got.length === want.length && got.every((x, i) => x === want[i]);
          msg = ok ? task.success : `The loop printed ${got.length ? got.join(', ') : 'nothing'}. We want ${want.join(', ')}. Remember: range stops BEFORE the stop number.`;
        } else {
          const count = frames.length;
          ok = count === target;
          msg = ok ? task.success : `${task.verb[0].toUpperCase()}${task.verb.slice(1)} happened ${count} time${count === 1 ? '' : 's'}. We want ${target}. ${count > (target as number) ? 'That’s too many!' : 'Not enough yet!'}`;
        }
        recordAnswer(task.id, 'loops', ok, { attempt: t });
        setResult({ ok, msg });
        if (ok) onSolved();
      }, (frames.length + 1) * speed + 100),
    );
  };

  return (
    <div className="space-y-4">
      <p className="text-lg font-bold">🎯 {task.instruction}</p>
      <div className="flex flex-wrap gap-3">
        {task.mode === 'repeat' && <Stepper label="Repeat how many times?" value={n} set={setN} min={0} max={20} />}
        {task.mode === 'count' && (
          <>
            <Stepper label="Start" value={start} set={setStart} min={0} max={30} />
            <Stepper label="Stop" value={stop} set={setStop} min={0} max={31} />
            <Stepper label="Jump by" value={step} set={setStep} min={1} max={10} />
          </>
        )}
        {task.mode === 'while' &&
          (task.pick === 'step' ? (
            <Stepper label={`Take away each time`} value={wStep} set={setWStep} min={0} max={10} />
          ) : (
            <Stepper label={`${task.whileVar ?? 'energy'} starts at`} value={wStart} set={setWStart} min={0} max={30} />
          ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <CodeBlock code={code} />
        <div className="min-h-32 rounded-2xl bg-white p-4 ring-1 ring-brand-100">
          <div className="mb-2 flex items-center justify-between text-sm font-bold uppercase tracking-wide text-ink-soft">
            <span>What happens</span>
            {counter !== null && (
              <span className="rounded-lg bg-amber-50 px-2 py-0.5 text-amber-800">
                {task.mode === 'while' ? `${task.whileVar} = ${counter}` : task.mode === 'count' ? `number = ${counter}` : `time #${counter}`}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2 text-3xl" aria-live="polite">
            {shown.map((s, i) => (
              <span key={i} className={task.mode === 'count' ? 'rounded-xl bg-brand-50 px-3 py-1 text-2xl font-black text-brand-700 animate-pop' : 'animate-pop'}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
      <Button size="lg" onClick={run} disabled={running}>▶ Run the loop</Button>
      {result && <Feedback kind={result.ok ? 'good' : 'try'}>{result.msg}</Feedback>}
      {result && !result.ok && <Feedback kind="hint"><strong>Hint:</strong> {task.hint}</Feedback>}
    </div>
  );
}
