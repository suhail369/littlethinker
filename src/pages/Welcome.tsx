import { useNavigate } from 'react-router-dom';
import { MascotSays } from '../components/Mascot';
import { Button } from '../components/ui';
import { useStore } from '../store/StoreProvider';

export default function Welcome() {
  const { markWelcomed, state } = useStore();
  const navigate = useNavigate();
  const go = (next: string) => {
    markWelcomed();
    navigate(state.active ? next : `/who?next=${encodeURIComponent(next)}`);
  };
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-8 px-5 py-10 text-center">
      <div className="space-y-2 animate-fade-up">
        <p className="text-sm font-black uppercase tracking-[0.3em] text-brand-500">Little Thinkers</p>
        <h1 className="text-5xl font-black tracking-tight sm:text-6xl">HELLO, LITTLE THINKER!</h1>
        <p className="text-xl text-ink-soft sm:text-2xl">Welcome to your own programming adventure!</p>
      </div>
      <MascotSays mood="wave" size={130} className="text-left">
        Today, we are going to learn how to <strong>think like a programmer</strong>. You don’t need to know anything about computers.
        Let’s start with a fun game!
      </MascotSays>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button size="lg" onClick={() => go('/lesson/m1-l1')} className="text-xl" autoFocus>
          🚀 Start Learning
        </Button>
        <Button size="lg" variant="secondary" onClick={() => go('/lab')} className="text-xl">
          🧪 Explore Thinking Lab
        </Button>
      </div>
    </main>
  );
}
