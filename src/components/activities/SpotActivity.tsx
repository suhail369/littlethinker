import { useState } from 'react';
import type { ConceptId } from '../../content/types';
import { encourage, praise } from '../../engine/rewards';
import { useStore } from '../../store/StoreProvider';
import { Button, Feedback, cx } from '../ui';

export interface SpotData {
  id: string;
  title?: string;
  intro?: string;
  lines: string[];
  isCode?: boolean;
  mode: 'wrong-line' | 'missing-step';
  answer: number;
  fixOptions: string[];
  fixAnswer: number;
  hint: string;
  explanation: string;
}

/** Find the bug (wrong line or missing step), then choose the fix. */
export function SpotActivity({
  task,
  onSolved,
  concept = 'debugging',
  record = true,
  onAttempt,
}: {
  task: SpotData;
  onSolved: (firstTry: boolean) => void;
  concept?: ConceptId;
  record?: boolean;
  onAttempt?: (correct: boolean) => void;
}) {
  const { recordAnswer } = useStore();
  const [found, setFound] = useState(false);
  const [wrongPicks, setWrongPicks] = useState<number[]>([]);
  const [fixWrong, setFixWrong] = useState<number[]>([]);
  const [fixed, setFixed] = useState(false);
  const [msg, setMsg] = useState('');
  const tries = wrongPicks.length + fixWrong.length;

  const pick = (i: number) => {
    if (found) return;
    const ok = i === task.answer;
    if (record) recordAnswer(`${task.id}-find`, concept, ok, { attempt: wrongPicks.length + 1 });
    onAttempt?.(ok);
    if (ok) {
      setFound(true);
      setMsg(task.mode === 'wrong-line' ? 'Yes! That’s the bug. Now, how should we fix it?' : 'Yes! A step is missing right there. Which step should go there?');
    } else {
      setWrongPicks((w) => [...w, i]);
      setMsg(encourage());
    }
  };

  const fix = (i: number) => {
    if (fixed) return;
    if (i === task.fixAnswer) {
      setFixed(true);
      setMsg(praise(tries > 0));
      onSolved(tries === 0);
    } else {
      setFixWrong((w) => [...w, i]);
      setMsg('That wouldn’t fix it. Think about what the instructions are trying to do.');
    }
  };

  const Line = ({ text, i }: { text: string; i: number }) => {
    const isBug = found && task.mode === 'wrong-line' && i === task.answer;
    const isWrong = task.mode === 'wrong-line' && wrongPicks.includes(i);
    const content = (
      <>
        <span className="w-6 shrink-0 text-right text-sm font-black text-ink-soft">{i + 1}</span>
        <span className={cx(task.isCode ? 'code-font whitespace-pre' : '', isBug && fixed && 'line-through opacity-60')}>{text}</span>
      </>
    );
    if (task.mode === 'missing-step')
      return <div className={cx('flex gap-3 rounded-xl px-3 py-2', task.isCode ? 'bg-[#1f1d36] text-[#f4f1ff]' : 'bg-white')}>{content}</div>;
    return (
      <button
        onClick={() => pick(i)}
        disabled={found || isWrong}
        className={cx(
          'flex w-full gap-3 rounded-xl px-3 py-2 text-left font-semibold ring-2 transition',
          task.isCode ? 'bg-[#1f1d36] text-[#f4f1ff]' : 'bg-white',
          isBug ? 'ring-amber-400' : isWrong ? 'opacity-50 ring-rose-200' : 'ring-transparent hover:ring-brand-300',
        )}
      >
        {content}
        {isBug && <span className="ml-auto" aria-label="bug">🐞</span>}
      </button>
    );
  };

  const Gap = ({ g }: { g: number }) => {
    const isAnswer = found && g === task.answer;
    const isWrong = wrongPicks.includes(g);
    return (
      <button
        onClick={() => pick(g)}
        disabled={found || isWrong}
        aria-label={`A step is missing here (position ${g + 1})`}
        className={cx(
          'block w-full rounded-lg border-2 border-dashed py-0.5 text-xs font-bold transition',
          isAnswer ? 'border-amber-400 bg-amber-50 py-2 text-amber-800' : isWrong ? 'border-rose-200 text-rose-300' : 'border-brand-200 text-brand-400 hover:bg-brand-50',
        )}
      >
        {isAnswer ? (fixed ? `➕ ${task.fixOptions[task.fixAnswer]}` : '➕ missing step goes here') : '＋ missing step here?'}
      </button>
    );
  };

  return (
    <div className="space-y-4">
      {task.title && <h3 className="text-xl font-black">{task.title}</h3>}
      {task.intro && <p className="text-lg">{task.intro}</p>}
      <p className="text-sm font-bold uppercase tracking-wide text-ink-soft">
        {task.mode === 'wrong-line' ? 'Tap the line with the mistake' : 'Tap the gap where a step is missing'}
      </p>
      <div className="space-y-1.5 rounded-2xl bg-brand-50/60 p-3">
        {task.lines.map((l, i) => (
          <div key={i} className="space-y-1.5">
            {task.mode === 'missing-step' && <Gap g={i} />}
            <Line text={l} i={i} />
          </div>
        ))}
        {task.mode === 'missing-step' && <Gap g={task.lines.length} />}
      </div>
      {found && !fixed && (
        <div className="grid gap-2 sm:grid-cols-2">
          {task.fixOptions.map((f, i) => (
            <button
              key={i}
              onClick={() => fix(i)}
              disabled={fixWrong.includes(i)}
              className={cx(
                'rounded-2xl border-2 px-4 py-3 text-left font-semibold transition',
                fixWrong.includes(i) ? 'border-rose-200 bg-rose-50 text-rose-400 line-through' : 'border-brand-100 bg-white hover:border-brand-400',
                task.isCode && 'code-font',
              )}
            >
              {f}
            </button>
          ))}
        </div>
      )}
      {msg && <Feedback kind={fixed ? 'good' : found ? 'info' : 'try'}>{fixed ? <><p className="font-black">{msg}</p><p>{task.explanation}</p></> : msg}</Feedback>}
      {!found && wrongPicks.length >= 1 && (
        <Feedback kind="hint">
          <strong>Hint:</strong> {task.hint}
        </Feedback>
      )}
      {!fixed && tries >= 3 && (
        <Button
          variant="ghost"
          onClick={() => {
            setFound(true);
            setFixed(true);
            setMsg('Here’s the bug and the fix. Read the explanation carefully.');
            onSolved(false);
          }}
        >
          Show me the bug
        </Button>
      )}
    </div>
  );
}
