import { Link, useParams } from 'react-router-dom';
import { COLORS, EmptyState, LinkButton, PageTitle, cx } from '../components/ui';
import { MODULES, moduleById } from '../content/curriculum';
import { isLessonDone, isLessonUnlocked, isModuleUnlocked, lockReason } from '../store/progress';
import { useProfile } from '../store/StoreProvider';

export default function ModulePage() {
  const { moduleId = '' } = useParams();
  const p = useProfile();
  const m = moduleById(moduleId);
  if (!m) return <EmptyState emoji="🤔" title="Module not found"><LinkButton to="/learn">Back to the map</LinkButton></EmptyState>;
  const c = COLORS[m.color];
  const unlocked = isModuleUnlocked(p, m);
  const prev = MODULES[MODULES.indexOf(m) - 1];
  return (
    <div>
      <Link to="/learn" className="mb-3 inline-block font-bold text-brand-700">← Journey map</Link>
      <PageTitle emoji={m.emoji} title={`Module ${m.number}: ${m.title}`} subtitle={m.description} />
      {!unlocked && (
        <div className="mb-6 rounded-3xl bg-amber-50 p-5 font-bold text-amber-900 ring-1 ring-amber-200">
          🔒 This module opens when you finish Module {prev?.number}: {prev?.title}. Every activity checks you really understand – no skipping ahead!
        </div>
      )}
      <ol className="grid gap-4 md:grid-cols-2">
        {m.lessons.map((l, i) => {
          const done = isLessonDone(p, l.id);
          const open = isLessonUnlocked(p, l);
          const started = !!p.lessons[l.id] && !done;
          const body = (
            <>
              <span className={cx('flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl', done ? 'bg-emerald-100' : c.soft)}>{done ? '✅' : open ? l.emoji : '🔒'}</span>
              <span className="min-w-0">
                <span className={cx('text-xs font-black uppercase tracking-widest', c.text)}>
                  Lesson {i + 1}
                  {started && ' · in progress'}
                  {done && ' · done'}
                </span>
                <span className="block text-lg font-black leading-tight">{l.title}</span>
                <span className="block text-sm text-ink-soft">{open ? l.summary : lockReason(p, l)}</span>
              </span>
            </>
          );
          return (
            <li key={l.id}>
              {open ? (
                <Link to={`/lesson/${l.id}`} className={cx('flex h-full items-center gap-4 rounded-3xl bg-white p-4 shadow-sm ring-1 transition hover:-translate-y-0.5 hover:shadow-md', c.ring)}>
                  {body}
                </Link>
              ) : (
                <div className="flex h-full items-center gap-4 rounded-3xl bg-white/60 p-4 ring-1 ring-brand-100" aria-disabled>
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
