import { useRef, useState } from 'react';
import type { Puzzle } from '../../content/types';
import { DIFFICULTY_NAME, labInfo } from '../../content/labMeta';
import { encourage, praise } from '../../engine/rewards';
import { useStore } from '../../store/StoreProvider';
import { OrderActivity } from '../activities/OrderActivity';
import { SpotActivity } from '../activities/SpotActivity';
import { Button, CodeBlock, Feedback, cx } from '../ui';
import { MazeBoard } from './MazeBoard';
import { MemoryGame } from './MemoryGame';
import { SudokuBoard } from './SudokuBoard';

export interface PuzzleResult {
  solved: boolean;
  hints: number;
  firstTry: boolean;
}

function answerLabel(p: Puzzle) {
  if (p.kind === 'choice') return p.options![p.answer as number];
  if (p.kind === 'order') return p.items!.join(' → ');
  return String(p.answer);
}

/**
 * Plays any Thinking Lab puzzle with progressive hints. The answer can only be revealed after an
 * attempt, and every solution comes with an explanation of WHY it is right.
 */
export function PuzzlePlayer({ puzzle, onResult, onNext, nextLabel = 'Next puzzle →' }: { puzzle: Puzzle; onResult?: (r: PuzzleResult) => void; onNext?: () => void; nextLabel?: string }) {
  const { recordLab, recordReasoning, profile } = useStore();
  const [hints, setHints] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [status, setStatus] = useState<'playing' | 'solved' | 'revealed'>('playing');
  const [wrong, setWrong] = useState<(number | string)[]>([]);
  const [typed, setTyped] = useState('');
  const [msg, setMsg] = useState('');
  const [reasoning, setReasoning] = useState('');
  const [reasonSaved, setReasonSaved] = useState(false);
  const reported = useRef(false);
  const info = labInfo(puzzle.category);

  const report = (solved: boolean, firstTry: boolean, extraHints = 0) => {
    if (reported.current) return;
    reported.current = true;
    const r = { solved, hints: hints + extraHints, firstTry };
    recordLab(puzzle.category, puzzle.difficulty, { ...r, ref: puzzle.id });
    onResult?.(r);
  };

  const attempt = (ok: boolean) => {
    const n = attempts + 1;
    setAttempts(n);
    if (ok) {
      setStatus('solved');
      setMsg(praise(n > 1));
      report(true, n === 1);
    } else {
      setMsg(encourage());
    }
  };

  const submitValue = (v: number | string) => {
    if (status !== 'playing') return;
    let ok = false;
    if (puzzle.kind === 'choice') ok = v === puzzle.answer;
    else if (puzzle.kind === 'number') ok = Number(String(v).trim()) === Number(puzzle.answer);
    else {
      const norm = (s: string) => s.trim().toLowerCase();
      ok = [String(puzzle.answer), ...(puzzle.accept ?? [])].some((a) => norm(a) === norm(String(v)));
    }
    if (!ok) setWrong((w) => [...w, v]);
    if (puzzle.kind !== 'choice') setTyped('');
    attempt(ok);
  };

  const reveal = () => {
    setStatus('revealed');
    report(false, false);
  };

  const canReveal = status === 'playing' && attempts >= 1 && !['memory', 'maze'].includes(puzzle.kind);
  const finished = status !== 'playing';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-bold text-brand-700">
          {info.emoji} {info.name}
        </span>
        <span className={cx('rounded-full px-3 py-1 text-sm font-bold', puzzle.difficulty === 1 ? 'bg-emerald-50 text-emerald-700' : puzzle.difficulty === 2 ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700')}>
          {DIFFICULTY_NAME[puzzle.difficulty]}
        </span>
      </div>
      <div>
        <h2 className="text-2xl font-black">{puzzle.title}</h2>
        <p className="mt-1 whitespace-pre-line text-lg">{puzzle.prompt}</p>
      </div>
      {puzzle.picture && <div className="text-center text-5xl tracking-wider sm:text-6xl" aria-hidden>{puzzle.picture}</div>}
      {puzzle.clues && (
        <ol className="space-y-2 rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-200">
          {puzzle.clues.map((c, i) => (
            <li key={i} className="flex gap-2 text-lg">
              <span className="font-black text-amber-700">🔎 {i + 1}.</span> {c}
            </li>
          ))}
        </ol>
      )}
      {puzzle.code && <CodeBlock code={puzzle.code} />}

      {/* the interaction */}
      {puzzle.kind === 'choice' && (
        <div className="grid gap-3 sm:grid-cols-2">
          {puzzle.options!.map((o, i) => {
            const isWrong = wrong.includes(i);
            const isAns = finished && i === puzzle.answer;
            return (
              <button
                key={i}
                onClick={() => submitValue(i)}
                disabled={finished || isWrong}
                className={cx(
                  'rounded-2xl border-2 px-4 py-3 text-left text-lg font-semibold transition',
                  isAns ? 'border-emerald-400 bg-emerald-50' : isWrong ? 'border-rose-200 bg-rose-50 text-rose-400 line-through' : 'border-brand-100 bg-white hover:-translate-y-0.5 hover:border-brand-400',
                )}
              >
                {o}
              </button>
            );
          })}
        </div>
      )}
      {(puzzle.kind === 'number' || puzzle.kind === 'text') && (
        <form
          className="flex flex-wrap gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (typed.trim()) submitValue(typed);
          }}
        >
          <input
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            disabled={finished}
            inputMode={puzzle.kind === 'number' ? 'decimal' : 'text'}
            aria-label="Your answer"
            placeholder={puzzle.kind === 'number' ? 'Your number' : 'Your answer'}
            className="min-w-0 flex-1 rounded-2xl border-2 border-brand-200 px-4 py-3 text-xl font-bold outline-none focus:border-brand-500"
          />
          <Button type="submit" size="lg" disabled={finished || !typed.trim()}>
            Check
          </Button>
        </form>
      )}
      {puzzle.kind === 'order' && (
        <OrderActivity
          key={puzzle.id}
          task={{ id: puzzle.id, title: 'Put these in order', steps: puzzle.items!, hint: puzzle.hints[0], explanation: puzzle.explanation }}
          record={false}
          onAttempt={(ok) => !ok && setAttempts((a) => a + 1)}
          onSolved={(first) => {
            setStatus('solved');
            report(true, first);
          }}
        />
      )}
      {puzzle.kind === 'spot' && (
        <SpotActivity
          key={puzzle.id}
          task={{ id: puzzle.id, lines: puzzle.spot!.lines, isCode: puzzle.spot!.isCode, mode: 'wrong-line', answer: puzzle.spot!.wrong, fixOptions: puzzle.spot!.fixOptions, fixAnswer: puzzle.spot!.fixAnswer, hint: puzzle.hints[0], explanation: puzzle.explanation }}
          record={false}
          onAttempt={(ok) => !ok && setAttempts((a) => a + 1)}
          onSolved={(first) => {
            setStatus('solved');
            report(true, first);
          }}
        />
      )}
      {puzzle.kind === 'sudoku' && (
        <SudokuBoard
          key={puzzle.id}
          data={puzzle.sudoku!}
          revealed={status === 'revealed'}
          onRevealCell={() => setHints((h) => h + 1)}
          onCheck={(ok) => attempt(ok)}
        />
      )}
      {puzzle.kind === 'maze' && (
        <MazeBoard key={puzzle.id} data={puzzle.maze!} avatar={profile?.avatar ?? 'beep'} solvedExternally={finished} onAttempt={(ok) => (ok ? attempt(true) : setAttempts((a) => a + 1))} />
      )}
      {puzzle.kind === 'memory' && (
        <MemoryGame
          key={puzzle.id}
          data={puzzle.memory!}
          onReplay={() => setHints((h) => h + 1)}
          onAttempt={(ok) => {
            if (ok) attempt(true);
            else {
              setAttempts((a) => a + 1);
              if (attempts + 1 >= 3) report(false, false);
            }
          }}
        />
      )}

      {/* feedback & hints */}
      {status === 'playing' && attempts > 0 && msg && !['order', 'spot', 'maze', 'memory', 'sudoku'].includes(puzzle.kind) && <Feedback kind="try">{msg}</Feedback>}
      {status === 'playing' && hints > 0 && (
        <div className="space-y-2">
          {puzzle.hints.slice(0, hints).map((h, i) => (
            <Feedback key={i} kind="hint">
              <strong>Hint {i + 1}:</strong> {h}
            </Feedback>
          ))}
        </div>
      )}
      {status === 'solved' && !['order', 'spot'].includes(puzzle.kind) && (
        <Feedback kind="good">
          <p className="font-black">{msg || praise()}</p>
          <p className="whitespace-pre-line">{puzzle.explanation}</p>
        </Feedback>
      )}
      {status === 'revealed' && (
        <Feedback kind="info">
          {puzzle.kind !== 'sudoku' && (
            <p>
              The answer: <strong>{answerLabel(puzzle)}</strong>
            </p>
          )}
          <p className="whitespace-pre-line">{puzzle.explanation}</p>
          <p className="mt-1 text-sm">Read the explanation slowly. Next time you’ll spot it!</p>
        </Feedback>
      )}

      {/* explain your reasoning */}
      {status === 'solved' && puzzle.explainPrompt && (
        <div className="rounded-3xl bg-white p-4 ring-1 ring-brand-100">
          <p className="mb-2 font-black">💬 {puzzle.explainPrompt}</p>
          {reasonSaved ? (
            <p className="font-bold text-emerald-700">Thanks for explaining your thinking! Explaining makes your brain stronger. ⭐</p>
          ) : (
            <div className="flex flex-col gap-2 sm:flex-row">
              <textarea
                value={reasoning}
                onChange={(e) => setReasoning(e.target.value)}
                rows={2}
                aria-label="Explain your reasoning"
                placeholder="I worked it out because…"
                className="min-w-0 flex-1 rounded-2xl border-2 border-brand-200 p-3 outline-none focus:border-brand-500"
              />
              <Button
                variant="soft"
                disabled={reasoning.trim().split(/\s+/).length < 4}
                onClick={() => {
                  recordReasoning(puzzle.id, reasoning);
                  setReasonSaved(true);
                }}
              >
                Save my reasoning
              </Button>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {status === 'playing' && hints < puzzle.hints.length && (
          <Button variant="soft" onClick={() => setHints((h) => h + 1)}>
            💡 {hints === 0 ? 'Give me a hint' : 'Another hint'}
          </Button>
        )}
        {canReveal && (
          <Button variant="ghost" onClick={reveal}>
            Show the answer
          </Button>
        )}
        {(finished || reported.current) && onNext && (
          <Button size="lg" onClick={onNext} autoFocus>
            {nextLabel}
          </Button>
        )}
      </div>
    </div>
  );
}
