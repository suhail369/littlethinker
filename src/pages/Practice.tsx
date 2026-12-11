import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PuzzlePlayer } from '../components/lab/PuzzlePlayer';
import { QuestionCard } from '../components/QuestionCard';
import { Button, Card, Feedback, PageTitle, shuffle } from '../components/ui';
import { CONCEPTS } from '../content/concepts';
import { ALL_LESSONS, lessonQuestions } from '../content/curriculum';
import { LAB_CATEGORIES } from '../content/labMeta';
import type { LabCategory, Question } from '../content/types';
import { newPuzzle, suggestedDifficulty } from '../engine/puzzles';
import { codeLabUnlocked, conceptMastery, isLessonDone, isLessonUnlocked } from '../store/progress';
import { useProfile, useStore } from '../store/StoreProvider';
import type { ProfileData } from '../store/state';

type Mode = 'hub' | 'mixed' | 'puzzles' | 'sprint';

/** Adaptive mix: questions from lessons the child has reached, weighted towards concepts needing revision. */
function buildMixed(p: ProfileData): Question[] {
  const lessons = ALL_LESSONS.filter((l) => isLessonDone(p, l.id) || (isLessonUnlocked(p, l) && p.lessons[l.id]));
  const pool = lessons.flatMap((l) => lessonQuestions(l).map((q) => ({ ...q, concept: q.concept ?? l.concepts[0] })));
  const weight = (q: Question) => {
    const m = q.concept ? conceptMastery(p, q.concept) : 'learning';
    return m === 'revise' ? 4 : m === 'learning' ? 2 : 1;
  };
  const weighted = pool.flatMap((q) => Array.from({ length: weight(q) }, () => q));
  const seen = new Set<string>();
  const out: Question[] = [];
  for (const q of shuffle(weighted)) {
    if (seen.has(q.id)) continue;
    seen.add(q.id);
    out.push(q);
    if (out.length >= 8) break;
  }
  return out;
}

const SPRINT_CATS: LabCategory[] = ['number-patterns', 'math-reasoning', 'logic', 'pattern-recognition'];
const SPRINT_SECONDS = 180;

