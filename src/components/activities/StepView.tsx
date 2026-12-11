import { useState } from 'react';
import type { LessonStep } from '../../content/types';
import { useStore } from '../../store/StoreProvider';
import { CodeExerciseView } from '../CodeRunner';
import { MascotSays } from '../Mascot';
import { QuestionCard } from '../QuestionCard';
import { Button } from '../ui';
import { DecisionGame } from './DecisionGame';
import { FunctionMachine } from './FunctionMachine';
import { ListSim } from './ListSim';
import { LoopSim } from './LoopSim';
import { OrderActivity } from './OrderActivity';
import { RobotGame } from './RobotGame';
import { SpotActivity } from './SpotActivity';
import { TaskSteps } from './TaskSteps';
import { VariableSim } from './VariableSim';
import { Walkthrough } from './Walkthrough';

export const STEP_LABEL: Record<LessonStep['type'], string> = {
  story: 'Story',
  examples: 'Examples',
  quiz: 'Think & answer',
  robot: 'Robot game',
  order: 'Put in order',
  spot: 'Find the mistake',
  variables: 'Box simulator',
  decision: 'Decision game',
  loop: 'Loop simulator',
  function: 'Function machine',
  list: 'List simulator',
  code: 'Code it!',
  walkthrough: 'Line by line',
};

export const STEP_ICON: Record<LessonStep['type'], string> = {
  story: '📖',
  examples: '🖼️',
  quiz: '❓',
  robot: '🤖',
  order: '🔢',
  spot: '🐞',
  variables: '📦',
  decision: '🔀',
  loop: '🔁',
  function: '⚙️',
  list: '📋',
  code: '💻',
  walkthrough: '🔍',
};

function QuizStep({ step, onComplete }: { step: Extract<LessonStep, { type: 'quiz' }>; onComplete: () => void }) {
  const [i, setI] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const q = step.questions[i];
  return (
    <div className="space-y-4">
      {step.intro && <p className="text-lg">{step.intro}</p>}
      <div className="flex items-center gap-3">
        <span className="text-sm font-bold text-ink-soft">
          Question {i + 1} of {step.questions.length}
        </span>
        <div className="flex gap-1.5" aria-hidden>
          {step.questions.map((qq, k) => (
            <span key={qq.id} className={`h-2.5 w-6 rounded-full ${k < results.length ? (results[k] ? 'bg-emerald-400' : 'bg-amber-300') : k === i ? 'bg-brand-400' : 'bg-brand-100'}`} />
          ))}
        </div>
      </div>
      <QuestionCard
        key={q.id}
        question={q}
        onDone={(r) => {
          setResults((rs) => [...rs, r.correct]);
          if (i + 1 < step.questions.length) setI(i + 1);
          else onComplete();
        }}
      />
    </div>
  );
}

/** Renders one lesson step; calls onComplete when the child has finished it. */
export function StepView({ step, onComplete }: { step: LessonStep; onComplete: () => void }) {
  const { profile } = useStore();
  switch (step.type) {
    case 'story':
      return (
        <div className="space-y-5">
          {step.picture && <div className="whitespace-pre-line text-center text-6xl tracking-widest" aria-hidden>{step.picture}</div>}
          <MascotSays mood={step.mascot ?? 'happy'} character={profile?.avatar}>
            <div className="space-y-3">
              {step.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </MascotSays>
          <div className="flex justify-end">
            <Button size="lg" onClick={onComplete} autoFocus>
              Got it! →
            </Button>
          </div>
        </div>
      );
    case 'examples':
      return (
        <div className="space-y-5">
          {step.intro && <p className="text-lg">{step.intro}</p>}
          <div className="grid gap-4 sm:grid-cols-2">
            {step.cards.map((c, i) => (
              <div key={i} className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-brand-100 animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div className="mb-2 text-4xl" aria-hidden>{c.emoji}</div>
                <h3 className="text-lg font-black">{c.title}</h3>
                <p className="text-ink-soft">{c.text}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-end">
            <Button size="lg" onClick={onComplete}>
              Next →
            </Button>
          </div>
        </div>
      );
    case 'quiz':
      return <QuizStep step={step} onComplete={onComplete} />;
    case 'robot':
      return (
        <div className="space-y-4">
          <p className="text-lg">{step.intro}</p>
          <TaskSteps noun="Level" tasks={step.levels} onComplete={onComplete} render={(lvl, solved) => <RobotGame level={lvl} onSolved={solved} />} />
        </div>
      );
    case 'order':
      return (
        <div className="space-y-4">
          <p className="text-lg">{step.intro}</p>
          <TaskSteps noun="Puzzle" tasks={step.tasks} onComplete={onComplete} render={(t, solved) => <OrderActivity task={t} onSolved={solved} />} />
        </div>
      );
    case 'spot':
      return (
        <div className="space-y-4">
          <p className="text-lg">{step.intro}</p>
          <TaskSteps noun="Case" tasks={step.tasks} onComplete={onComplete} render={(t, solved) => <SpotActivity task={t} onSolved={solved} />} />
        </div>
      );
    case 'variables':
      return (
        <div className="space-y-4">
          <p className="text-lg">{step.intro}</p>
          <TaskSteps tasks={step.tasks} onComplete={onComplete} render={(t, solved) => <VariableSim task={t} onSolved={solved} />} />
        </div>
      );
    case 'decision':
      return (
        <div className="space-y-4">
          <p className="text-lg">{step.intro}</p>
          <TaskSteps tasks={step.tasks} onComplete={onComplete} render={(t, solved) => <DecisionGame task={t} onSolved={solved} />} />
        </div>
      );
    case 'loop':
      return (
        <div className="space-y-4">
          <p className="text-lg">{step.intro}</p>
          <TaskSteps tasks={step.tasks} onComplete={onComplete} render={(t, solved) => <LoopSim task={t} onSolved={solved} />} />
        </div>
      );
    case 'function':
      return (
        <div className="space-y-4">
          <p className="text-lg">{step.intro}</p>
          <TaskSteps tasks={step.tasks} onComplete={onComplete} render={(t, solved) => <FunctionMachine task={t} onSolved={solved} />} />
        </div>
      );
    case 'list':
      return (
        <div className="space-y-4">
          <p className="text-lg">{step.intro}</p>
          <TaskSteps tasks={step.tasks} onComplete={onComplete} render={(t, solved) => <ListSim task={t} onSolved={solved} />} />
        </div>
      );
    case 'code':
      return (
        <div className="space-y-4">
          <p className="text-lg">{step.intro}</p>
          <TaskSteps noun="Exercise" tasks={step.exercises} onComplete={onComplete} render={(ex, solved) => <CodeExerciseView ex={ex} onSolved={solved} />} />
        </div>
      );
    case 'walkthrough':
      return (
        <div className="space-y-4">
          <p className="text-lg">{step.intro}</p>
          <Walkthrough code={step.code} lines={step.lines} onDone={onComplete} />
        </div>
      );
  }
}
