import { Link } from 'react-router-dom';
import { COLORS, PageTitle, ProgressBar, cx } from '../components/ui';
import { MODULES, PROJECT_MODULE, PROJECTS } from '../content/curriculum';
import { isModuleUnlocked, moduleProgress, projectsUnlocked } from '../store/progress';
import { useProfile } from '../store/StoreProvider';

const PHASES = ['Logical thinking', 'Algorithms', 'Variables', 'Conditions', 'Loops', 'Functions', 'Lists', 'Combining ideas', 'Python', 'Projects'];

export default function Learn() {
  const p = useProfile();
  const projDone = PROJECTS.filter((x) => p.projects[x.id]?.status === 'done').length;
  const items = [
    ...MODULES.map((m) => ({ id: m.id, to: `/learn/${m.id}`, number: m.number, title: m.title, emoji: m.emoji, color: m.color, description: m.description, unlocked: isModuleUnlocked(p, m), ...moduleProgress(p, m) })),
    {
      id: 'm10', to: '/projects', number: 10, title: PROJECT_MODULE.title, emoji: PROJECT_MODULE.emoji, color: PROJECT_MODULE.color, description: PROJECT_MODULE.description,
      unlocked: projectsUnlocked(p), done: projDone, total: PROJECTS.length, pct: PROJECTS.length ? projDone / PROJECTS.length : 0,
    },
  ];
  return (
    <div>
      <PageTitle emoji="🗺️" title="My Learning Journey" subtitle="One step at a time. Finish a module to open the next one!" />
      <ol className="relative space-y-5 before:absolute before:bottom-6 before:left-8 before:top-6 before:w-1 before:rounded-full before:bg-brand-100 sm:before:left-10">
        {items.map((m, i) => {
          const c = COLORS[m.color];
          const complete = m.done === m.total && m.total > 0;
          return (
            <li key={m.id} className="relative">
              <Link
                to={m.to}
                className={cx(
                  'relative flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm ring-1 transition hover:-translate-y-0.5 hover:shadow-md sm:p-5',
                  c.ring,
                  !m.unlocked && 'opacity-70',
                )}
                aria-label={`Module ${m.number}: ${m.title}${m.unlocked ? '' : ' (locked)'}`}
              >
                <span className={cx('flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl shadow-inner sm:h-20 sm:w-20 sm:text-4xl', complete ? 'bg-emerald-100' : c.soft)}>
                  {m.unlocked ? (complete ? '✅' : m.emoji) : '🔒'}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cx('text-xs font-black uppercase tracking-widest', c.text)}>
                    Module {m.number} · {PHASES[i]}
                  </span>
                  <span className="block text-xl font-black leading-tight">{m.title}</span>
                  <span className="hidden text-ink-soft sm:block">{m.description}</span>
                  <span className="mt-2 flex items-center gap-3">
                    <ProgressBar value={m.pct} color={c.bar} className="max-w-xs" label={`Module ${m.number} progress`} />
                    <span className="shrink-0 text-sm font-bold text-ink-soft">
                      {m.done}/{m.total}
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
