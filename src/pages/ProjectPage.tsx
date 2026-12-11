import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CodeRunner } from '../components/CodeRunner';
import { Confetti } from '../components/Celebration';
import { Button, Card, CodeBlock, EmptyState, Feedback, LinkButton, cx } from '../components/ui';
import { projectById } from '../content/curriculum';
import { projectsUnlocked } from '../store/progress';
import { useProfile, useStore } from '../store/StoreProvider';

export default function ProjectPage() {
  const { projectId = '' } = useParams();
  const pr = projectById(projectId);
  const p = useProfile();
  const { setProjectStep, completeProject } = useStore();
  const [step, setStep] = useState(p.projects[projectId]?.step ?? 0);
  const [hint, setHint] = useState(false);
  const [failedChecks, setFailedChecks] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [runnerKey, setRunnerKey] = useState(0);
  const { saveDraft } = useStore();

  if (!pr) return <EmptyState emoji="🤔" title="Project not found"><LinkButton to="/projects">All projects</LinkButton></EmptyState>;
  if (!projectsUnlocked(p)) return <EmptyState emoji="🔒" title="Projects are still locked"><LinkButton to="/projects">Back</LinkButton></EmptyState>;
  const done = p.projects[pr.id]?.status === 'done';
  const s = pr.steps[step];
  const draftKey = `project:${pr.id}`;

  const goStep = (i: number) => {
    setStep(i);
    setHint(false);
    setProjectStep(pr.id, i);
  };

  return (
    <div className="space-y-6">
      {celebrate && <Confetti />}
      <Link to="/projects" className="inline-block font-bold text-brand-700">← All projects</Link>
      <div className="flex flex-wrap items-center gap-4">
        <span className="text-6xl" aria-hidden>{pr.emoji}</span>
        <div>
          <p className="text-sm font-black uppercase tracking-widest text-amber-700">Project {pr.number}</p>
          <h1 className="text-3xl font-black sm:text-4xl">{pr.title}</h1>
          {done && <p className="font-bold text-emerald-700">✅ You built this! Try the challenges below to make it even better.</p>}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <h2 className="mb-2 font-black">🏗️ What we are building</h2>
          <p>{pr.whatWeBuild}</p>
          <h3 className="mb-1 mt-3 font-black">What it does</h3>
          <ul className="list-disc space-y-1 pl-5">{pr.whatItDoes.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </Card>
        <Card>
          <h2 className="mb-2 font-black">🧰 Ideas we need</h2>
          <ul className="list-disc space-y-1 pl-5">{pr.conceptsNeeded.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </Card>
        <Card>
          <h2 className="mb-2 font-black">🗺️ Our plan (small pieces!)</h2>
          <ol className="list-decimal space-y-1 pl-5">{pr.plan.map((x, i) => <li key={i}>{x}</li>)}</ol>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Card className="space-y-4 self-start">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Project steps">
            {pr.steps.map((_, i) => (
              <button key={i} role="tab" aria-selected={i === step} onClick={() => goStep(i)} className={cx('h-9 min-w-9 rounded-xl text-sm font-black', i === step ? 'bg-brand-500 text-white' : i < step ? 'bg-emerald-100 text-emerald-800' : 'bg-brand-50 text-brand-700')}>
                {i + 1}
              </button>
            ))}
          </div>
          <h2 className="text-xl font-black">Step {step + 1}: {s.title}</h2>
          <p className="whitespace-pre-line leading-relaxed">{s.explain}</p>
          {s.code && (
            <div className="space-y-2">
              <CodeBlock code={s.code} />
              <Button
                size="sm"
                variant="soft"
                onClick={() => {
                  const cur = p.drafts[draftKey] ?? pr.starter;
                  saveDraft(draftKey, `${cur.replace(/\s+$/, '')}\n\n${s.code}\n`);
                  setRunnerKey((k) => k + 1);
                }}
              >
                ⬇ Add this code to the bottom of my program
              </Button>
              <p className="text-xs text-ink-soft">Better still: type it yourself – your fingers help your brain remember!</p>
            </div>
          )}
          {hint ? <Feedback kind="hint"><strong>Hint:</strong> {s.hint}</Feedback> : <Button size="sm" variant="ghost" onClick={() => setHint(true)}>💡 Show a hint for this step</Button>}
          <div className="flex justify-between">
            <Button variant="secondary" disabled={step === 0} onClick={() => goStep(step - 1)}>← Back</Button>
            {step < pr.steps.length - 1 ? <Button onClick={() => goStep(step + 1)}>Next step →</Button> : <span className="self-center text-sm font-bold text-ink-soft">Last step – now check your project!</span>}
          </div>
        </Card>
        <Card className="space-y-3">
          <h2 className="font-black">💻 My program</h2>
          <CodeRunner
            key={runnerKey}
            initial={pr.starter}
            storageKey={draftKey}
            resetTo={pr.starter}
            check={pr.check}
            height="340px"
            onCheck={(ok) => !ok && setFailedChecks((n) => n + 1)}
            onPass={() => {
              if (!done) setCelebrate(true);
              completeProject(pr.id);
            }}
          />
          {(failedChecks >= 2 || done || step === pr.steps.length - 1) && !showSolution && (
            <Button variant="ghost" onClick={() => setShowSolution(true)}>👀 Look at an example solution</Button>
          )}
          {showSolution && (
            <div>
              <p className="mb-1 text-sm font-bold">An example solution – yours can be different and still be right!</p>
              <CodeBlock code={pr.solution} />
            </div>
          )}
        </Card>
      </div>

      <Card>
        <h2 className="mb-2 text-xl font-black">🏔️ Independent challenges</h2>
        <p className="mb-2 text-ink-soft">Make the project your own. No instructions this time – you’re the programmer!</p>
        <ul className="list-disc space-y-1 pl-5">{pr.challenges.map((c, i) => <li key={i}>{c}</li>)}</ul>
      </Card>
    </div>
  );
}
