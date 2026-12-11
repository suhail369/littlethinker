import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { CodeCheck, CodeExercise } from '../content/types';
import { judge, type ExecResult } from '../python/harness';
import { explainError } from '../python/errors';
import { python, type RunnerStatus } from '../python/runner';
import { useStore } from '../store/StoreProvider';
import { Button, CodeBlock, Feedback, cx } from './ui';

const Editor = lazy(() => import('./CodeEditor'));

export function usePythonStatus() {
  const [status, setStatus] = useState<RunnerStatus>(python.status);
  useEffect(() => python.subscribe(setStatus), []);
  return status;
}

type Line = { kind: 'out' | 'in' | 'sys'; text: string };

/**
 * Editor + Run/Stop + output console with input() support + friendly error explanations.
 * `check` adds a "Check my code" button that runs the automatic check.
 */
export function CodeRunner({
  initial,
  storageKey,
  check,
  onPass,
  onCheck,
  height = '220px',
  resetTo,
  extraButtons,
}: {
  initial: string;
  storageKey?: string;
  check?: CodeCheck;
  onPass?: (code: string) => void;
  onCheck?: (pass: boolean) => void;
  height?: string;
  resetTo?: string;
  extraButtons?: React.ReactNode;
}) {
  const { profile, saveDraft } = useStore();
  const [code, setCode] = useState(() => (storageKey && profile?.drafts[storageKey]) || initial);
  const [lines, setLines] = useState<Line[]>([]);
  const [running, setRunning] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [typed, setTyped] = useState('');
  const [result, setResult] = useState<ExecResult | null>(null);
  const [verdict, setVerdict] = useState<{ pass: boolean; problems: string[] } | null>(null);
  const status = usePythonStatus();
  const inputRef = useRef<HTMLInputElement>(null);
  const outRef = useRef<HTMLDivElement>(null);
  const saveTimer = useRef<number>(0);

  useEffect(() => {
    void python.load().catch(() => {});
  }, []);
  useEffect(() => {
    outRef.current?.scrollTo({ top: outRef.current.scrollHeight });
  }, [lines, waiting]);
  useEffect(() => {
    if (waiting) inputRef.current?.focus();
  }, [waiting]);

  const onChange = useCallback(
    (v: string) => {
      setCode(v);
      if (storageKey) {
        clearTimeout(saveTimer.current);
        saveTimer.current = window.setTimeout(() => saveDraft(storageKey, v), 600);
      }
    },
    [storageKey, saveDraft],
  );

  const append = (kind: Line['kind'], text: string) =>
    setLines((ls) => {
      if (kind === 'out' && ls.length && ls[ls.length - 1].kind === 'out') {
        const copy = [...ls];
        copy[copy.length - 1] = { kind, text: copy[copy.length - 1].text + text };
        return copy;
      }
      return [...ls, { kind, text }];
    });

  const execute = async (mode: 'run' | 'check') => {
    setLines([]);
    setResult(null);
    setVerdict(null);
    setRunning(true);
    try {
      const res = await python.run(code, {
        inputs: mode === 'check' ? check?.inputs ?? [] : undefined,
        testCode: mode === 'check' ? check?.testCode : undefined,
        onOutput: (t) => append('out', t),
        onInputRequest: () => setWaiting(true),
      });
      setResult(res);
      if (mode === 'check' && check) {
        const v = judge(check, code, res);
        setVerdict(v);
        onCheck?.(v.pass);
        if (v.pass) onPass?.(code);
      }
    } catch (e) {
      append('sys', `Python could not start: ${String(e)}`);
    } finally {
      setRunning(false);
      setWaiting(false);
    }
  };

  const sendInput = (e: React.FormEvent) => {
    e.preventDefault();
    append('in', typed + '\n');
    python.provideInput(typed);
    setTyped('');
    setWaiting(false);
  };

  const friendly = result?.error ? explainError(result.error) : null;
  const loading = status === 'loading' || status === 'idle';

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-2xl ring-2 ring-brand-100">
        <Suspense fallback={<CodeBlock code={code} className="rounded-none" />}>
          <Editor value={code} onChange={onChange} height={height} errorLine={result?.error?.line ?? null} />
        </Suspense>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => execute('run')} disabled={running || status === 'failed'} size="lg">
          {loading && !running ? '⏳ Waking up Python…' : '▶ Run'}
        </Button>
        {check && (
          <Button variant="success" onClick={() => execute('check')} disabled={running || status === 'failed'} size="lg">
            ✓ Check my code
          </Button>
        )}
        {running && python.mode === 'worker' && (
          <Button variant="danger" onClick={() => python.stop()}>
            ■ Stop
          </Button>
        )}
        {resetTo !== undefined && (
          <Button variant="ghost" onClick={() => onChange(resetTo)} disabled={running}>
            ↺ Start over
          </Button>
        )}
        {extraButtons}
      </div>
      {status === 'failed' && (
        <Feedback kind="try">
          Python couldn’t load ({python.error}). Check that the site was started with <code>npm run dev</code> or <code>npm run preview</code>, then refresh.
        </Feedback>
      )}
      <div
        ref={outRef}
        className="code-font max-h-72 min-h-24 overflow-auto rounded-2xl bg-[#14122a] p-4 text-[15px] leading-relaxed text-[#e9e6ff]"
        aria-live="polite"
        aria-label="Program output"
      >
        <div className="mb-1 text-xs font-bold uppercase tracking-widest text-[#8f8bb3]">Output</div>
        {lines.length === 0 && !running && <span className="text-[#8f8bb3]">Press ▶ Run to see what your program prints.</span>}
        {lines.map((l, i) => (
          <span key={i} className={cx('whitespace-pre-wrap', l.kind === 'in' && 'text-[#9ee6a8] font-bold', l.kind === 'sys' && 'text-rose-300')}>
            {l.text}
          </span>
        ))}
        {waiting && (
          <form onSubmit={sendInput} className="mt-1 flex gap-2">
            <input
              ref={inputRef}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              className="min-w-0 flex-1 rounded-lg bg-[#2a2750] px-2 py-1 font-bold text-white outline-none ring-2 ring-[#9ee6a8]"
              aria-label="Type your answer for the program"
              placeholder="Type here and press Enter"
            />
            <Button size="sm" type="submit" variant="success">Enter ↵</Button>
          </form>
        )}
        {running && !waiting && <span className="animate-pulse text-[#8f8bb3]"> ▍</span>}
        {result && !result.error && !running && <div className="mt-1 text-xs text-[#8f8bb3]">— program finished —</div>}
      </div>
      {friendly && (
        <Feedback kind="try">
          <p className="font-black">🐞 {friendly.title}</p>
          <p>{friendly.explain}</p>
          <p className="mt-1">
            <strong>Try this:</strong> {friendly.tip}
          </p>
        </Feedback>
      )}
      {verdict &&
        (verdict.pass ? (
          <Feedback kind="good">
            <p className="font-black">It works! Your program passed the check. 🎉</p>
          </Feedback>
        ) : (
          !result?.error && (
            <Feedback kind="try">
              <p className="font-black">Nearly there! The program ran, but:</p>
              <ul className="list-disc pl-5">
                {verdict.problems.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </Feedback>
          )
        ))}
    </div>
  );
}

