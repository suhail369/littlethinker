import { Robot } from '../components/Mascot';
import { Card, PageTitle, ProgressBar, Stars, cx } from '../components/ui';
import { BADGES, CHARACTERS, LEVELS, levelFor } from '../engine/rewards';
import { useProfile, useStore } from '../store/StoreProvider';

export default function Rewards() {
  const p = useProfile();
  const { setAvatar } = useStore();
  const lv = levelFor(p.stars);
  const earned = BADGES.filter((b) => p.badges[b.id]).length;
  return (
    <div className="space-y-6">
      <PageTitle emoji="🏆" title="My Rewards" subtitle="Stars come from thinking, trying again, explaining and improving – not just getting things right." />
      <Card className="grid items-center gap-6 sm:grid-cols-[auto_1fr]">
        <Robot character={p.avatar} mood="celebrate" size={110} />
        <div>
          <Stars n={p.stars} className="text-3xl" />
          <p className="text-2xl font-black">Level {lv.level}: {lv.name}</p>
          <ProgressBar value={lv.progress} color="bg-amber-400" className="mt-2" label="Level progress" />
          <p className="mt-1 text-sm text-ink-soft">{lv.next ? `${lv.toNext} ⭐ to “${lv.next.name}”` : 'You reached the top level!'}</p>
        </div>
      </Card>

      <section>
        <h2 className="mb-3 text-2xl font-black">🤖 Robot friends</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CHARACTERS.map((c) => {
            const unlocked = lv.level >= c.unlockLevel;
            const chosen = p.avatar === c.id;
            return (
              <button
                key={c.id}
                disabled={!unlocked}
                onClick={() => setAvatar(c.id)}
                aria-pressed={chosen}
                className={cx('flex flex-col items-center gap-1 rounded-3xl bg-white p-4 ring-2 transition', chosen ? 'ring-brand-500' : 'ring-brand-100', unlocked ? 'hover:-translate-y-1' : 'opacity-50 grayscale')}
              >
                <Robot character={c} size={70} float={false} />
                <span className="font-black">{c.name}</span>
                <span className="text-center text-xs text-ink-soft">{unlocked ? c.personality : `Unlocks at level ${c.unlockLevel}`}</span>
                {chosen && <span className="text-xs font-black text-brand-600">Chosen!</span>}
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-2xl font-black">🏅 Badges ({earned}/{BADGES.length})</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {BADGES.map((b) => {
            const has = !!p.badges[b.id];
            return (
              <div key={b.id} className={cx('flex flex-col items-center rounded-3xl bg-white p-4 text-center ring-1 ring-brand-100', !has && 'opacity-55')}>
                <span className={cx('mb-2 flex h-16 w-16 items-center justify-center rounded-full text-4xl', has ? 'bg-gradient-to-br from-amber-100 to-amber-300' : 'bg-brand-50 grayscale')}>{b.emoji}</span>
                <span className="font-black">{b.name}</span>
                <span className="text-xs text-ink-soft">{b.description}</span>
                {has && <span className="mt-1 text-xs font-bold text-emerald-700">Earned {new Date(p.badges[b.id]).toLocaleDateString()}</span>}
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-2xl font-black">📈 Levels</h2>
        <ol className="flex flex-wrap gap-2">
          {LEVELS.map((l, i) => (
            <li key={l.name} className={cx('rounded-full px-3 py-1 text-sm font-bold', i < lv.level ? 'bg-amber-100 text-amber-800' : 'bg-brand-50 text-ink-soft')}>
              {i + 1}. {l.name} <span className="opacity-60">({l.stars}⭐)</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
