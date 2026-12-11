import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Robot } from '../../components/Mascot';
import { Card, LinkButton, ProgressBar, cx } from '../../components/ui';
import { CONCEPTS } from '../../content/concepts';
import { MODULES, lessonById, projectById } from '../../content/curriculum';
import { DIFFICULTY_NAME } from '../../content/labMeta';
import { badgeById, levelFor } from '../../engine/rewards';
import {
  conceptGroups,
  formatMinutes,
  independence,
  moduleProgress,
  nextLesson,
  overallProgress,
  puzzleStats,
  recentAchievements,
  totalTime,
} from '../../store/progress';
import { useStore } from '../../store/StoreProvider';
import type { ProfileId } from '../../store/state';

function Stat({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <Card className="p-4">
      <p className="text-xs font-bold uppercase tracking-widest text-ink-soft">{label}</p>
      <p className="text-3xl font-black">{value}</p>
      {sub && <p className="text-sm text-ink-soft">{sub}</p>}
    </Card>
  );
}

export default function Dashboard() {
  const { state } = useStore();
  const [id, setId] = useState<ProfileId>(state.active ?? 'p1');
  const p = state.profiles[id];
  const lv = levelFor(p.stars);
  const prog = overallProgress(p);
  const groups = conceptGroups(p);
  const ind = independence(p);
  const next = nextLesson(p);
  const answers = p.events.filter((e) => e.k === 'answer');
  const right = answers.filter((e) => e.ok).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-black">📊 Progress dashboard</h1>
        <div className="flex gap-2 rounded-2xl bg-white p-1 ring-1 ring-brand-100" role="tablist" aria-label="Choose child">
          {(['p1', 'p2'] as ProfileId[]).map((pid) => (
            <button key={pid} role="tab" aria-selected={id === pid} onClick={() => setId(pid)} className={cx('flex items-center gap-2 rounded-xl px-3 py-1.5 font-bold', id === pid ? 'bg-brand-500 text-white' : 'text-ink-soft hover:bg-brand-50')}>
              <Robot character={state.profiles[pid].avatar} size={22} float={false} /> {state.profiles[pid].nickname} ({state.profiles[pid].age})
            </button>
          ))}
        </div>
      </div>
      <p className="text-sm text-ink-soft">Each child’s progress is shown on its own. Children learn at different speeds – this page never ranks them against each other.</p>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Lessons completed" value={`${prog.lessons}/${prog.totalLessons}`} sub={`${Math.round(prog.pct * 100)}% of the course`} />
        <Stat label="Current level" value={lv.level} sub={lv.name} />
        <Stat label="Learning time" value={formatMinutes(totalTime(p))} sub={`${formatMinutes(totalTime(p, 7))} this week`} />
        <Stat label="Projects built" value={`${prog.projects}/${prog.totalProjects}`} />
        <Stat label="Answers" value={answers.length} sub={answers.length ? `${right} correct, ${answers.length - right} learning moments` : 'none yet'} />
        <Stat label="Puzzles solved" value={ind.labSolved} sub={`${ind.labNoHint} without hints`} />
        <Stat label="Bugs fixed" value={ind.debugTotal} sub={`${ind.debugFirst} on first try`} />
        <Stat label="Explanations given" value={Object.keys(p.teachBacks).length} sub={`${p.reasoning.length} puzzle reasons`} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-xl font-black">🧭 What to teach next</h2>
          {next ? (
            <>
              <p className="text-lg font-bold">{next.emoji} {next.title}</p>
              <p className="mb-3 text-ink-soft">{next.guide.objective}</p>
              <div className="flex flex-wrap gap-2">
                <LinkButton to={`/parent/teach/${next.id}`}>Prepare this lesson</LinkButton>
                <LinkButton to={`/parent/report/${id}`} variant="secondary">📄 Weekly report</LinkButton>
              </div>
            </>
          ) : (
            <p>All lessons are finished. Encourage projects and hard Thinking Lab puzzles!</p>
          )}
        </Card>
        <Card>
          <h2 className="mb-3 text-xl font-black">💪 Strong concepts</h2>
          {groups.strong.length ? (
            <ul className="flex flex-wrap gap-2">{groups.strong.map((c) => <li key={c} className="rounded-full bg-emerald-50 px-3 py-1 font-bold text-emerald-800">{CONCEPTS[c].emoji} {CONCEPTS[c].name}</li>)}</ul>
          ) : (
            <p className="text-ink-soft">Not enough answers yet – concepts appear here after several correct answers.</p>
          )}
          <h2 className="mb-3 mt-5 text-xl font-black">🔁 Needs revision</h2>
          {groups.revise.length ? (
            <ul className="space-y-1">
              {groups.revise.map((c) => (
                <li key={c} className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-amber-50 px-3 py-1 font-bold text-amber-800">{CONCEPTS[c].emoji} {CONCEPTS[c].name}</span>
                  <Link className="text-sm font-bold text-brand-700 underline" to={`/parent/teach/${CONCEPTS[c].lesson}`}>re-teach with the alternative explanation</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-ink-soft">Nothing flagged. 🎉</p>
          )}
        </Card>
      </div>

      <Card>
        <h2 className="mb-3 text-xl font-black">🗺️ Modules</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m) => {
            const mp = moduleProgress(p, m);
            return (
              <div key={m.id}>
                <p className="text-sm font-bold">{m.emoji} {m.number}. {m.title} <span className="text-ink-soft">({mp.done}/{mp.total})</span></p>
                <ProgressBar value={mp.pct} label={`Module ${m.number}`} />
              </div>
            );
          })}
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="mb-1 text-xl font-black">🧪 Puzzle-solving ability</h2>
          <p className="mb-3 text-sm text-ink-soft">Independent problem solving: {Math.round(ind.labIndependence * 100)}% of solved puzzles needed no hints.</p>
          <ul className="space-y-2">
            {puzzleStats(p).map((s) => (
              <li key={s.cat.id} className="grid grid-cols-[1fr_auto] items-center gap-x-3 text-sm">
                <span className="font-bold">{s.cat.emoji} {s.cat.name} <span className="font-normal text-ink-soft">– {s.cat.skill}</span></span>
                <span className="text-ink-soft">{s.attempted ? `${s.solved}/${s.attempted} · ${DIFFICULTY_NAME[Math.round(s.rating) as 1 | 2 | 3]}` : 'not tried'}</span>
                <ProgressBar value={s.rate} className="col-span-2 h-2" color="bg-emerald-400" label={s.cat.name} />
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="mb-3 text-xl font-black">🏅 Recent achievements</h2>
          {recentAchievements(p, 8).length === 0 && <p className="text-ink-soft">Nothing yet – they’re just getting started.</p>}
          <ul className="space-y-2">
            {recentAchievements(p, 8).map((e, i) => {
              const label = e.k === 'badge' ? `${badgeById(e.ref)?.emoji} Badge: ${badgeById(e.ref)?.name}` : e.k === 'lesson' ? `✅ Finished lesson “${lessonById(e.ref)?.title}”` : `🚀 Built project “${projectById(e.ref)?.title}”`;
              return (
                <li key={i} className="flex justify-between gap-3">
                  <span className="font-bold">{label}</span>
                  <span className="shrink-0 text-sm text-ink-soft">{new Date(e.t).toLocaleDateString()}</span>
                </li>
              );
            })}
          </ul>
          {Object.keys(p.teachBacks).length > 0 && (
            <>
              <h3 className="mb-2 mt-5 font-black">🎤 Latest explanation in their own words</h3>
              {(() => {
                const [lid, tb] = Object.entries(p.teachBacks).sort((a, b) => b[1].at - a[1].at)[0];
                return (
                  <blockquote className="rounded-2xl bg-brand-50 p-3 italic">
                    “{tb.text}” <span className="not-italic text-sm text-ink-soft">– {lessonById(lid)?.title}</span>
                  </blockquote>
                );
              })()}
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
