import { useState } from 'react';
import type { TeachBack as TB } from '../../content/types';
import { assessExplanation } from '../../engine/logic';
import { useStore } from '../../store/StoreProvider';
import { MascotSays } from '../Mascot';
import { QuestionCard } from '../QuestionCard';
import { Button, Feedback, cx } from '../ui';
import { OrderActivity } from './OrderActivity';

/** "NOW YOU ARE THE TEACHER!" – explain the idea in your own words (or arrange cards / answer guided questions). */
export function TeachBackStep({ lessonId, tb, onDone }: { lessonId: string; tb: TB; onDone: () => void }) {
  const { saveTeachBack, profile } = useStore();
  const previous = profile?.teachBacks[lessonId];
  const [mode, setMode] = useState<'type' | 'cards' | 'guided'>('type');
  const [text, setText] = useState(previous?.mode === 'type' ? previous.text : '');
  const [verdict, setVerdict] = useState<ReturnType<typeof assessExplanation> | null>(null);
  const [tries, setTries] = useState(0);
  const [qi, setQi] = useState(0);
  const [finished, setFinished] = useState(false);

  const finish = (m: 'type' | 'cards' | 'guided', found: string[], t: string) => {
    saveTeachBack(lessonId, t, found, m);
    setFinished(true);
  };

  const checkTyped = () => {
    const v = assessExplanation(tb, text);
    setVerdict(v);
    setTries((t) => t + 1);
    if (v.pass) finish('type', v.found, text);
  };

  return (
    <div className="space-y-5">
      <MascotSays mood="thinking" character={profile?.avatar}>
        <p className="text-sm font-black uppercase tracking-widest text-brand-600">Now you are the teacher!</p>
        <p className="font-bold">{tb.prompt}</p>
      </MascotSays>

      {!finished && (
        <div className="flex flex-wrap gap-2" role="tablist">
          {(
            [
              ['type', '✍️ Type it'],
              ['cards', '🃏 Arrange cards'],
              ['guided', '❓ Answer questions'],
            ] as const
          ).map(([m, label]) => (
            <Button key={m} size="sm" role="tab" aria-selected={mode === m} variant={mode === m ? 'primary' : 'secondary'} onClick={() => setMode(m)}>
              {label}
            </Button>
          ))}
        </div>
      )}

      {!finished && mode === 'type' && (
        <div className="space-y-3">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={5}
            placeholder="Explain it like you’re talking to a friend…"
            aria-label="Your explanation"
            className="w-full rounded-2xl border-2 border-brand-200 bg-white p-4 text-lg leading-relaxed outline-none focus:border-brand-500"
          />
          <Button size="lg" onClick={checkTyped} disabled={text.trim().split(/\s+/).length < 4}>
            I’m done explaining
          </Button>
          {verdict && !verdict.pass && (
            <Feedback kind="try">
              {verdict.found.length > 0 ? (
                <p>
                  Great start! You explained: <strong>{verdict.found.join(', ')}</strong>.
                </p>
              ) : (
                <p>Good effort! Let’s add a bit more so your friend really understands.</p>
              )}
              <p className="mt-1">
                Can you also say something about: <strong>{verdict.missing.slice(0, 2).join(' / ')}</strong>?
              </p>
              {tries >= 2 && <p className="mt-1 text-sm">Stuck? Try “Arrange cards” or “Answer questions” above.</p>}
            </Feedback>
          )}
        </div>
      )}

      {!finished && mode === 'cards' && (
        <OrderActivity
          task={{
            id: `${lessonId}-tb-cards`,
            title: 'Put the explanation cards in order (leave out the wrong ones!)',
            steps: tb.cards,
            distractors: tb.distractorCards,
            hint: 'Start with what the idea IS, then how it works. Cards that say something untrue don’t belong.',
            explanation: 'That’s a great explanation!',
          }}
          record={false}
          onSolved={() => finish('cards', tb.keyIdeas.map((k) => k.label), tb.cards.join(' '))}
        />
      )}

      {!finished && mode === 'guided' && (
        <div className="rounded-3xl bg-brand-50/60 p-4">
          <p className="mb-3 text-sm font-bold text-ink-soft">
            Question {qi + 1} of {tb.guided.length}
          </p>
          <QuestionCard
            question={tb.guided[qi]}
            practice
            onDone={() => {
              if (qi + 1 < tb.guided.length) setQi(qi + 1);
              else finish('guided', [], 'Answered guided questions');
            }}
          />
        </div>
      )}

      {finished && (
        <div className="space-y-4 animate-fade-up">
          <Feedback kind="good">
            <p className="font-black">Wonderful teaching! 🎓</p>
            {verdict?.found.length ? <p>You explained: {verdict.found.join(' • ')}</p> : null}
          </Feedback>
          <div className={cx('rounded-3xl bg-white p-5 ring-1 ring-brand-100')}>
            <p className="mb-1 text-sm font-black uppercase tracking-widest text-ink-soft">Here’s how Beep would explain it</p>
            <p className="text-lg leading-relaxed">{tb.example}</p>
          </div>
          <Button size="lg" onClick={onDone} autoFocus>
            Finish lesson 🎉
          </Button>
        </div>
      )}
    </div>
  );
}
