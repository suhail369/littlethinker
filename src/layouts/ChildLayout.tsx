import { useEffect, useRef } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Robot } from '../components/Mascot';
import { Stars, cx } from '../components/ui';
import { levelFor } from '../engine/rewards';
import { useStore } from '../store/StoreProvider';

const NAV = [
  { to: '/', label: 'Home', icon: '🏠', end: true },
  { to: '/learn', label: 'Learn', icon: '🗺️' },
  { to: '/lab', label: 'Thinking Lab', icon: '🧪' },
  { to: '/practice', label: 'Practice', icon: '🎯' },
  { to: '/rewards', label: 'Rewards', icon: '🏆' },
];

/** Counts active learning time (only while the tab is visible and the child is interacting). */
function useLearningTime() {
  const { addTime, state } = useStore();
  const lastInput = useRef(Date.now());
  useEffect(() => {
    const mark = () => (lastInput.current = Date.now());
    const events = ['pointerdown', 'keydown', 'scroll', 'pointermove'];
    events.forEach((e) => window.addEventListener(e, mark, { passive: true }));
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible' && Date.now() - lastInput.current < 90_000) addTime(30);
    }, 30_000);
    return () => {
      clearInterval(timer);
      events.forEach((e) => window.removeEventListener(e, mark));
    };
  }, [addTime, state.active]);
}

export function ChildLayout() {
  const { profile, saveError } = useStore();
  const navigate = useNavigate();
  const loc = useLocation();
  useLearningTime();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [loc.pathname]);
  if (!profile) return null;
  const lv = levelFor(profile.stars);

  return (
    <div className="min-h-screen pb-24 md:pb-8">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-xl focus:bg-white focus:p-3">
        Skip to content
      </a>
      <header className="no-print sticky top-0 z-40 border-b border-brand-100 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2">
          <NavLink to="/" className="flex items-center gap-2" aria-label="Little Thinkers home">
            <Robot size={38} float={false} character="beep" />
            <span className="hidden leading-none xl:block">
              <span className="block text-lg font-black tracking-tight text-brand-700">LITTLE THINKERS</span>
              <span className="text-xs font-bold text-ink-soft">Think Like a Programmer!</span>
            </span>
          </NavLink>
          <nav className="ml-2 hidden gap-1 md:flex" aria-label="Main">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.end}
                className={({ isActive }) =>
                  cx('whitespace-nowrap rounded-2xl px-3 py-2 font-bold transition', isActive ? 'bg-brand-100 text-brand-700' : 'text-ink-soft hover:bg-brand-50 hover:text-ink')
                }
              >
                <span aria-hidden>{n.icon}</span> {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Stars n={profile.stars} className="rounded-full bg-amber-50 px-3 py-1" />
            <button
              onClick={() => navigate('/who')}
              className="flex shrink-0 items-center gap-2 rounded-full bg-brand-50 py-1 pl-1 pr-1 font-bold lg:pr-3 hover:bg-brand-100"
              title="Switch learner"
            >
              <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-white">
                <Robot size={26} float={false} character={profile.avatar} />
              </span>
              <span className="hidden max-w-24 truncate text-sm lg:inline">{profile.nickname}</span>
              <span className="hidden text-xs text-ink-soft lg:inline">Lv {lv.level}</span>
            </button>
            <NavLink to="/parent" className="rounded-full px-3 py-1.5 text-sm font-bold text-ink-soft ring-1 ring-brand-100 hover:bg-brand-50" title="Parent / Teacher mode">
              👪 <span className="hidden lg:inline">Grown-ups</span>
            </NavLink>
          </div>
        </div>
      </header>
      {saveError && (
        <div className="bg-amber-100 p-2 text-center text-sm font-bold text-amber-900">Progress couldn’t be saved on this device (storage is full or blocked).</div>
      )}
      <main id="main" className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
      <nav className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-brand-100 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden" aria-label="Main">
        {NAV.map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            end={n.end}
            className={({ isActive }) => cx('flex flex-col items-center py-2 text-xs font-bold', isActive ? 'text-brand-700' : 'text-ink-soft')}
          >
            <span className="text-xl" aria-hidden>{n.icon}</span>
            {n.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
