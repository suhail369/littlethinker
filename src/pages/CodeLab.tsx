import { useMemo, useState } from 'react';
import { CodeExerciseView, CodeRunner } from '../components/CodeRunner';
import { MascotSays } from '../components/Mascot';
import { Button, Card, LinkButton, PageTitle, cx } from '../components/ui';
import { CONCEPTS } from '../content/concepts';
import { pythonExercises } from '../content/practice/exercises';
import type { ConceptId, Difficulty } from '../content/types';
import { DIFFICULTY_NAME } from '../content/labMeta';
import { codeLabUnlocked } from '../store/progress';
import { useProfile } from '../store/StoreProvider';

const EXAMPLES: { title: string; code: string }[] = [
  { title: '👋 Hello', code: 'name = "Beep"\nprint("Hello! My name is", name)\nprint("I love thinking like a programmer!")' },
  { title: '🚀 Countdown', code: 'for number in range(10, 0, -1):\n    print(number)\nprint("Blast off! 🚀")' },
  { title: '✖️ Times table', code: 'table = 7\nfor i in range(1, 11):\n    print(table, "x", i, "=", table * i)' },
  { title: '🎂 Ask a question', code: 'name = input("What is your name? ")\nage = int(input("How old are you? "))\nprint("Hi", name + "!")\nprint("Next year you will be", age + 1)' },
  { title: '⭐ Star pyramid', code: 'for row in range(1, 6):\n    print(" " * (5 - row) + "⭐" * row)' },
  { title: '📋 Pet list', code: 'pets = ["cat", "dog", "hamster"]\npets.append("parrot")\nfor pet in pets:\n    print("I like the", pet)\nprint("I have", len(pets), "favourite pets")' },
  { title: '🔀 Weather helper', code: 'temperature = 18\nif temperature > 25:\n    print("Wear a sun hat 🧢")\nelif temperature > 12:\n    print("A jumper is perfect 🧶")\nelse:\n    print("Big coat time 🧥")' },
  { title: '⚙️ My first function', code: 'def double(n):\n    return n * 2\n\nprint(double(4))\nprint(double(21))' },
];

export default function CodeLab() {
  const p = useProfile();
  const [tab, setTab] = useState<'free' | 'tasks'>('free');
  const [example, setExample] = useState(0);
  const [concept, setConcept] = useState<ConceptId | 'all'>('all');
  const [difficulty, setDifficulty] = useState<Difficulty | 0>(0);
  const [openEx, setOpenEx] = useState<string | null>(null);
  const concepts = useMemo(() => [...new Set(pythonExercises.map((e) => e.concept).filter(Boolean))] as ConceptId[], []);
  const list = pythonExercises.filter((e) => (concept === 'all' || e.concept === concept) && (!difficulty || e.difficulty === difficulty));

  if (!codeLabUnlocked(p))
    return (
      <div className="mx-auto max-w-xl space-y-5 py-8">
        <MascotSays mood="thinking" character={p.avatar}>
          The Code Lab opens after the lesson “Your First Python Code” in Module 3. First we learn to THINK like programmers – then we write code! 🧠➡️🐍
        </MascotSays>
        <LinkButton to="/learn">Go to my journey</LinkButton>
      </div>
    );

  const ex = pythonExercises.find((e) => e.id === openEx);

  return (
    <div>
      <PageTitle emoji="🐍" title="Code Lab" subtitle="Real Python, running right here in your browser." />
      <div className="mb-5 flex gap-2" role="tablist">
        <Button role="tab" aria-selected={tab === 'free'} variant={tab === 'free' ? 'primary' : 'secondary'} onClick={() => setTab('free')}>✏️ Free coding</Button>
        <Button role="tab" aria-selected={tab === 'tasks'} variant={tab === 'tasks' ? 'primary' : 'secondary'} onClick={() => setTab('tasks')}>🎯 Coding challenges ({Object.keys(p.codePassed).filter((k) => k.startsWith('px-')).length}/{pythonExercises.length})</Button>
      </div>
      {tab === 'free' ? (
        <div className="grid gap-5 lg:grid-cols-[220px_1fr]">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-wide text-ink-soft">Example programs</p>
            <div className="flex flex-wrap gap-2 lg:flex-col">
              {EXAMPLES.map((e, i) => (
                <button key={e.title} onClick={() => setExample(i)} className={cx('rounded-xl px-3 py-2 text-left font-bold', example === i ? 'bg-brand-500 text-white' : 'bg-white ring-1 ring-brand-100 hover:bg-brand-50')}>
                  {e.title}
                </button>
              ))}
            </div>
          </div>
          <Card>
            <CodeRunner key={example} initial={EXAMPLES[example].code} resetTo={EXAMPLES[example].code} height="260px" />
            <p className="mt-3 text-sm text-ink-soft">Change anything you like and press Run. You can’t break anything – experiments are how programmers learn!</p>
          </Card>
        </div>
      ) : ex ? (
        <Card className="p-5 sm:p-8">
          <button className="mb-3 font-bold text-brand-700" onClick={() => setOpenEx(null)}>← All challenges</button>
          <CodeExerciseView key={ex.id} ex={ex} onSolved={() => {}} />
        </Card>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <select value={concept} onChange={(e) => setConcept(e.target.value as ConceptId | 'all')} className="rounded-xl border-2 border-brand-200 bg-white px-3 py-2 font-bold" aria-label="Filter by idea">
              <option value="all">All ideas</option>
              {concepts.map((c) => (
                <option key={c} value={c}>{CONCEPTS[c].name}</option>
              ))}
            </select>
            <select value={difficulty} onChange={(e) => setDifficulty(Number(e.target.value) as Difficulty | 0)} className="rounded-xl border-2 border-brand-200 bg-white px-3 py-2 font-bold" aria-label="Filter by difficulty">
              <option value={0}>All levels</option>
              <option value={1}>Easy</option>
              <option value={2}>Medium</option>
              <option value={3}>Hard</option>
            </select>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((e) => (
              <button key={e.id} onClick={() => setOpenEx(e.id)} className="rounded-2xl bg-white p-4 text-left ring-1 ring-brand-100 transition hover:-translate-y-0.5 hover:shadow">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-black">{e.title}</span>
                  {p.codePassed[e.id] && <span aria-label="done">✅</span>}
                </div>
                <span className="text-sm text-ink-soft">
                  {e.concept ? CONCEPTS[e.concept].name : 'Python'} · {DIFFICULTY_NAME[e.difficulty ?? 1]}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
