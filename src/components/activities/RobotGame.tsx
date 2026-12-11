import { useEffect, useRef, useState } from 'react';
import type { RobotCommand, RobotLevel } from '../../content/types';
import { COMMAND_ICON, COMMAND_LABEL, COMMAND_PY, DIR_DEG, compress, runRobot, type RobotCard, type RobotState } from '../../engine/robot';
import { useStore } from '../../store/StoreProvider';
import { Robot } from '../Mascot';
import { Button, CodeBlock, Feedback, cx } from '../ui';

const STEP_MS = 420;

export function RobotGame({ level, onSolved }: { level: RobotLevel; onSolved: () => void }) {
  const { recordAnswer, profile } = useStore();
  const [cards, setCards] = useState<RobotCard[]>([]);
  const [pos, setPos] = useState<RobotState>({ ...level.start, picked: [] });
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; msg: string } | null>(null);
  const [tries, setTries] = useState(0);
  const [showCode, setShowCode] = useState(!!level.allowRepeat);
  const [bump, setBump] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const reset = () => {
    timers.current.forEach(clearTimeout);
    setPos({ ...level.start, picked: [] });
    setActiveCard(null);
    setRunning(false);
    setBump(false);
  };

  const add = (cmd: RobotCommand) => {
    if (running) return;
    setResult(null);
    reset();
    setCards((c) => (c.length >= 30 ? c : [...c, { cmd, times: 1 }]));
  };

  const run = () => {
    if (!cards.length) return;
    reset();
    setRunning(true);
    setResult(null);
    const res = runRobot(level, cards);
    res.events.forEach((ev, i) => {
      timers.current.push(
        window.setTimeout(() => {
          setActiveCard(ev.card);
          setPos(ev.state);
          if (ev.kind === 'bump') setBump(true);
        }, (i + 1) * STEP_MS),
      );
    });
    timers.current.push(
      window.setTimeout(() => {
        setRunning(false);
        setActiveCard(null);
        const n = tries + 1;
        setTries(n);
        const tooLong = res.success && level.strict && level.maxCards && cards.length > level.maxCards;
        if (tooLong) {
          setResult({ ok: false, msg: `Beep made it! Now can you do it with ${level.maxCards} cards or fewer? Look for cards you can combine.` });
          return;
        }
        recordAnswer(level.id, level.allowRepeat ? 'loops' : 'algorithms', res.success, { attempt: n });
        setResult({ ok: res.success, msg: res.message });
        if (res.success) onSolved();
      }, (res.events.length + 1) * STEP_MS + 150),
    );
  };

  const cell = `min(${Math.floor(560 / Math.max(level.cols, 4))}px, calc((100vw - 4rem) / ${level.cols}))`;
  const items = level.items ?? [];

  return (
    <div className="grid gap-5 lg:grid-cols-[auto_1fr]">
      <div>
        <p className="mb-3 text-lg font-bold">{level.mission}</p>
        <div
          className={cx('inline-grid gap-1 rounded-2xl bg-brand-100 p-1.5', bump && 'animate-shake')}
          style={{ gridTemplateColumns: `repeat(${level.cols}, ${cell})` }}
          role="grid"
          aria-label={`Robot board ${level.cols} by ${level.rows}`}
        >
          {Array.from({ length: level.rows * level.cols }, (_, k) => {
            const x = k % level.cols;
            const y = Math.floor(k / level.cols);
            const wall = level.walls?.some((w) => w.x === x && w.y === y);
            const itemIdx = items.findIndex((it) => it.x === x && it.y === y);
            const isGoal = level.goal.x === x && level.goal.y === y;
            const here = pos.x === x && pos.y === y;
            return (
              <div
                key={k}
                role="gridcell"
                className={cx('relative flex aspect-square items-center justify-center rounded-xl text-2xl sm:text-3xl', wall ? 'bg-stone-300' : 'bg-white')}
              >
                {wall && <span aria-label="wall">🧱</span>}
                {isGoal && !here && <span aria-label="goal">{level.goal.emoji}</span>}
                {itemIdx >= 0 && !pos.picked.includes(itemIdx) && !here && <span aria-label="item">{items[itemIdx].emoji}</span>}
                {here && (
                  <div className="absolute inset-0 flex items-center justify-center transition-all">
                    <Robot character={profile?.avatar ?? 'beep'} size={44} float={false} mood={result?.ok ? 'celebrate' : bump ? 'surprised' : 'happy'} />
                    <span
                      className="absolute -right-0.5 -top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-xs text-white shadow"
                      style={{ transform: `rotate(${DIR_DEG[pos.dir]}deg)` }}
                      aria-label={`facing ${pos.dir}`}
                    >
                      ▲
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {items.length > 0 && (
          <p className="mt-2 text-sm text-ink-soft">
            Collected: {pos.picked.map((i) => items[i].emoji).join(' ') || 'nothing yet'} ({pos.picked.length}/{items.length})
          </p>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-wide text-ink-soft">Command cards</p>
          <div className="flex flex-wrap gap-2">
            {level.commands.map((c) => (
              <Button key={c} variant="secondary" onClick={() => add(c)} disabled={running} aria-label={`Add ${COMMAND_LABEL[c]}`}>
                <span aria-hidden>{COMMAND_ICON[c]}</span> {COMMAND_LABEL[c]}
              </Button>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-bold uppercase tracking-wide text-ink-soft">
              Your program ({cards.length} card{cards.length === 1 ? '' : 's'}
              {level.maxCards ? ` – challenge: ${level.maxCards} or fewer` : ''})
            </p>
            <button className="text-sm font-bold text-brand-600 underline" onClick={() => setShowCode((s) => !s)}>
              {showCode ? 'Hide code' : 'Show as code'}
            </button>
          </div>
          <ol className="flex min-h-16 flex-wrap gap-2 rounded-2xl border-2 border-dashed border-brand-200 bg-brand-50/50 p-3" aria-label="Program">
            {cards.length === 0 && <li className="text-ink-soft">Tap the command cards to add steps here.</li>}
            {cards.map((c, i) => (
              <li
                key={i}
                className={cx(
                  'flex items-center gap-1 rounded-xl bg-white py-1 pl-2 pr-1 font-bold shadow-sm ring-2 transition-all',
                  activeCard === i ? 'scale-110 ring-brand-500' : 'ring-brand-100',
                )}
              >
                <span className="text-xs text-ink-soft">{i + 1}.</span>
                <span aria-hidden>{COMMAND_ICON[c.cmd]}</span>
                <span className="text-sm">{COMMAND_LABEL[c.cmd]}</span>
                {level.allowRepeat && (
                  <span className="ml-1 flex items-center rounded-lg bg-amber-50 text-sm">
                    <button className="px-1.5" aria-label="fewer times" disabled={running} onClick={() => setCards((cs) => cs.map((x, k) => (k === i ? { ...x, times: Math.max(1, x.times - 1) } : x)))}>−</button>
                    <span className="min-w-6 text-center text-amber-800">×{c.times}</span>
                    <button className="px-1.5" aria-label="more times" disabled={running} onClick={() => setCards((cs) => cs.map((x, k) => (k === i ? { ...x, times: Math.min(9, x.times + 1) } : x)))}>+</button>
                  </span>
                )}
                <button
                  className="ml-1 rounded-lg px-1.5 text-ink-soft hover:bg-rose-50 hover:text-rose-600"
                  aria-label={`Remove card ${i + 1}`}
                  disabled={running}
                  onClick={() => {
                    reset();
                    setResult(null);
                    setCards((cs) => cs.filter((_, k) => k !== i));
                  }}
                >
                  ✕
                </button>
              </li>
            ))}
          </ol>
        </div>
        {showCode && cards.length > 0 && (
          <CodeBlock
            code={(level.allowRepeat ? compress(cards) : cards)
              .map((c) => (c.times > 1 ? `for step in range(${c.times}):\n    ${COMMAND_PY[c.cmd]}` : COMMAND_PY[c.cmd]))
              .join('\n')}
          />
        )}
        <div className="flex flex-wrap gap-2">
          <Button size="lg" onClick={run} disabled={running || !cards.length}>
            ▶ Run
          </Button>
          <Button variant="secondary" onClick={reset} disabled={running}>
            ↺ Reset Beep
          </Button>
          <Button variant="ghost" onClick={() => { reset(); setCards([]); setResult(null); }} disabled={running || !cards.length}>
            🗑 Clear all
          </Button>
        </div>
        {result && <Feedback kind={result.ok ? 'good' : 'try'}>{result.msg}</Feedback>}
        {!result?.ok && tries >= 1 && (
          <Feedback kind="hint">
            <strong>Hint:</strong> {level.hint}
          </Feedback>
        )}
      </div>
    </div>
  );
}
