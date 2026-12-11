import { useEffect, useRef, useState } from 'react';
import type { MemoryData } from '../../content/types';
import { Button, Feedback, cx } from '../ui';

/** Memory: repeat a sequence, or remember where the stars were. */
export function MemoryGame({ data, onAttempt, onReplay }: { data: MemoryData; onAttempt: (ok: boolean) => void; onReplay: () => void }) {
  const [phase, setPhase] = useState<'ready' | 'show' | 'answer' | 'done'>('ready');
  const [lit, setLit] = useState<number | null>(null);
  const [picked, setPicked] = useState<number[]>([]);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const size = data.gridSize ?? 3;

  const show = (replay = false) => {
    if (replay) onReplay();
    timers.current.forEach(clearTimeout);
    setPicked([]);
    setMsg(null);
    setPhase('show');
    if (data.mode === 'sequence') {
      data.sequence.forEach((s, i) => {
        timers.current.push(window.setTimeout(() => setLit(s), i * data.showMs + 300));
        timers.current.push(window.setTimeout(() => setLit(null), i * data.showMs + 300 + data.showMs * 0.7));
      });
      timers.current.push(window.setTimeout(() => setPhase('answer'), data.sequence.length * data.showMs + 400));
    } else {
      timers.current.push(window.setTimeout(() => setPhase('answer'), data.showMs));
    }
  };

  const tapSymbol = (i: number) => {
    if (phase !== 'answer' || data.mode !== 'sequence') return;
    const next = [...picked, i];
    setPicked(next);
    const k = next.length - 1;
    if (data.sequence[k] !== i) {
      setPhase('done');
      setMsg({ ok: false, text: `Oops – item ${k + 1} was ${data.symbols[data.sequence[k]]}. The whole sequence was: ${data.sequence.map((s) => data.symbols[s]).join(' ')}` });
      onAttempt(false);
    } else if (next.length === data.sequence.length) {
      setPhase('done');
      setMsg({ ok: true, text: 'Amazing memory! You got the whole sequence! 🧠' });
      onAttempt(true);
    }
  };

  const checkGrid = () => {
    const want = new Set(data.sequence);
    const ok = picked.length === want.size && picked.every((p) => want.has(p));
    setPhase('done');
    setMsg(ok ? { ok: true, text: 'Every star in the right place! 🌟' } : { ok: false, text: `You found ${picked.filter((p) => want.has(p)).length} of ${want.size} stars. Look at where they really were.` });
    onAttempt(ok);
  };

  return (
    <div className="space-y-4">
      {data.mode === 'sequence' ? (
        <>
          <p className="font-bold">{phase === 'show' ? '👀 Watch carefully…' : phase === 'answer' ? `Your turn! Tap them in the same order (${picked.length}/${data.sequence.length}).` : 'Press Start, watch the symbols light up, then repeat them in order.'}</p>
          <div className="flex flex-wrap gap-3">
            {data.symbols.map((s, i) => (
              <button
                key={i}
                onClick={() => tapSymbol(i)}
                disabled={phase !== 'answer'}
                className={cx('flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-4xl shadow ring-2 transition sm:h-20 sm:w-20', lit === i ? 'scale-125 bg-amber-200 ring-amber-400' : 'ring-brand-100', phase === 'answer' && 'hover:ring-brand-400')}
                aria-label={`Symbol ${s}`}
              >
                {s}
              </button>
            ))}
          </div>
          {picked.length > 0 && <p className="text-2xl" aria-label="Your answer">{picked.map((p) => data.symbols[p]).join(' ')}</p>}
        </>
      ) : (
        <>
          <p className="font-bold">{phase === 'show' ? '👀 Remember where the stars are…' : phase === 'answer' ? `Tap the squares where the stars were (${picked.length}/${data.sequence.length}), then Check.` : 'Press Start. Stars will appear for a moment – remember where they are!'}</p>
          <div className="inline-grid gap-2" style={{ gridTemplateColumns: `repeat(${size}, auto)` }}>
            {Array.from({ length: size * size }, (_, i) => {
              const star = data.sequence.includes(i);
              const mine = picked.includes(i);
              const showStar = phase === 'show' && star;
              const reveal = phase === 'done';
              return (
                <button
                  key={i}
                  disabled={phase !== 'answer'}
                  onClick={() => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]))}
                  aria-label={`Square ${i + 1}`}
                  className={cx(
                    'flex h-14 w-14 items-center justify-center rounded-xl text-3xl shadow-sm ring-2 sm:h-16 sm:w-16',
                    mine ? 'bg-brand-200 ring-brand-500' : 'bg-white ring-brand-100',
                    reveal && star && !mine && 'bg-amber-100 ring-amber-400',
                  )}
                >
                  {showStar || (reveal && star) ? '⭐' : mine ? '✔️' : ''}
                </button>
              );
            })}
          </div>
          {phase === 'answer' && <Button onClick={checkGrid} disabled={!picked.length}>Check</Button>}
        </>
      )}
      <div className="flex gap-2">
        {phase === 'ready' && <Button size="lg" onClick={() => show()}>▶ Start</Button>}
        {(phase === 'answer' || (phase === 'done' && !msg?.ok)) && (
          <Button variant="secondary" onClick={() => show(true)}>🔁 Show me again</Button>
        )}
      </div>
      {msg && <Feedback kind={msg.ok ? 'good' : 'try'}>{msg.text}</Feedback>}
    </div>
  );
}
