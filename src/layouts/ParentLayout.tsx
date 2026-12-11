import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Robot } from '../components/Mascot';
import { Button, Card, cx } from '../components/ui';
import { useStore } from '../store/StoreProvider';

const NAV = [
  { to: '/parent', label: 'Dashboard', icon: '📊', end: true },
  { to: '/parent/teach', label: 'My Teaching Room', icon: '🍎' },
  { to: '/parent/settings', label: 'Settings', icon: '⚙️' },
];
const SESSION_KEY = 'lt-parent-ok';

function Gate({ onPass }: { onPass: () => void }) {
  const { state } = useStore();
  const [pin, setPin] = useState('');
  const [err, setErr] = useState(false);
  const navigate = useNavigate();
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-5 p-6">
      <Robot mood="thinking" size={100} />
      <Card className="w-full space-y-4 text-center">
        <h1 className="text-2xl font-black">👪 Parent / Teacher area</h1>
        {state.parent.pin ? (
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (pin === state.parent.pin) onPass();
              else {
                setErr(true);
                setPin('');
              }
            }}
          >
            <p className="text-ink-soft">Enter your parent PIN.</p>
            <input
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
              inputMode="numeric"
              type="password"
              autoFocus
              aria-label="Parent PIN"
              className="w-40 rounded-2xl border-2 border-brand-200 px-4 py-3 text-center text-2xl font-black tracking-[0.5em]"
            />
            {err && <p className="text-sm font-bold text-rose-600">That PIN isn’t right.</p>}
            <div><Button type="submit" size="lg">Enter</Button></div>
          </form>
        ) : (
          <>
            <p className="text-ink-soft">This area is for grown-ups: progress reports and step-by-step teaching guides. You can add a PIN in Settings to keep it private.</p>
            <Button size="lg" onClick={onPass}>I’m a grown-up – continue</Button>
          </>
        )}
        <button className="text-sm font-bold text-brand-700 underline" onClick={() => navigate('/')}>Back to the children’s area</button>
      </Card>
    </main>
  );
}

export function ParentLayout() {
  const [ok, setOk] = useState(() => sessionStorage.getItem(SESSION_KEY) === '1');
  const navigate = useNavigate();
  if (!ok)
    return (
      <Gate
        onPass={() => {
          sessionStorage.setItem(SESSION_KEY, '1');
          setOk(true);
        }}
      />
    );
  return (
    <div className="min-h-screen bg-slate-50/60">
      <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-2">
          <span className="mr-3 flex items-center gap-2 font-black text-brand-700">
            <Robot size={32} float={false} /> Parent &amp; Teacher Mode
          </span>
          <nav className="flex flex-wrap gap-1" aria-label="Parent">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => cx('rounded-xl px-3 py-1.5 text-sm font-bold', isActive ? 'bg-brand-100 text-brand-700' : 'text-ink-soft hover:bg-slate-100')}>
                {n.icon} {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex gap-2">
            <Button size="sm" variant="ghost" onClick={() => { sessionStorage.removeItem(SESSION_KEY); setOk(false); }}>🔒 Lock</Button>
            <Button size="sm" variant="secondary" onClick={() => navigate('/')}>← Child mode</Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
