import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Card, EmptyState, LinkButton, cx } from '../../components/ui';
import { guideItem } from '../../content/guides';
import { useStore } from '../../store/StoreProvider';

const STEPS = ['Read this explanation', 'Demonstrate this activity', 'Ask the children these questions', 'Let them complete this exercise', 'Check their understanding', 'Finish the lesson'];

export default function GuidedTeaching() {
  const { lessonId = '' } = useParams();
  const item = guideItem(lessonId);
  const { state, toggleTeachingStep, resetTeaching } = useStore();
  const [i, setI] = useState(0);
  const [showAnswers, setShowAnswers] = useState(false);
  if (!item) return <EmptyState emoji="🤔" title="Guide not found"><LinkButton to="/parent/teach">Teaching Room</LinkButton></EmptyState>;
  const g = item.guide;
  const done = state.parent.teaching[item.id] ?? [];

  const body = [
    <div key={0} className="space-y-4 text-xl leading-relaxed">{g.script.map((s, k) => <p key={k}>{s}</p>)}</div>,
    <div key={1} className="space-y-4">
      <p className="font-bold">You will need: {g.materials.join(' · ')}</p>
      <ol className="list-decimal space-y-3 pl-6 text-lg">{g.demonstrate.map((d, k) => <li key={k}>{d}</li>)}</ol>
      <p>Children’s activity on screen: <Link to={item.childLink} target="_blank" className="font-bold text-brand-700 underline">open it in a new tab</Link></p>
    </div>,
    <div key={2} className="space-y-3">
      <Button size="sm" variant="soft" onClick={() => setShowAnswers((s) => !s)}>{showAnswers ? 'Hide answers' : 'Show expected answers'}</Button>
      <ol className="space-y-3">
        {g.questions.map((q, k) => (
          <li key={k} className="rounded-2xl bg-slate-50 p-3 text-lg">
            <p className="font-bold">{k + 1}. {q.q} <span className="text-xs font-black uppercase text-ink-soft">({q.level})</span></p>
            {showAnswers && <p className="mt-1 text-ink-soft">✔ {q.answer}</p>}
          </li>
        ))}
      </ol>
      <details className="rounded-2xl bg-rose-50/60 p-3">
        <summary className="cursor-pointer font-bold">If an answer is wrong: common mistakes and how to correct them</summary>
        {g.mistakes.map((m, k) => <p key={k} className="mt-2"><strong>{m.mistake}</strong> – {m.fix}</p>)}
      </details>
    </div>,
    <div key={3} className="space-y-3 text-lg">
      <ul className="list-disc space-y-2 pl-6">{g.exercises.map((x, k) => <li key={k}>{x}</li>)}</ul>
      <p className="font-bold">Off-screen option:</p>
      <ul className="list-disc space-y-2 pl-6">{g.offline.map((x, k) => <li key={k}>{x}</li>)}</ul>
    </div>,
    <div key={4} className="space-y-3 text-lg">
      <p>Tick what you observed:</p>
      <ul className="space-y-2">{g.checklist.map((x, k) => <li key={k}><label className="flex gap-2"><input type="checkbox" className="mt-1.5 h-5 w-5" /> {x}</label></li>)}</ul>
      <div className="rounded-2xl bg-amber-50 p-4">
        <p className="font-black">Not quite there? Try this different explanation:</p>
        <p>{g.ifStuck}</p>
      </div>
    </div>,
    <div key={5} className="space-y-3 text-lg">
      <p className="font-bold">Praise the effort and the thinking, not only right answers.</p>
      <p><strong>Homework:</strong></p>
      <ul className="list-disc space-y-1 pl-6">{g.homework.map((x, k) => <li key={k}>{x}</li>)}</ul>
      <p><strong>For a fast learner:</strong> {g.extension}</p>
    </div>,
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link to={`/parent/teach/${item.id}`} className="font-bold text-brand-700">← Back to the full guide</Link>
      <h1 className="text-3xl font-black">{item.emoji} Teaching: {item.title}</h1>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {STEPS.map((s, k) => (
          <button key={k} onClick={() => setI(k)} className={cx('rounded-2xl p-2 text-left text-xs font-bold ring-2', k === i ? 'bg-brand-500 text-white ring-brand-500' : done.includes(k) ? 'bg-emerald-50 text-emerald-800 ring-emerald-200' : 'bg-white ring-brand-100')}>
            <span className="block text-lg">{done.includes(k) ? '✅' : k + 1}</span>
            {s}
          </button>
        ))}
      </div>
      <Card className="p-6 sm:p-8">
        <p className="text-sm font-black uppercase tracking-widest text-brand-600">Step {i + 1} of 6</p>
        <h2 className="mb-5 text-2xl font-black">{STEPS[i]}</h2>
        {body[i]}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-brand-100 pt-4">
          <label className="flex items-center gap-2 font-bold">
            <input type="checkbox" className="h-5 w-5" checked={done.includes(i)} onChange={() => toggleTeachingStep(item.id, i)} /> Mark this step complete
          </label>
          <div className="flex gap-2">
            <Button variant="secondary" disabled={i === 0} onClick={() => setI(i - 1)}>← Back</Button>
            {i < 5 ? (
              <Button onClick={() => { if (!done.includes(i)) toggleTeachingStep(item.id, i); setI(i + 1); }}>Done, next step →</Button>
            ) : (
              <LinkButton to="/parent/teach">{done.length >= 5 ? '🎉 Lesson taught!' : 'Back to Teaching Room'}</LinkButton>
            )}
          </div>
        </div>
      </Card>
      {done.length > 0 && <Button variant="ghost" size="sm" onClick={() => resetTeaching(item.id)}>Reset these checkmarks</Button>}
    </div>
  );
}
