import { useEffect, useRef, useState } from 'react';
import type { MazeData } from '../../content/types';
import { Robot } from '../Mascot';
import { Button, Feedback, cx } from '../ui';

type Dir = 'n' | 'e' | 's' | 'w';
const D: Record<Dir, [number, number]> = { n: [0, -1], e: [1, 0], s: [0, 1], w: [-1, 0] };
const ARROW: Record<Dir, string> = { n: '⬆️', e: '➡️', s: '⬇️', w: '⬅️' };
const KEY: Record<string, Dir> = { ArrowUp: 'n', ArrowRight: 'e', ArrowDown: 's', ArrowLeft: 'w' };

/** Maze: walk with arrows, or plan the whole route as a program and run it. */
export function MazeBoard({ data, onAttempt, solvedExternally, avatar }: { data: MazeData; onAttempt: (ok: boolean) => void; solvedExternally: boolean; avatar: string }) {
  const [pos, setPos] = useState(data.start);
  const [trail, setTrail] = useState<string[]>([`${data.start.x},${data.start.y}`]);
  const [prog, setProg] = useState<Dir[]>([]);
  const [running, setRunning] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [done, setDone] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const canMove = (x: number, y: number, d: Dir) => data.open[y][x][d];

  const walk = (d: Dir) => {
    if (done || running || data.mode !== 'walk') return;
    if (!canMove(pos.x, pos.y, d)) {
      setMsg({ ok: false, text: 'Bump! There’s a wall that way.' });
      return;
    }
    const np = { x: pos.x + D[d][0], y: pos.y + D[d][1] };
    setPos(np);
    setTrail((t) => [...t, `${np.x},${np.y}`]);
    setMsg(null);
    if (np.x === data.goal.x && np.y === data.goal.y) {
      setDone(true);
      setMsg({ ok: true, text: 'You found the way out! 🎉' });
      onAttempt(true);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const d = KEY[e.key];
      if (!d) return;
      e.preventDefault();
      if (data.mode === 'walk') walk(d);
      else if (!running && !done) setProg((p) => [...p, d]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const run = () => {
    timers.current.forEach(clearTimeout);
    setRunning(true);
    setMsg(null);
    let cur = data.start;
    const path: { x: number; y: number }[] = [];
    let bump = -1;
    for (let i = 0; i < prog.length; i++) {
      const d = prog[i];
      if (!canMove(cur.x, cur.y, d)) {
        bump = i;
        break;
      }
      cur = { x: cur.x + D[d][0], y: cur.y + D[d][1] };
      path.push(cur);
    }
    setPos(data.start);
    setTrail([`${data.start.x},${data.start.y}`]);
    path.forEach((pt, i) =>
      timers.current.push(
        window.setTimeout(() => {
          setPos(pt);
          setTrail((t) => [...t, `${pt.x},${pt.y}`]);
        }, (i + 1) * 260),
      ),
    );
    timers.current.push(
      window.setTimeout(() => {
        setRunning(false);
        const atGoal = cur.x === data.goal.x && cur.y === data.goal.y;
        if (bump >= 0) setMsg({ ok: false, text: `Step ${bump + 1} (${ARROW[prog[bump]]}) bumps into a wall. Fix that step and run again!` });
        else if (atGoal) {
          setDone(true);
          setMsg({ ok: true, text: `Perfect plan! Your ${prog.length}-step program reached the exit. 🎉` });
        } else setMsg({ ok: false, text: 'Your program finished, but the robot isn’t at the exit yet. Add more steps!' });
        onAttempt(bump < 0 && atGoal);
      }, (path.length + 1) * 260 + 100),
    );
  };

  const cell = data.cols > 7 ? 'h-9 w-9 sm:h-11 sm:w-11' : 'h-11 w-11 sm:h-14 sm:w-14';
  const finished = done || solvedExternally;

  return (
    <div className="grid gap-5 lg:grid-cols-[auto_1fr]">
      <div className="inline-grid self-start rounded-xl bg-white p-1 ring-2 ring-ink/80" style={{ gridTemplateColumns: `repeat(${data.cols}, auto)` }} aria-label="Maze">
        {data.open.map((row, y) =>
          row.map((o, x) => {
            const here = pos.x === x && pos.y === y;
            const goal = data.goal.x === x && data.goal.y === y;
            const visited = trail.includes(`${x},${y}`);
            return (
              <div
                key={`${x}-${y}`}
                className={cx(
                  'relative flex items-center justify-center border-ink/80',
                  cell,
                  !o.n && 'border-t-[3px]',
                  !o.s && 'border-b-[3px]',
                  !o.w && 'border-l-[3px]',
                  !o.e && 'border-r-[3px]',
                  visited && !here && 'bg-brand-100',
                  goal && 'bg-emerald-100',
                )}
              >
                {goal && !here && <span className="text-xl" aria-label="exit">🏁</span>}
                {here && <Robot character={avatar} size={30} float={false} mood={finished ? 'celebrate' : 'happy'} />}
              </div>
            );
          }),
        )}
      </div>
      <div className="space-y-4">
        {data.mode === 'walk' ? (
          <>
            <p className="font-bold">Use the arrow buttons (or your keyboard arrows) to walk to the 🏁.</p>
            <div className="grid w-44 grid-cols-3 gap-2">
              <span />
              <Button variant="secondary" onClick={() => walk('n')} aria-label="Up">⬆️</Button>
              <span />
              <Button variant="secondary" onClick={() => walk('w')} aria-label="Left">⬅️</Button>
              <Button variant="secondary" onClick={() => walk('s')} aria-label="Down">⬇️</Button>
              <Button variant="secondary" onClick={() => walk('e')} aria-label="Right">➡️</Button>
            </div>
          </>
        ) : (
          <>
            <p className="font-bold">Plan the WHOLE route first, like a programmer. Then press Run!</p>
            <div className="flex gap-2">
              {(['n', 'e', 's', 'w'] as Dir[]).map((d) => (
                <Button key={d} variant="secondary" onClick={() => setProg((p) => [...p, d])} disabled={running || finished} aria-label={`Add ${d}`}>
                  {ARROW[d]}
                </Button>
              ))}
            </div>
            <ol className="flex min-h-14 flex-wrap gap-1 rounded-2xl border-2 border-dashed border-brand-200 p-2" aria-label="Your route program">
              {prog.length === 0 && <li className="text-ink-soft">Tap arrows to add steps.</li>}
              {prog.map((d, i) => (
                <li key={i}>
                  <button
                    className="rounded-lg bg-white px-1.5 py-1 text-lg shadow-sm ring-1 ring-brand-100 hover:bg-rose-50"
                    onClick={() => !running && !finished && setProg((p) => p.filter((_, k) => k !== i))}
                    aria-label={`Step ${i + 1}: ${d}. Tap to remove.`}
                    title="Tap to remove"
                  >
                    {ARROW[d]}
                  </button>
                </li>
              ))}
            </ol>
            <div className="flex gap-2">
              <Button size="lg" onClick={run} disabled={running || !prog.length || finished}>▶ Run</Button>
              <Button variant="ghost" onClick={() => setProg((p) => p.slice(0, -1))} disabled={running || !prog.length || finished}>⌫ Undo</Button>
            </div>
          </>
        )}
        {msg && <Feedback kind={msg.ok ? 'good' : 'try'}>{msg.text}</Feedback>}
      </div>
    </div>
  );
}
