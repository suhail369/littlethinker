import { useMemo, useState } from 'react';
import { RobotGame } from '../components/activities/RobotGame';
import { CodeExerciseView } from '../components/CodeRunner';
import { PuzzlePlayer } from '../components/lab/PuzzlePlayer';
import { MascotSays } from '../components/Mascot';
import { Button, Card, PageTitle, cx } from '../components/ui';
import { ALL_LESSONS } from '../content/curriculum';
import { labInfo } from '../content/labMeta';
import { pythonExercises } from '../content/practice/exercises';
import type { Difficulty, LabCategory, RobotLevel } from '../content/types';
import { seededPuzzle, suggestedDifficulty } from '../engine/puzzles';
import { hashString, seeded } from '../engine/rng';
import { levelFor } from '../engine/rewards';
import { codeLabUnlocked } from '../store/progress';
import { useProfile, useStore } from '../store/StoreProvider';
import { today } from '../store/state';

const ROBOT_LEVELS: RobotLevel[] = ALL_LESSONS.filter((l) => l.moduleId === 'm1' || l.moduleId === 'm2').flatMap((l) =>
  l.steps.flatMap((s) => (s.type === 'robot' ? s.levels : [])),
);

const pickFrom = <T,>(arr: T[], key: string) => arr[hashString(key) % arr.length];

export default function Daily() {
  const p = useProfile();
  const { markDaily } = useStore();
  const date = today();
  const done = p.daily[date] ?? [];
  const [open, setOpen] = useState<string | null>(null);
  const key = `${date}:${p.id}`;

  const plan = useMemo(() => {
    const mk = (part: string, cats: LabCategory[]) => {
      const cat = pickFrom(cats, `${key}:${part}`);
      const d = suggestedDifficulty(p.lab[cat]?.rating, p.age);
      return { part, cat, puzzle: seededPuzzle(cat, d, `${key}:${part}:${cat}`) };
    };
    const lvl = levelFor(p.stars).level;
    const codeD = (lvl >= 7 ? 3 : lvl >= 4 ? 2 : 1) as Difficulty;
    const pool = pythonExercises.filter((e) => (e.difficulty ?? 1) === codeD);
    const rng = seeded(`${key}:code`);
    return {
      logic: mk('logic', ['logic', 'deduction', 'detective']),
      pattern: mk('pattern', ['number-patterns', 'pattern-recognition']),
      problem: mk('problem', ['math-reasoning', 'decomposition', 'sequencing', 'maze']),
      exercise: pool.length ? pool[Math.floor(rng() * pool.length)] : pythonExercises[0],
      robot: ROBOT_LEVELS.length ? ROBOT_LEVELS[Math.floor(rng() * ROBOT_LEVELS.length)] : null,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const coding = codeLabUnlocked(p);
  const items = [
    { part: 'logic', emoji: '🧠', title: 'Logic puzzle', sub: labInfo(plan.logic.cat).name },
    { part: 'pattern', emoji: '🔍', title: 'Pattern challenge', sub: labInfo(plan.pattern.cat).name },
    { part: 'problem', emoji: '🧩', title: 'Problem solving', sub: labInfo(plan.problem.cat).name },
    { part: 'code', emoji: coding ? '🐍' : '🤖', title: 'Coding (optional)', sub: coding ? plan.exercise.title : 'Robot programming' },
  ];

  const last14 = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    const k = today(d);
    return { k, n: (p.daily[k] ?? []).length, label: d.toLocaleDateString(undefined, { weekday: 'narrow' }) };
  });

  return (
    <div className="mx-auto max-w-5xl">
      <PageTitle emoji="📅" title="Daily Thinking Challenge" subtitle={new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })} />
      <MascotSays character={p.avatar} mood="happy" size={80} className="mb-6">
        Four fresh challenges, made just for you today. No rush and no pressure – do as many as you like, any day you like!
      </MascotSays>
      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => {
          const isDone = done.includes(it.part);
          return (
            <button
              key={it.part}
              onClick={() => setOpen(open === it.part ? null : it.part)}
              aria-expanded={open === it.part}
              className={cx('rounded-3xl p-4 text-left ring-2 transition hover:-translate-y-0.5', isDone ? 'bg-emerald-50 ring-emerald-300' : open === it.part ? 'bg-brand-50 ring-brand-400' : 'bg-white ring-brand-100')}
            >
              <div className="flex justify-between text-3xl">
                <span aria-hidden>{it.emoji}</span>
                {isDone && <span aria-label="done">✅</span>}
              </div>
              <div className="mt-1 text-lg font-black">{it.title}</div>
              <div className="text-sm text-ink-soft">{it.sub}</div>
            </button>
          );
        })}
      </div>

      {open && (
        <Card className="mb-8 p-5 sm:p-8">
          {open === 'logic' && <PuzzlePlayer key={plan.logic.puzzle.id} puzzle={plan.logic.puzzle} onResult={() => markDaily('logic')} />}
          {open === 'pattern' && <PuzzlePlayer key={plan.pattern.puzzle.id} puzzle={plan.pattern.puzzle} onResult={() => markDaily('pattern')} />}
          {open === 'problem' && <PuzzlePlayer key={plan.problem.puzzle.id} puzzle={plan.problem.puzzle} onResult={() => markDaily('problem')} />}
          {open === 'code' &&
            (coding ? (
              <CodeExerciseView ex={plan.exercise} onSolved={() => markDaily('code')} />
            ) : plan.robot ? (
              <RobotGame level={plan.robot} onSolved={() => markDaily('code')} />
            ) : null)}
          <div className="mt-6 text-right">
            <Button variant="ghost" onClick={() => setOpen(null)}>Close</Button>
          </div>
        </Card>
      )}

      <Card>
        <h2 className="mb-3 text-lg font-black">My last two weeks</h2>
        <div className="flex flex-wrap gap-2">
          {last14.map((d) => (
            <div key={d.k} className="flex flex-col items-center gap-1" title={`${d.k}: ${d.n} of 4`}>
              <span className={cx('flex h-10 w-10 items-center justify-center rounded-xl text-sm font-black', d.n >= 4 ? 'bg-emerald-400 text-white' : d.n > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-brand-50 text-brand-300')}>
                {d.n || '·'}
              </span>
              <span className="text-xs text-ink-soft">{d.label}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-ink-soft">Every challenge you try helps your brain grow – missing a day is totally fine.</p>
      </Card>
    </div>
  );
}
