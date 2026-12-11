import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CONCEPTS } from '../content/concepts';
import type { Question } from '../content/types';
import { encourage, praise } from '../engine/rewards';
import { stepBackSuggestion } from '../store/progress';
import { useStore } from '../store/StoreProvider';
import { Button, CodeBlock, Feedback, cx } from './ui';

export interface QuestionResult {
  correct: boolean; // eventually answered correctly (not revealed)
  firstTry: boolean;
}

function isRight(q: Question, value: string | number): boolean {
  if (q.kind === 'choice') return value === q.answer;
  if (q.kind === 'number') return Number(String(value).trim().replace(',', '.')) === Number(q.answer);
  const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.!]$/, '');
  const v = norm(String(value));
  return [q.answer as string, ...(q.accept ?? [])].some((a) => norm(String(a)) === v);
}

export function answerText(q: Question) {
  return q.kind === 'choice' ? q.options![q.answer as number] : String(q.answer);
}

/**
 * One question with adaptive support:
 * 1st wrong → hint · 2nd wrong → re-teach with a different example + easier question ·
 * 3rd wrong → may reveal the answer (never before an attempt) · first-try right → optional challenge.
 */
export function QuestionCard({ question, onDone, practice = false }: { question: Question; onDone: (r: QuestionResult) => void; practice?: boolean }) {
  const { recordAnswer, profile } = useStore();
  const [mode, setMode] = useState<'main' | 'easier' | 'challenge'>('main');
  const [attempts, setAttempts] = useState(0);
  const [wrong, setWrong] = useState<(string | number)[]>([]);
  const [phase, setPhase] = useState<'asking' | 'correct' | 'revealed'>('asking');
  const [typed, setTyped] = useState('');
  const [easierDone, setEasierDone] = useState(false);
  const [message, setMessage] = useState('');
  const [shake, setShake] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // reset when the question changes
  useEffect(() => {
    setMode('main');
    setAttempts(0);
    setWrong([]);
    setPhase('asking');
    setTyped('');
    setEasierDone(false);
    setMessage('');
  }, [question.id]);

  const q = mode === 'easier' && question.easier ? question.easier : mode === 'challenge' && question.challenge ? question.challenge : question;
  const concept = q.concept ?? question.concept;
  const struggling = concept && (profile?.concepts[concept]?.streakWrong ?? 0) >= 3 && profile ? stepBackSuggestion(profile, concept) : null;

  function submit(value: string | number) {
    if (phase !== 'asking') return;
    if (q.kind !== 'choice' && String(value).trim() === '') return;
    const n = attempts + 1;
    setAttempts(n);
    const ok = isRight(q, value);
    recordAnswer(q.id, concept, ok, { attempt: n, silent: mode === 'easier' });
    if (ok) {
      setPhase('correct');
      setMessage(praise(n > 1));
      return;
    }
    setShake(true);
    setTimeout(() => setShake(false), 400);
    setWrong((w) => [...w, value]);
    setMessage(encourage());
    if (q.kind !== 'choice') setTyped('');
    inputRef.current?.focus();
  }

  function next() {
    if (mode === 'easier') {
      // back to the original question with fresh eyes
      setMode('main');
      setEasierDone(true);
      setPhase('asking');
      setAttempts(2);
      setMessage('Now try the first question again – you’ve got this!');
      return;
    }
    if (mode === 'challenge') {
      onDone({ correct: true, firstTry: true });
      return;
    }
    onDone({ correct: phase === 'correct', firstTry: phase === 'correct' && attempts === 1 });
  }

  const showHint = phase === 'asking' && attempts >= 1;
  const showReteach = phase === 'asking' && attempts >= 2 && !!q.reteach;
  const canEasier = mode === 'main' && phase === 'asking' && attempts >= 2 && !!question.easier && !easierDone;
  const canReveal = phase === 'asking' && attempts >= (question.easier && mode === 'main' ? 3 : 2) && !canEasier;

  return (
    <div className="space-y-4">
      {mode !== 'main' && (
        <div className={cx('inline-block rounded-full px-3 py-1 text-sm font-bold', mode === 'easier' ? 'bg-sky-100 text-sky-800' : 'bg-amber-100 text-amber-800')}>
          {mode === 'easier' ? '🪜 A smaller step first' : '🏔️ Bonus challenge'}
        </div>
      )}
      {q.picture && <div className="whitespace-pre-line text-center text-5xl leading-tight tracking-wider sm:text-6xl" aria-hidden>{q.picture}</div>}
      <p className="text-xl font-bold leading-snug sm:text-2xl">{q.prompt}</p>
      {q.code && <CodeBlock code={q.code} />}

      <div className={cx(shake && 'animate-shake')}>
        {q.kind === 'choice' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {q.options!.map((opt, i) => {
              const isWrong = wrong.includes(i);
              const isAnswer = (phase !== 'asking') && i === q.answer;
              return (
                <button
                  key={i}
                  disabled={phase !== 'asking' || isWrong}
                  onClick={() => submit(i)}
                  className={cx(
                    'rounded-2xl border-2 px-4 py-3 text-left text-lg font-semibold transition-all',
                    isAnswer
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                      : isWrong
                        ? 'border-rose-200 bg-rose-50 text-rose-400 line-through'
                        : 'border-brand-100 bg-white hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-md',
                  )}
                >
                  <span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-50 text-sm font-black text-brand-700">{String.fromCharCode(65 + i)}</span>
                  {opt}
                </button>
              );
            })}
          </div>
        ) : (
          <form
            className="flex flex-wrap gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              submit(typed);
            }}
          >
            <input
              ref={inputRef}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              disabled={phase !== 'asking'}
              inputMode={q.kind === 'number' ? 'decimal' : 'text'}
              aria-label="Your answer"
              placeholder={q.kind === 'number' ? 'Type a number' : 'Type your answer'}
              className="min-w-0 flex-1 rounded-2xl border-2 border-brand-200 bg-white px-4 py-3 text-xl font-bold outline-none focus:border-brand-500"
            />
            <Button type="submit" disabled={phase !== 'asking' || !typed.trim()} size="lg">
              Check
            </Button>
          </form>
        )}
      </div>

      {phase === 'asking' && attempts > 0 && <Feedback kind="try">{message}</Feedback>}
      {showHint && (
        <Feedback kind="hint">
          <strong>Hint:</strong> {q.hint}
        </Feedback>
      )}
      {showReteach && (
        <Feedback kind="info">
          <strong>Let’s think about it another way:</strong> {q.reteach}
        </Feedback>
      )}
      {struggling && phase === 'asking' && attempts >= 2 && (
        <Feedback kind="info">
          This idea is tricky! It might help to go back to <strong>{CONCEPTS[struggling.concept].name}</strong> for a moment.{' '}
          <Link className="font-bold text-brand-700 underline" to={`/lesson/${struggling.lesson.id}`}>
            Revisit “{struggling.lesson.title}”
          </Link>{' '}
          – your progress here is saved.
        </Feedback>
      )}

      {phase === 'correct' && (
        <Feedback kind="good">
          <p className="font-black">{message}</p>
          <p>{q.explanation}</p>
        </Feedback>
      )}
      {phase === 'revealed' && (
        <Feedback kind="info">
          <p>
            The answer is <strong>{answerText(q)}</strong>.
          </p>
          <p>{q.explanation}</p>
          <p className="mt-1 text-sm">Read it slowly, then try to explain it to yourself. That’s how brains learn!</p>
        </Feedback>
      )}

      <div className="flex flex-wrap gap-3">
        {canEasier && (
          <Button variant="secondary" onClick={() => { setMode('easier'); setPhase('asking'); setAttempts(0); setWrong([]); setTyped(''); }}>
            🪜 Try a smaller step first
          </Button>
        )}
        {canReveal && (
          <Button variant="ghost" onClick={() => setPhase('revealed')}>
            Show me the answer
          </Button>
        )}
        {phase !== 'asking' && (
          <Button onClick={next} size="lg" autoFocus>
            {mode === 'easier' ? 'Back to the question →' : 'Next →'}
          </Button>
        )}
        {phase === 'correct' && mode === 'main' && attempts === 1 && question.challenge && !practice && (
          <Button variant="secondary" size="lg" onClick={() => { setMode('challenge'); setPhase('asking'); setAttempts(0); setWrong([]); setTyped(''); }}>
            🏔️ Try a bonus challenge
          </Button>
        )}
        {mode === 'challenge' && phase === 'asking' && (
          <Button variant="ghost" onClick={() => onDone({ correct: true, firstTry: true })}>
            Skip bonus
          </Button>
        )}
      </div>
    </div>
  );
}
