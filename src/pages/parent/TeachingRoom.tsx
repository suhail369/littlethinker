import { Link } from 'react-router-dom';
import { Card } from '../../components/ui';
import { GUIDE_ITEMS } from '../../content/guides';
import { useStore } from '../../store/StoreProvider';

export default function TeachingRoom() {
  const { state } = useStore();
  const groups = new Map<number, { title: string; items: typeof GUIDE_ITEMS }>();
  for (const g of GUIDE_ITEMS) {
    const grp = groups.get(g.module.number) ?? { title: g.module.title, items: [] };
    grp.items.push(g);
    groups.set(g.module.number, grp);
  }
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black">🍎 My Teaching Room</h1>
        <p className="mt-1 max-w-3xl text-lg text-ink-soft">
          Your preparation area. Every lesson has a complete guide: what to say, what to show, questions with answers, common mistakes, activities and homework.
          You don’t need to know anything about programming – every technical word is explained.
        </p>
      </div>
      <Card className="bg-brand-50/60">
        <h2 className="mb-2 font-black">How to use a guide (5 minutes before the lesson)</h2>
        <ol className="list-decimal space-y-1 pl-5">
          <li>Open the lesson and read “Words explained for you” and the objective.</li>
          <li>Gather the materials (always simple household things).</li>
          <li>Press <strong>START TEACHING THIS LESSON</strong> – the guided screen shows one step at a time.</li>
          <li>Afterwards, use the checklist to see what they understood.</li>
        </ol>
      </Card>
      {[...groups.entries()].map(([num, grp]) => (
        <section key={num}>
          <h2 className="mb-3 text-xl font-black">Module {num}: {grp.title}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {grp.items.map((g) => {
              const done = (state.parent.teaching[g.id] ?? []).length;
              return (
                <Link key={g.id} to={`/parent/teach/${g.id}`} className="rounded-2xl bg-white p-4 ring-1 ring-brand-100 transition hover:-translate-y-0.5 hover:shadow">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl" aria-hidden>{g.emoji}</span>
                    <span className="text-xs font-bold text-ink-soft">⏱ {g.guide.minutes} min</span>
                  </div>
                  <p className="mt-1 font-black">{g.title}</p>
                  <p className="line-clamp-2 text-sm text-ink-soft">{g.guide.objective}</p>
                  {done > 0 && <p className="mt-1 text-xs font-bold text-emerald-700">{done >= 6 ? '✅ Taught' : `In progress: ${done}/6 steps`}</p>}
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