function Sprint({ onExit }: { onExit: () => void }) {
  const p = useProfile();
  const { recordSprint } = useStore();
  const [left, setLeft] = useState(SPRINT_SECONDS);
  const [solved, setSolved] = useState(0);
  const [n, setN] = useState(0);
  const [over, setOver] = useState(false);
  const best = useRef(p.sprintBest);
  const puzzle = useMemo(() => {
    const cat = SPRINT_CATS[n % SPRINT_CATS.length];
    return newPuzzle(cat, suggestedDifficulty(p.lab[cat]?.rating, p.age));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);
  useEffect(() => {
    if (over) return;
    const t = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(t);
  }, [over]);
  useEffect(() => {
    if (left <= 0 && !over) {
      setOver(true);
      recordSprint(solved);
    }
  }, [left, over, solved, recordSprint]);

  if (over)
    return (
      <Card className="space-y-4 text-center">
        <p className="text-5xl">⏱️</p>
        <h2 className="text-3xl font-black">Time’s up! You solved {solved}.</h2>
        <p className="text-lg text-ink-soft">
          {solved > best.current ? '🎉 That’s a new personal best!' : best.current ? `Your best so far is ${best.current}.` : 'Great first sprint!'} Remember: careful thinking matters more than speed.
        </p>
        <div className="flex justify-center gap-3">
          <Button onClick={onExit}>Back to practice</Button>
        </div>
      </Card>
    );
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-2xl bg-white p-3 ring-1 ring-brand-100">
        <span className="text-xl font-black">⏱️ {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span>
        <span className="text-xl font-black text-emerald-700">✅ {solved}</span>
        <Button size="sm" variant="ghost" onClick={() => { setOver(true); recordSprint(solved); }}>Stop</Button>
      </div>
      <Card className="p-5 sm:p-8">
        <PuzzlePlayer key={puzzle.id + n} puzzle={puzzle} onResult={(r) => r.solved && setSolved((s) => s + 1)} onNext={() => setN((x) => x + 1)} />
        <div className="mt-4 text-right">
          <Button variant="ghost" size="sm" onClick={() => setN((x) => x + 1)}>Skip this one ⏭</Button>
        </div>
      </Card>
    </div>
  );
}

export default function Practice() {
  const p = useProfile();
  const [mode, setMode] = useState<Mode>('hub');
  const [mixed, setMixed] = useState<Question[]>([]);
  const [qi, setQi] = useState(0);
  const [right, setRight] = useState(0);
  const [pn, setPn] = useState(0);
  const puzzle = useMemo(() => {
    if (mode !== 'puzzles') return null;
    const cat = LAB_CATEGORIES[Math.floor(Math.random() * LAB_CATEGORIES.length)].id;
    return newPuzzle(cat, suggestedDifficulty(p.lab[cat]?.rating, p.age));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, pn]);
  const revise = Object.keys(CONCEPTS).filter((c) => conceptMastery(p, c as keyof typeof CONCEPTS) === 'revise');

  if (mode === 'sprint') return <div className="mx-auto max-w-4xl"><Sprint onExit={() => setMode('hub')} /></div>;
  if (mode === 'mixed') {
    const q = mixed[qi];
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <button className="font-bold text-brand-700" onClick={() => setMode('hub')}>← Practice</button>
        {q ? (
          <Card className="p-5 sm:p-8">
            <p className="mb-3 text-sm font-bold text-ink-soft">Question {qi + 1} of {mixed.length} · {q.concept ? CONCEPTS[q.concept].name : ''}</p>
            <QuestionCard key={q.id} question={q} practice onDone={(r) => { if (r.correct) setRight((x) => x + 1); setQi(qi + 1); }} />
          </Card>
        ) : (
          <Card className="space-y-3 text-center">
            <p className="text-5xl">🎯</p>
            <h2 className="text-3xl font-black">Round finished! {right} of {mixed.length} correct.</h2>
            <p className="text-ink-soft">The questions you found tricky will come back more often until they feel easy.</p>
            <div className="flex justify-center gap-3">
              <Button onClick={() => { setMixed(buildMixed(p)); setQi(0); setRight(0); }}>Another round</Button>
              <Button variant="secondary" onClick={() => setMode('hub')}>Back</Button>
            </div>
          </Card>
        )}
      </div>
    );
  }
  if (mode === 'puzzles' && puzzle)
    return (
      <div className="mx-auto max-w-4xl space-y-4">
        <button className="font-bold text-brand-700" onClick={() => setMode('hub')}>← Practice</button>
        <Card className="p-5 sm:p-8">
          <PuzzlePlayer key={puzzle.id + pn} puzzle={puzzle} onNext={() => setPn((x) => x + 1)} />
        </Card>
      </div>
    );

  const hasQuestions = buildMixed(p).length > 0;
  const tiles = [
    { emoji: '🎯', title: 'Mixed questions', text: hasQuestions ? 'Questions from lessons you’ve done – more of the tricky ones.' : 'Start a lesson first, then your questions appear here.', action: () => { setMixed(buildMixed(p)); setQi(0); setRight(0); setMode('mixed'); }, disabled: !hasQuestions },
    { emoji: '🧩', title: 'Puzzle mix', text: 'A surprise puzzle from every corner of the Thinking Lab.', action: () => setMode('puzzles') },
    { emoji: '⏱️', title: 'Brain Sprint (optional)', text: `How many quick puzzles in 3 minutes? Best: ${p.sprintBest}. Just for fun!`, action: () => setMode('sprint') },
  ];

  return (
    <div>
      <PageTitle emoji="🎯" title="Practice" subtitle="Practise what you’ve learned, your way." />
      {revise.length > 0 && (
        <Feedback kind="info">
          Some ideas could use a little more practice: <strong>{revise.map((c) => CONCEPTS[c as keyof typeof CONCEPTS].name).join(', ')}</strong>. Mixed questions will include more of these.
        </Feedback>
      )}
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((t) => (
          <button key={t.title} onClick={t.action} disabled={t.disabled} className="rounded-3xl bg-white p-5 text-left shadow-sm ring-1 ring-brand-100 transition enabled:hover:-translate-y-1 enabled:hover:shadow-lg disabled:opacity-60">
            <span className="text-4xl" aria-hidden>{t.emoji}</span>
            <h2 className="mt-2 text-xl font-black">{t.title}</h2>
            <p className="text-ink-soft">{t.text}</p>
          </button>
        ))}
        <Link to="/daily" className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-brand-100 transition hover:-translate-y-1 hover:shadow-lg">
          <span className="text-4xl" aria-hidden>📅</span>
          <h2 className="mt-2 text-xl font-black">Daily challenge</h2>
          <p className="text-ink-soft">Today’s logic, pattern, problem and coding challenges.</p>
        </Link>
        <Link to="/debug" className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-brand-100 transition hover:-translate-y-1 hover:shadow-lg">
          <span className="text-4xl" aria-hidden>🕵️</span>
          <h2 className="mt-2 text-xl font-black">Debugging Detective</h2>
          <p className="text-ink-soft">Find the bug, explain why it happens, fix it.</p>
        </Link>
        <Link to="/code" className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-brand-100 transition hover:-translate-y-1 hover:shadow-lg">
          <span className="text-4xl" aria-hidden>🐍</span>
          <h2 className="mt-2 text-xl font-black">Coding tasks</h2>
          <p className="text-ink-soft">{codeLabUnlocked(p) ? 'Dozens of Python challenges in the Code Lab.' : 'Opens after your first Python lesson in Module 3.'}</p>
        </Link>
      </div>
    </div>
  );
}
