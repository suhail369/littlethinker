import { Link } from 'react-router-dom';
import { Card, PageTitle } from '../components/ui';
import { LAB_CATEGORIES, DIFFICULTY_NAME } from '../content/labMeta';
import { suggestedDifficulty } from '../engine/puzzles';
import { useProfile } from '../store/StoreProvider';

export default function ThinkingLab() {
  const p = useProfile();
  const total = Object.values(p.lab).reduce((s, v) => s + (v?.solved ?? 0), 0);
  return (
    <div>
      <PageTitle emoji="🧪" title="Thinking Lab" subtitle="No code needed – just your brilliant brain! Every puzzle is new.">
        <span className="rounded-full bg-emerald-50 px-4 py-2 font-black text-emerald-700">🧩 {total} solved</span>
      </PageTitle>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LAB_CATEGORIES.map((c) => {
          const s = p.lab[c.id];
          const d = suggestedDifficulty(s?.rating, p.age);
          return (
            <Link key={c.id} to={`/lab/${c.id}`} className="group block">
              <Card className="h-full transition group-hover:-translate-y-1 group-hover:shadow-lg">
                <div className="flex items-start justify-between">
                  <span className="text-4xl" aria-hidden>{c.emoji}</span>
                  {s?.solved ? <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-black text-emerald-700">{s.solved} solved</span> : <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-black text-brand-700">New!</span>}
                </div>
                <h2 className="mt-2 text-xl font-black">{c.name}</h2>
                <p className="text-ink-soft">{c.blurb}</p>
                <p className="mt-2 text-sm font-bold text-brand-600">Suggested for you: {DIFFICULTY_NAME[d]}</p>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
