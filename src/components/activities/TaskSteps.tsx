import { useState, type ReactNode } from 'react';
import { Button, cx } from '../ui';

/** Shows tasks one at a time; "Next" unlocks only when the current task is solved. */
export function TaskSteps<T extends { id: string }>({
  tasks,
  render,
  onComplete,
  noun = 'Task',
}: {
  tasks: T[];
  render: (task: T, solved: () => void, isSolved: boolean) => ReactNode;
  onComplete: () => void;
  noun?: string;
}) {
  const [i, setI] = useState(0);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const task = tasks[i];
  const isSolved = solvedIds.includes(task.id);
  const last = i === tasks.length - 1;
  return (
    <div className="space-y-5">
      {tasks.length > 1 && (
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-ink-soft">
            {noun} {i + 1} of {tasks.length}
          </span>
          <div className="flex gap-1.5" aria-hidden>
            {tasks.map((t, k) => (
              <span
                key={t.id}
                className={cx('h-2.5 w-6 rounded-full', solvedIds.includes(t.id) ? 'bg-emerald-400' : k === i ? 'bg-brand-400' : 'bg-brand-100')}
              />
            ))}
          </div>
        </div>
      )}
      <div key={task.id} className="animate-fade-up">
        {render(task, () => setSolvedIds((s) => (s.includes(task.id) ? s : [...s, task.id])), isSolved)}
      </div>
      {isSolved && (
        <div className="flex justify-end">
          <Button size="lg" onClick={() => (last ? onComplete() : setI(i + 1))} autoFocus>
            {last ? 'Finish activity ✓' : `Next ${noun.toLowerCase()} →`}
          </Button>
        </div>
      )}
    </div>
  );
}
