import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Card, EmptyState, LinkButton } from '../../components/ui';
import { CONCEPTS } from '../../content/concepts';
import { badgeById } from '../../engine/rewards';
import { weeklyReport } from '../../store/progress';
import { useStore } from '../../store/StoreProvider';
import type { ProfileId } from '../../store/state';

function Q({ n, q, children }: { n: number; q: string; children: ReactNode }) {
  return (
    <Card as="section">
      <h2 className="mb-2 text-lg font-black">{n}. {q}</h2>
      <div className="leading-relaxed">{children}</div>
    </Card>
  );
}

export default function Report() {
  const { profileId } = useParams();
  const { state } = useStore();
  if (profileId !== 'p1' && profileId !== 'p2') return <EmptyState emoji="🤔" title="Unknown learner"><LinkButton to="/parent">Dashboard</LinkButton></EmptyState>;
  const p = state.profiles[profileId as ProfileId];
  const r = weeklyReport(p);
  const fmt = (d: Date) => d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
  const nothing = r.lessonsDone.length === 0 && r.conceptsPractised.length === 0 && r.puzzlesSolved === 0;

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="no-print flex justify-between">
        <Link to="/parent" className="font-bold text-brand-700">← Dashboard</Link>
        <Button variant="secondary" onClick={() => window.print()}>🖨 Print / save as PDF</Button>
      </div>
      <div>
        <p className="text-sm font-black uppercase tracking-widest text-brand-600">Little Thinkers · Weekly learning report</p>
        <h1 className="text-3xl font-black">{p.nickname} (age {p.age})</h1>
        <p className="text-ink-soft">{fmt(r.from)} – {fmt(r.to)} · {r.minutes} minutes of active learning</p>
      </div>
      <Card className="grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
        <div><p className="text-2xl font-black">{r.lessonsDone.length}</p><p className="text-xs text-ink-soft">lessons</p></div>
        <div><p className="text-2xl font-black">{r.puzzlesSolved}</p><p className="text-xs text-ink-soft">puzzles solved</p></div>
        <div><p className="text-2xl font-black">{r.debugSolved}</p><p className="text-xs text-ink-soft">bugs fixed</p></div>
        <div><p className="text-2xl font-black">{r.codePassed}</p><p className="text-xs text-ink-soft">programs working</p></div>
      </Card>
      {nothing && <Card><p>No activity recorded in the last 7 days. A short 15-minute session with the next lesson is a great way to restart!</p></Card>}
      <Q n={1} q="What did they learn this week?">
        {r.lessonsDone.length ? (
          <ul className="list-disc pl-5">{r.lessonsDone.map((l) => <li key={l.id}><strong>{l.title}</strong> – {l.guide.objective}</li>)}</ul>
        ) : <p>No new lessons finished this week.</p>}
        {r.conceptsPractised.length > 0 && <p className="mt-2">Ideas practised: {r.conceptsPractised.map((c) => CONCEPTS[c].name).join(', ')}.</p>}
        {r.teachBacks > 0 && <p className="mt-1">They explained ideas in their own words {r.teachBacks} time(s). 🎤</p>}
      </Q>
      <Q n={2} q="What concepts do they understand?">
        {r.understood.length ? <p>{r.understood.map((c) => `${CONCEPTS[c].emoji} ${CONCEPTS[c].name}`).join(' · ')}</p> : <p>Too early to say confidently – concepts are marked “understood” after several correct answers over time.</p>}
        <p className="mt-1 text-sm text-ink-soft">This week: {r.answers.right} correct answers and {r.answers.wrong} learning moments (mistakes they could learn from).</p>
      </Q>
      <Q n={3} q="Where are they struggling?">
        {r.struggling.length || r.weakPuzzles.length ? (
          <>
            {r.struggling.length > 0 && <ul className="list-disc pl-5">{r.struggling.map((s) => <li key={s.concept}><strong>{CONCEPTS[s.concept].name}</strong>{s.wrong ? ` – ${s.wrong} mistakes, ${s.right} correct this week` : ' – flagged for revision'}. {CONCEPTS[s.concept].parent}</li>)}</ul>}
            {r.weakPuzzles.length > 0 && <p className="mt-1">Puzzle types that were hard: {r.weakPuzzles.join(', ')}.</p>}
          </>
        ) : <p>Nothing stands out. 🎉</p>}
      </Q>
      <Q n={4} q="What should be revised?">
        {r.revise.length ? (
          <ul className="list-disc pl-5">{r.revise.map((l) => <li key={l.id}><Link className="font-bold text-brand-700 underline" to={`/parent/teach/${l.id}`}>{l.title}</Link> – use the “alternative explanation” in its guide.</li>)}</ul>
        ) : <p>No revision needed right now.</p>}
      </Q>
      <Q n={5} q="What should you teach next?">
        {r.teachNext ? <p><Link className="font-bold text-brand-700 underline" to={`/parent/teach/${r.teachNext.id}`}>{r.teachNext.emoji} {r.teachNext.title}</Link> – {r.teachNext.guide.objective} (about {r.teachNext.guide.minutes} minutes)</p> : <p>All lessons are finished – move on to projects and independent challenges.</p>}
      </Q>
      <Q n={6} q="Which activity would help most?">
        <p className="font-bold">{r.bestActivity.title}</p>
        <p>{r.bestActivity.detail}</p>
      </Q>
      {r.badges.length > 0 && (
        <Card><p className="font-black">Badges earned this week: {r.badges.map((b) => `${badgeById(b)?.emoji} ${badgeById(b)?.name}`).join(', ')}</p></Card>
      )}
    </div>
  );
}
