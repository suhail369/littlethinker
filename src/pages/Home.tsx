import { Link } from 'react-router-dom';
import { MascotSays } from '../components/Mascot';
import { Card, LinkButton, ProgressBar, cx } from '../components/ui';
import { moduleById } from '../content/curriculum';
import { levelFor } from '../engine/rewards';
import { codeLabUnlocked, nextLesson, overallProgress, projectsUnlocked } from '../store/progress';
import { useProfile } from '../store/StoreProvider';
import { today } from '../store/state';

function Tile({ to, emoji, title, text, locked, badge }: { to: string; emoji: string; title: string; text: string; locked?: string; badge?: string }) {
  const inner = (
    <>
      <div className="flex items-start justify-between">
        <span className="text-4xl" aria-hidden>{emoji}</span>
        {badge && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-black text-emerald-800">{badge}</span>}
        {locked && <span className="text-xl" aria-label="locked">🔒</span>}
      </div>
      <h3 className="mt-2 text-xl font-black">{title}</h3>
      <p className="text-ink-soft">{locked ?? text}</p>
    </>
  );
  return (
    <Link
      to={to}
      className={cx(
        'block rounded-3xl bg-white p-5 shadow-sm ring-1 ring-brand-100 transition hover:-translate-y-1 hover:shadow-lg',
        locked && 'opacity-75',
      )}
    >
      {inner}
    </Link>
  );
}

export default function Home() {
  const p = useProfile();
  const next = nextLesson(p);
  const lv = levelFor(p.stars);
  const prog = overallProgress(p);
  const daily = p.daily[today()] ?? [];
  const isNew = Object.keys(p.lessons).length === 0;
  const m = next ? moduleById(next.moduleId) : null;

  return (
    <div className="space-y-8">
      <MascotSays character={p.avatar} mood={isNew ? 'wave' : 'happy'} size={100}>
        {isNew ? (
          <>Hi {p.nickname}! Ready for your first adventure? Let’s teach a robot! 🤖</>
        ) : (
          <>Welcome back, {p.nickname}! Your brain is getting stronger every day. What shall we do today?</>
        )}
      </MascotSays>

      {next ? (
        <Card className="flex flex-col gap-4 bg-gradient-to-br from-brand-500 to-brand-600 text-white ring-0 sm:flex-row sm:items-center">
          <div className="text-6xl" aria-hidden>{next.emoji}</div>
          <div className="flex-1">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-100">
              {p.lessons[next.id] ? 'Continue' : 'Next up'} · Module {m?.number}
            </p>
            <h2 className="text-2xl font-black sm:text-3xl">{next.title}</h2>
            <p className="text-brand-50">{next.summary}</p>
          </div>
          <LinkButton to={`/lesson/${next.id}`} size="lg" variant="secondary" className="text-brand-700">
            ▶ {p.lessons[next.id] ? 'Continue' : 'Start'}
          </LinkButton>
        </Card>
      ) : (
        <Card className="text-center">
          <p className="text-2xl font-black">🎓 You finished every lesson!</p>
          <p className="text-ink-soft">Try projects, the Thinking Lab hard puzzles, or invent your own program.</p>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Tile to="/daily" emoji="📅" title="Daily Challenge" text="Four fresh challenges, just for you." badge={daily.length ? `${daily.length}/4 done` : undefined} />
        <Tile to="/lab" emoji="🧪" title="Thinking Lab" text="Patterns, logic, sudoku, mazes, detective cases and more." />
        <Tile to="/practice" emoji="🎯" title="Practice" text="Mix it up: questions, puzzles and coding tasks." />
        <Tile to="/debug" emoji="🕵️" title="Debugging Detective" text="Find the bugs and fix the programs!" />
        <Tile to="/code" emoji="🐍" title="Code Lab" text="Write and run real Python code." locked={codeLabUnlocked(p) ? undefined : 'Opens after “Your First Python Code” in Module 3.'} />
        <Tile to="/projects" emoji="🚀" title="Projects" text="Build games and apps from start to finish." locked={projectsUnlocked(p) ? undefined : 'Opens after “Talking to Your Program” in Module 9.'} />
      </div>

      <Card className="grid gap-6 sm:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-ink-soft">My level</p>
          <p className="text-2xl font-black">
            Level {lv.level}: {lv.name}
          </p>
          <ProgressBar value={lv.progress} color="bg-amber-400" className="mt-2" label="Level progress" />
          <p className="mt-1 text-sm text-ink-soft">{lv.next ? `${lv.toNext} more ⭐ to reach “${lv.next.name}”` : 'Top level reached!'}</p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-ink-soft">My journey</p>
          <p className="text-2xl font-black">
            {prog.lessons} of {prog.totalLessons} lessons
          </p>
          <ProgressBar value={prog.pct} className="mt-2" label="Course progress" />
          <p className="mt-1 text-sm text-ink-soft">
            {prog.projects} of {prog.totalProjects} projects built · <Link to="/learn" className="font-bold text-brand-700 underline">see the map</Link>
          </p>
        </div>
      </Card>
    </div>
  );
}
