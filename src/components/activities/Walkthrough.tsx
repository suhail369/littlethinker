import { useState } from 'react';
import { python } from '../../python/runner';
import { explainError } from '../../python/errors';
import { Button, CodeBlock, Feedback, cx } from '../ui';

/** "Explain every line": step through a program line by line, then run it for real. */
export function Walkthrough({ code, lines, onDone }: { code: string; lines: string[]; onDone: () => void }) {
  const codeLines = code.split('\n');
  const [at, setAt] = useState(0);
  const [out, setOut] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const finished = at >= codeLines.length - 1;

  const run = async () => {
    setRunning(true);
    setOut('');
    setErr(null);
    let text = '';
    try {
      const res = await python.run(code, { inputs: [], onOutput: (t) => { text += t; setOut(text); } });
      if (res.error) setErr(explainError(res.error).title);
    } catch (e) {
      setErr(String(e));
    }
    setRunning(false);
  };

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl ring-1 ring-brand-100">
        {codeLines.map((l, i) => (
          <button
            key={i}
            onClick={() => setAt(i)}
            className={cx(
              'grid w-full grid-cols-1 gap-2 border-b border-brand-50 text-left transition md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]',
              i === at ? 'bg-amber-50' : i < at ? 'bg-white' : 'bg-white opacity-50',
            )}
            aria-label={`Line ${i + 1}`}
          >
            <span className={cx('code-font whitespace-pre-wrap px-4 py-3 text-[15px]', i === at ? 'bg-[#2a2750] text-white' : 'bg-[#1f1d36] text-[#d9d5ff]')}>
              <span className="mr-3 select-none text-[#8f8bb3]">{i + 1}</span>
              {l || ' '}
            </span>
            <span className={cx('px-4 py-3 leading-relaxed', i <= at ? 'text-ink' : 'text-transparent md:text-transparent')}>
              {i <= at ? lines[i] : '…'}
            </span>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {!finished ? (
          <Button size="lg" onClick={() => setAt((a) => a + 1)} autoFocus>
            Next line ↓
          </Button>
        ) : (
          <>
            <Button size="lg" onClick={run} disabled={running}>
              {running ? '⏳ Running…' : '▶ Run it for real'}
            </Button>
            <Button size="lg" variant="secondary" onClick={onDone}>
              I understand every line ✓
            </Button>
          </>
        )}
      </div>
      {out !== null && (
        <div>
          <p className="mb-1 text-sm font-bold uppercase tracking-wide text-ink-soft">Output from real Python</p>
          <CodeBlock code={out || (running ? '…' : '(nothing was printed)')} className="bg-[#14122a]" />
        </div>
      )}
      {err && <Feedback kind="try">{err}</Feedback>}
    </div>
  );
}