/** A full coding exercise: task, editor, progressive hints, automatic check, solution after trying. */
export function CodeExerciseView({ ex, onSolved }: { ex: CodeExercise; onSolved: () => void }) {
  const { markCodePassed, profile } = useStore();
  const [hints, setHints] = useState(0);
  const [passed, setPassed] = useState(!!profile?.codePassed[ex.id]);
  const [checks, setChecks] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const solvedOnce = useRef(false);

  useEffect(() => {
    if (passed && !solvedOnce.current) {
      solvedOnce.current = true;
      onSolved();
    }
  }, [passed, onSolved]);

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xl font-black">💻 {ex.title}</h3>
        <p className="text-lg">{ex.task}</p>
      </div>
      <CodeRunner
        initial={ex.starter}
        resetTo={ex.starter}
        storageKey={`ex:${ex.id}`}
        check={ex.check}
        onCheck={(ok) => !ok && setChecks((c) => c + 1)}
        onPass={() => {
          markCodePassed(ex.id, ex.concept);
          setPassed(true);
        }}
        extraButtons={
          <>
            {hints < ex.hints.length && !passed && (
              <Button variant="soft" onClick={() => setHints((h) => h + 1)}>
                💡 {hints === 0 ? 'Need a hint?' : 'Another hint'}
              </Button>
            )}
          </>
        }
      />
      {ex.hints.slice(0, hints).map((h, i) => (
        <Feedback key={i} kind="hint">
          <strong>Hint {i + 1}:</strong> {h}
        </Feedback>
      ))}
      {passed && <Feedback kind="good">{ex.explanation}</Feedback>}
      {!passed && checks + hints >= 2 && checks >= 1 && !showSolution && (
        <Button variant="ghost" onClick={() => setShowSolution(true)}>
          👀 Show me an example solution
        </Button>
      )}
      {showSolution && (
        <div>
          <p className="mb-1 font-bold">One way to solve it (try typing it yourself – don’t just copy!):</p>
          <CodeBlock code={ex.solution} />
        </div>
      )}
    </div>
  );
}
