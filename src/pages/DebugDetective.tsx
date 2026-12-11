import { useState } from 'react';
import { SpotActivity } from '../components/activities/SpotActivity';
import { CodeRunner } from '../components/CodeRunner';
import { MascotSays } from '../components/Mascot';
import { Button, Card, Feedback, PageTitle, ProgressBar, cx } from '../components/ui';
import { debugCases } from '../content/debug/cases';
import type { DebugCase, DebugStage } from '../content/types';
import { isLessonDone } from '../store/progress';
import { useProfile, useStore } from '../store/StoreProvider';
import type { ProfileData } from '../store/state';

const STAGES: { id: DebugStage; title: string; emoji: string; text: string; unlock?: string; unlockText?: string }[] = [
  { id: 'real-life', title: 'Everyday Mix-ups', emoji: '🏠', text: 'Instructions for real life that went wrong.' },
  { id: 'sequence', title: 'Wrong Order', emoji: '🔢', text: 'Steps in the wrong order or missing.' },
  { id: 'conditions', title: 'Bad Decisions', emoji: '🔀', text: 'If/else rules that choose wrongly.', unlock: 'm4-l1', unlockText: 'Opens after “If It Rains…” (Module 4).' },
  { id: 'loops', title: 'Loopy Loops', emoji: '🔁', text: 'Loops that repeat too much or too little.', unlock: 'm5-l1', unlockText: 'Opens after “Again and Again” (Module 5).' },
  { id: 'functions', title: 'Broken Machines', emoji: '⚙️', text: 'Functions called wrongly.', unlock: 'm6-l1', unlockText: 'Opens after “Magic Machines” (Module 6).' },
  { id: 'python', title: 'Python Errors', emoji: '🐍', text: 'Real Python programs with real errors.', unlock: 'm9-l1', unlockText: 'Opens after “Hello, Python!” (Module 9).' },
];

const stageOpen = (p: ProfileData, s: (typeof STAGES)[number]) => p.unlockAll || !s.unlock || isLessonDone(p, s.unlock);

function CaseView({ c, onNext }: { c: DebugCase; onNext: () => void }) {
  const { recordDebug } = useStore();
  const [solved, setSolved] = useState(false);
  const [editing, setEditing] = useState(false);
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-black">🕵️ {c.title}</h2>
        <p className="mt-1 text-lg">{c.story}</p>
        <p className="mt-2 rounded-2xl bg-rose-50 px-4 py-2 font-bold text-rose-800">😱 What went wrong: {c.symptom}</p>
      </div>
      <SpotActivity
        key={c.id}
        task={{ id: c.id, lines: c.lines, isCode: c.isCode, mode: 'wrong-line', answer: c.bugLine, fixOptions: c.fixOptions, fixAnswer: c.fixAnswer, hint: c.hint, explanation: c.why }}
        onSolved={(first) => {
          setSolved(true);
          recordDebug(c.id, first);
        }}
      />
      {solved && (
        <Feedback kind="info">
          <p className="font-black">🔧 How to fix it</p>
          <p>{c.howToFix}</p>
        </Feedback>
      )}
      {c.stage === 'python' && c.buggyCode && (
        <div className="space-y-3 rounded-3xl bg-brand-50/50 p-4">
          <p className="font-black">Run it for real with Python:</p>
          {!editing ? (
            <Button variant="secondary" onClick={() => setEditing(true)}>🐍 Open the buggy program in the editor</Button>
          ) : (
            <>
              <p className="text-sm text-ink-soft">Press Run to see the bug happen. Then fix the code yourself and run it again!</p>
              <CodeRunner initial={c.buggyCode} resetTo={c.buggyCode} height="160px" />
              {solved && c.fixedCode && (
                <details className="rounded-2xl bg-white p-3 ring-1 ring-brand-100">
                  <summary className="cursor-pointer font-bold">Show the fixed program</summary>
                  <pre className="code-font mt-2 whitespace-pre-wrap text-sm">{c.fixedCode}</pre>
                </details>
              )}
            </>
          )}
        </div>
      )}
      {solved && (
        <div className="text-right">
          <Button size="lg" onClick={onNext}>Next case →</Button>
        </div>
      )}
    </div>
  );
}

export default function DebugDetective() {
  const p = useProfile();
  const [stage, setStage] = useState<DebugStage | null>(null);
  const [idx, setIdx] = useState(0);
  const solvedTotal = Object.keys(p.debugSolved).length;

  if (stage) {
    const cases = debugCases.filter((c) => c.stage === stage).sort((a, b) => a.difficulty - b.difficulty);
    const c = cases[idx];
    const info = STAGES.find((s) => s.id === stage)!;
    return (
      <div className="mx-auto max-w-4xl space-y-4">
        <button className="font-bold text-brand-700" onClick={() => setStage(null)}>← All cases</button>
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-black">{info.emoji} {info.title}</h1>
          <span className="text-sm font-bold text-ink-soft">Case {idx + 1} of {cases.length}</span>
        </div>
        {c ? (
          <Card className="p-5 sm:p-8">
            <CaseView key={c.id} c={c} onNext={() => setIdx(idx + 1)} />
          </Card>
        ) : (
          <Card className="space-y-3 text-center">
            <p className="text-5xl">🏅</p>
            <h2 className="text-2xl font-black">You cracked every case in this stage!</h2>
            <Button onClick={() => setStage(null)}>Choose another stage</Button>
          </Card>
        )}
      </div>
    );
  }

  return (
    <div>
      <PageTitle emoji="🕵️" title="Debugging Detective" subtitle="Every programmer makes mistakes. Great programmers are great detectives!">
        <span className="rounded-full bg-emerald-50 px-4 py-2 font-black text-emerald-700">🐞 {solvedTotal} bugs squashed</span>
      </PageTitle>
      <MascotSays character={p.avatar} mood="thinking" size={80} className="mb-6">
        A <strong>bug</strong> is a mistake in instructions. To catch it: read each step slowly, ask “what does this really do?”, and compare it with what <em>should</em> happen.
      </MascotSays>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STAGES.map((s) => {
          const cases = debugCases.filter((c) => c.stage === s.id);
          const done = cases.filter((c) => p.debugSolved[c.id]).length;
          const open = stageOpen(p, s);
          return (
            <button
              key={s.id}
              disabled={!open}
              onClick={() => {
                setStage(s.id);
                const firstUnsolved = cases.sort((a, b) => a.difficulty - b.difficulty).findIndex((c) => !p.debugSolved[c.id]);
                setIdx(firstUnsolved === -1 ? 0 : firstUnsolved);
              }}
              className={cx('rounded-3xl bg-white p-5 text-left shadow-sm ring-1 ring-brand-100 transition', open ? 'hover:-translate-y-1 hover:shadow-lg' : 'opacity-60')}
            >
              <div className="flex justify-between text-4xl">
                <span aria-hidden>{s.emoji}</span>
                {!open && <span className="text-xl" aria-label="locked">🔒</span>}
              </div>
              <h2 className="mt-2 text-xl font-black">{s.title}</h2>
              <p className="text-ink-soft">{open ? s.text : s.unlockText}</p>
              <ProgressBar value={cases.length ? done / cases.length : 0} className="mt-3" color="bg-emerald-400" label={`${s.title} progress`} />
              <p className="mt-1 text-sm font-bold text-ink-soft">{done}/{cases.length} solved</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
