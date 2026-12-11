import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Card, EmptyState, LinkButton, Pill } from '../../components/ui';
import { CONCEPTS } from '../../content/concepts';
import { guideItem } from '../../content/guides';
import { useStore } from '../../store/StoreProvider';

const LEVEL_STYLE = {
  basic: 'bg-sky-50 text-sky-800',
  thinking: 'bg-violet-50 text-violet-800',
  application: 'bg-emerald-50 text-emerald-800',
  challenge: 'bg-amber-50 text-amber-800',
} as const;

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <Card as="section" className="break-inside-avoid">
      <h2 className="mb-3 text-xl font-black">
        <span className="mr-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-base text-brand-700">{n}</span>
        {title}
      </h2>
      {children}
    </Card>
  );
}

export default function LessonGuide() {
  const { lessonId = '' } = useParams();
  const item = guideItem(lessonId);
  const { state, setNote } = useStore();
  if (!item) return <EmptyState emoji="🤔" title="Guide not found"><LinkButton to="/parent/teach">Teaching Room</LinkButton></EmptyState>;
  const g = item.guide;
  return (
    <div className="space-y-5">
      <Link to="/parent/teach" className="no-print inline-block font-bold text-brand-700">← Teaching Room</Link>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-widest text-brand-600">Module {item.module.number}: {item.module.title}</p>
          <h1 className="text-3xl font-black sm:text-4xl">{item.emoji} {item.title}</h1>
          <div className="mt-2 flex flex-wrap gap-2">
            {item.concepts.map((c) => <Pill key={c}>{CONCEPTS[c].emoji} {CONCEPTS[c].name}</Pill>)}
          </div>
        </div>
        <div className="no-print flex flex-wrap gap-2">
          <LinkButton to={`/parent/teach/${item.id}/live`} size="lg">▶ START TEACHING THIS LESSON</LinkButton>
          <Button variant="secondary" onClick={() => window.print()}>🖨 Print summary</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Section n={1} title="Lesson">
          <p className="font-bold">{item.title}</p>
          <p className="text-ink-soft">{item.summary}</p>
          <p className="mt-2 text-sm">Children’s screen: <Link className="font-bold text-brand-700 underline" to={item.childLink}>open the activity</Link></p>
        </Section>
        <Section n={2} title="Learning objective">
          <p>{g.objective}</p>
        </Section>
        <Section n={3} title="Estimated duration">
          <p className="text-3xl font-black">⏱ {g.minutes} minutes</p>
          <p className="text-sm text-ink-soft">Stop early if attention drops – short and happy beats long and tired.</p>
        </Section>
      </div>

      <Section n={4} title="Materials required">
        <ul className="list-disc space-y-1 pl-5">{g.materials.map((m, i) => <li key={i}>{m}</li>)}</ul>
      </Section>

      <Card className="bg-amber-50/60 ring-amber-200">
        <h2 className="mb-3 text-xl font-black">📖 Words explained for you (the grown-up)</h2>
        <dl className="grid gap-3 sm:grid-cols-2">
          {g.parentNotes.map((n, i) => (
            <div key={i}>
              <dt className="font-black">{n.term}</dt>
              <dd className="text-ink-soft">{n.meaning}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Section n={5} title="Complete teaching script (read aloud)">
        <div className="space-y-3 text-lg leading-relaxed">
          {g.script.map((s, i) => <p key={i} className="border-l-4 border-brand-200 pl-4">{s}</p>)}
        </div>
      </Section>
      <Section n={6} title="Demonstration instructions">
        <ol className="list-decimal space-y-2 pl-5">{g.demonstrate.map((d, i) => <li key={i}>{d}</li>)}</ol>
      </Section>
      <Section n={7} title="Questions to ask – and 8. Expected answers">
        <ol className="space-y-3">
          {g.questions.map((q, i) => (
            <li key={i} className="rounded-2xl bg-slate-50 p-3">
              <p className="font-bold">
                <span className={`mr-2 rounded-full px-2 py-0.5 text-xs font-black uppercase ${LEVEL_STYLE[q.level]}`}>{q.level}</span>
                {q.q}
              </p>
              <p className="mt-1 text-ink-soft"><strong className="text-emerald-700">Answer:</strong> {q.answer}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section n={9} title="Common misconceptions">
        <div className="space-y-3">
          {g.mistakes.map((m, i) => (
            <div key={i} className="rounded-2xl bg-rose-50/60 p-3">
              <p className="font-black">❗ {m.mistake}</p>
              <p><strong>Why it happens:</strong> {m.why}</p>
              <p><strong>How to correct it:</strong> {m.fix}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section n={10} title="Alternative explanation (if they don’t understand)">
        <p className="text-lg leading-relaxed">{g.ifStuck}</p>
      </Section>
      <div className="grid gap-4 md:grid-cols-2">
        <Section n={11} title="Practical exercises">
          <ul className="list-disc space-y-1 pl-5">{g.exercises.map((x, i) => <li key={i}>{x}</li>)}</ul>
          <h3 className="mb-1 mt-4 font-black">Activities without a computer</h3>
          <ul className="list-disc space-y-1 pl-5">{g.offline.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </Section>
        <Section n={12} title="Homework">
          <ul className="list-disc space-y-1 pl-5">{g.homework.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </Section>
        <Section n={13} title="Assessment checklist">
          <ul className="space-y-1">{g.checklist.map((x, i) => <li key={i}>☐ {x}</li>)}</ul>
        </Section>
        <Section n={14} title="Extension for advanced learners">
          <p>{g.extension}</p>
        </Section>
      </div>
      {item.teachBack && (
        <Card>
          <h2 className="mb-2 text-xl font-black">🎓 “Now you are the teacher!” – what a good explanation includes</h2>
          <p className="mb-2 font-bold">{item.teachBack.prompt}</p>
          <ul className="list-disc pl-5">{item.teachBack.keyIdeas.map((k) => <li key={k.label}>{k.label}</li>)}</ul>
          <p className="mt-2 text-ink-soft"><strong>Model answer:</strong> {item.teachBack.example}</p>
        </Card>
      )}
      <Card className="no-print">
        <h2 className="mb-2 text-xl font-black">📝 My notes</h2>
        <textarea
          value={state.parent.notes[item.id] ?? ''}
          onChange={(e) => setNote(item.id, e.target.value)}
          rows={3}
          placeholder="Private notes, e.g. what worked, what to repeat next time…"
          aria-label="My notes"
          className="w-full rounded-2xl border-2 border-brand-200 p-3"
        />
      </Card>
    </div>
  );
}
