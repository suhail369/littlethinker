import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PuzzlePlayer } from '../components/lab/PuzzlePlayer';
import { Button, Card, EmptyState, LinkButton } from '../components/ui';
import { DIFFICULTY_NAME, LAB_CATEGORIES } from '../content/labMeta';
import type { Difficulty, LabCategory } from '../content/types';
import { newPuzzle, suggestedDifficulty } from '../engine/puzzles';
import { useProfile } from '../store/StoreProvider';

export default function LabPlay() {
  const { category = '' } = useParams();
  const p = useProfile();
  const info = LAB_CATEGORIES.find((c) => c.id === category);
  const suggested = suggestedDifficulty(p.lab[category as LabCategory]?.rating, p.age);
  const [difficulty, setDifficulty] = useState<Difficulty>(suggested);
  const [round, setRound] = useState(0);
  const [streak, setStreak] = useState(0);
  const puzzle = useMemo(() => (info ? newPuzzle(info.id, difficulty) : null), [info, difficulty, round]);

  if (!info || !puzzle) return <EmptyState emoji="🤔" title="Puzzle type not found"><LinkButton to="/lab">Back to the lab</LinkButton></EmptyState>;

  return (
    <div className="mx-auto max-w-4xl">
      <Link to="/lab" className="mb-3 inline-block font-bold text-brand-700">← Thinking Lab</Link>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-black">
          {info.emoji} {info.name}
        </h1>
        <div className="flex gap-1 rounded-2xl bg-white p-1 ring-1 ring-brand-100" role="radiogroup" aria-label="Difficulty">
          {([1, 2, 3] as Difficulty[]).map((d) => (
            <button
              key={d}
              role="radio"
              aria-checked={difficulty === d}
              onClick={() => { setDifficulty(d); setRound((r) => r + 1); }}
              className={`rounded-xl px-3 py-1.5 font-bold ${difficulty === d ? 'bg-brand-500 text-white' : 'text-ink-soft hover:bg-brand-50'}`}
            >
              {DIFFICULTY_NAME[d]}
              {d === suggested && <span className="ml-1 text-xs">★</span>}
            </button>
          ))}
        </div>
      </div>
      {streak >= 3 && difficulty < 3 && (
        <div className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl bg-emerald-50 p-3 font-bold text-emerald-800 ring-1 ring-emerald-200">
          🚀 You solved {streak} in a row on your own! Ready for something harder?
          <Button size="sm" variant="success" onClick={() => { setDifficulty((d) => (d + 1) as Difficulty); setStreak(0); setRound((r) => r + 1); }}>
            Try {DIFFICULTY_NAME[(difficulty + 1) as Difficulty]}
          </Button>
        </div>
      )}
      <Card className="p-5 sm:p-8">
        <PuzzlePlayer
          key={puzzle.id + round}
          puzzle={puzzle}
          onResult={(r) => setStreak((s) => (r.solved && r.hints === 0 && r.firstTry ? s + 1 : 0))}
          onNext={() => setRound((r) => r + 1)}
        />
      </Card>
      <p className="mt-3 text-center text-sm text-ink-soft">★ = suggested level for you. Speed doesn’t matter – careful thinking does!</p>
    </div>
  );
}
