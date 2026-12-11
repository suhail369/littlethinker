import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Robot } from '../components/Mascot';
import { levelFor } from '../engine/rewards';
import { overallProgress } from '../store/progress';
import { useStore } from '../store/StoreProvider';
import type { ProfileId } from '../store/state';
import { ProgressBar } from '../components/ui';

export default function WhoIsLearning() {
  const { state, setActive, markWelcomed } = useStore();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = params.get('next') || '/';
  const choose = (id: ProfileId) => {
    setActive(id);
    markWelcomed();
    navigate(next);
  };
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-8 px-5 py-10">
      <h1 className="text-center text-4xl font-black">Who is learning today?</h1>
      <div className="grid w-full gap-5 sm:grid-cols-2">
        {(['p1', 'p2'] as ProfileId[]).map((id) => {
          const p = state.profiles[id];
          const lv = levelFor(p.stars);
          return (
            <button
              key={id}
              onClick={() => choose(id)}
              className="group flex flex-col items-center gap-3 rounded-[2rem] bg-white p-6 shadow-lg ring-2 ring-brand-100 transition hover:-translate-y-1 hover:ring-brand-400 focus-visible:ring-brand-500"
            >
              <Robot character={p.avatar} size={110} mood="happy" />
              <span className="text-2xl font-black">{p.nickname}</span>
              <span className="text-sm font-bold text-ink-soft">
                Level {lv.level} · {lv.name}
              </span>
              <ProgressBar value={overallProgress(p).pct} label={`${p.nickname} progress`} />
            </button>
          );
        })}
      </div>
      <p className="text-center text-sm text-ink-soft">
        Grown-ups can change names in <Link className="font-bold text-brand-700 underline" to="/parent/settings">Parent mode</Link>. No sign-up or personal details needed.
      </p>
    </main>
  );
}
