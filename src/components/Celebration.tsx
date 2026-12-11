import { useEffect, useMemo } from 'react';
import { badgeById, CHARACTERS } from '../engine/rewards';
import { useStore } from '../store/StoreProvider';
import { Robot } from './Mascot';
import { Button } from './ui';

const CONFETTI_COLORS = ['#7c6cf2', '#38bdf8', '#34d399', '#fbbf24', '#f472b6', '#fb923c'];

export function Confetti({ pieces = 60 }: { pieces?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: pieces }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        dur: 1.8 + Math.random() * 1.4,
        dx: `${(Math.random() - 0.5) * 30}vw`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        w: 6 + Math.random() * 6,
        round: Math.random() > 0.6,
      })),
    [pieces],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden>
      {items.map((c, i) => (
        <span
          key={i}
          className="absolute top-0 block"
          style={{
            left: `${c.left}%`,
            width: c.w,
            height: c.round ? c.w : c.w * 1.6,
            borderRadius: c.round ? '50%' : 2,
            background: c.color,
            animation: `confetti-fall ${c.dur}s ease-in ${c.delay}s both`,
            ['--dx' as string]: c.dx,
          }}
        />
      ))}
    </div>
  );
}

/** Shows star toasts, badge awards and level-ups queued by the store. */
export function CelebrationLayer() {
  const { celebrations, dismissCelebration, profile } = useStore();
  const toasts = celebrations.filter((c) => c.kind === 'stars');
  const big = celebrations.find((c) => c.kind !== 'stars');

  useEffect(() => {
    if (!toasts.length) return;
    const t = setTimeout(() => dismissCelebration(toasts[0].id), 1800);
    return () => clearTimeout(t);
  }, [toasts, dismissCelebration]);

  return (
    <>
      <div className="no-print pointer-events-none fixed bottom-24 left-1/2 z-[55] flex -translate-x-1/2 flex-col items-center gap-2 sm:bottom-8" aria-live="polite">
        {toasts.slice(0, 1).map((t) =>
          t.kind === 'stars' ? (
            <div key={t.id} className="flex items-center gap-2 rounded-full bg-amber-100 px-5 py-2 text-lg font-black text-amber-800 shadow-lg ring-2 ring-amber-200 animate-pop">
              <span aria-hidden>⭐</span>+{t.amount} <span className="font-bold text-amber-700">{t.reason}</span>
            </div>
          ) : null,
        )}
      </div>
      {big && (
        <div className="fixed inset-0 z-[58] flex items-center justify-center bg-ink/30 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
          <Confetti />
          <div className="w-full max-w-sm rounded-[2rem] bg-white p-8 text-center shadow-2xl animate-pop">
            {big.kind === 'badge' && (() => {
              const b = badgeById(big.badgeId)!;
              return (
                <>
                  <div className="mx-auto mb-3 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-amber-100 to-amber-300 text-6xl shadow-inner ring-4 ring-amber-200">{b.emoji}</div>
                  <p className="text-sm font-bold uppercase tracking-widest text-amber-600">New badge!</p>
                  <h2 className="mb-2 text-3xl font-black">{b.name}</h2>
                  <p className="mb-6 text-ink-soft">{b.description}</p>
                </>
              );
            })()}
            {big.kind === 'level' && (
              <>
                <div className="mx-auto mb-2 flex justify-center">
                  <Robot mood="celebrate" character={profile?.avatar ?? 'beep'} size={110} />
                </div>
                <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Level up!</p>
                <h2 className="mb-2 text-3xl font-black">
                  Level {big.level}: {big.name}
                </h2>
                {CHARACTERS.filter((c) => c.unlockLevel === big.level).map((c) => (
                  <p key={c.id} className="mb-2 font-bold text-emerald-700">
                    🎁 You unlocked a new robot friend: {c.name}! Choose it in Rewards.
                  </p>
                ))}
                <p className="mb-6 text-ink-soft">Your brain is getting stronger every day.</p>
              </>
            )}
            <Button size="lg" onClick={() => dismissCelebration(big.id)} autoFocus>
              Yay! Keep going
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
