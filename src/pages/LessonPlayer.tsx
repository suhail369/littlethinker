import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { StepView, STEP_ICON, STEP_LABEL } from '../components/activities/StepView';
import { TeachBackStep } from '../components/activities/TeachBack';
import { Confetti } from '../components/Celebration';
import { MascotSays } from '../components/Mascot';
import { Button, Card, EmptyState, LinkButton, cx } from '../components/ui';
import { CONCEPTS } from '../content/concepts';
import { ALL_LESSONS, lessonById, lessonOrder, moduleById } from '../content/curriculum';
import { isLessonUnlocked, lockReason } from '../store/progress';
import { useProfile, useStore } from '../store/StoreProvider';

/** Re-mount per lesson so step state starts fresh. */
export default function LessonRoute() {
  const { lessonId = '' } = useParams();
  return <LessonPlayer key={lessonId} />;
}

function LessonPlayer() {
  const { lessonId = '' } = useParams();
  const lesson = lessonById(lessonId);
  const p = useProfile();
  const { startLesson, completeStep, setLessonStep, completeLesson } = useStore();
  const navigate = useNavigate();
  const saved = p.lessons[lessonId];

  const total = lesson ? lesson.steps.length + (lesson.teachBack ? 1 : 0) : 0;
  const [index, setIndex] = useState(() => Math.min(saved?.status === 'done' ? 0 : saved?.step ?? 0, Math.max(0, total - 1)));
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (lesson && isLessonUnlocked(p, lesson)) startLesson(lesson.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const doneSteps = useMemo(() => new Set(saved?.doneSteps ?? []), [saved]);
  const maxReachable = useMemo(() => {
    let i = 0;
    while (doneSteps.has(i)) i++;
    return i;
  }, [doneSteps]);

  if (!lesson) return <EmptyState emoji="🤔" title="Lesson not found"><LinkButton to="/learn">Back to the map</LinkButton></EmptyState>;
  const module = moduleById(lesson.moduleId)!;

  if (!isLessonUnlocked(p, lesson)) {
    return (
      <div className="mx-auto max-w-xl space-y-5 py-10">
        <MascotSays mood="thinking" character={p.avatar}>
          This lesson is still locked. {lockReason(p, lesson)} Each lesson builds on the one before – like stairs! 🪜
        </MascotSays>
        <LinkButton to={`/learn/${lesson.moduleId}`}>See Module {module.number}</LinkButton>
      </div>
    );
  }

  const isTeachBack = lesson.teachBack && index === lesson.steps.length;
  const step = lesson.steps[index];

  const advance = () => {
    completeStep(lesson.id, index);
    if (index + 1 < total) {
      setIndex(index + 1);
      setLessonStep(lesson.id, index + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      completeLesson(lesson.id, lesson.concepts);
      setLessonStep(lesson.id, 0);
      setFinished(true);
      window.scrollTo({ top: 0 });
    }
  };

  const nextLesson = ALL_LESSONS[lessonOrder(lesson.id) + 1];

  if (finished) {
    return (
      <div className="mx-auto max-w-2xl space-y-6 py-6 text-center">
        <Confetti />
        <MascotSays mood="celebrate" character={p.avatar} size={120} className="justify-center text-left">
          <p className="text-2xl font-black">Lesson complete! 🎉</p>
          <p>You finished “{lesson.title}”. You earned ⭐ stars for your thinking!</p>
        </MascotSays>
        <Card className="text-left">
          <p className="mb-2 font-black">Today you practised:</p>
          <ul className="flex flex-wrap gap-2">
            {lesson.concepts.map((c) => (
              <li key={c} className="rounded-full bg-brand-50 px-3 py-1 font-bold text-brand-700">
                {CONCEPTS[c].emoji} {CONCEPTS[c].name}
              </li>
            ))}
          </ul>
        </Card>
        <div className="flex flex-wrap justify-center gap-3">
          {nextLesson && nextLesson.moduleId === lesson.moduleId ? (
            <Button size="lg" onClick={() => navigate(`/lesson/${nextLesson.id}`)}>
              Next lesson: {nextLesson.title} →
            </Button>
          ) : (
            <LinkButton to="/learn" size="lg">
              Back to my journey 🗺️
            </LinkButton>
          )}
          <LinkButton to="/lab" variant="secondary" size="lg">
            🧪 Play in the Thinking Lab
          </LinkButton>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <Link to={`/learn/${lesson.moduleId}`} className="font-bold text-brand-700">
          ← Module {module.number}: {module.title}
        </Link>
      </div>
      <h1 className="mb-1 text-3xl font-black sm:text-4xl">
        <span aria-hidden>{lesson.emoji}</span> {lesson.title}
      </h1>
      <p className="mb-5 text-lg text-ink-soft">{lesson.summary}</p>

      {/* step tracker */}
      <nav aria-label="Lesson steps" className="mb-6 flex gap-1.5 overflow-x-auto pb-2">
        {Array.from({ length: total }, (_, i) => {
          const tb = lesson.teachBack && i === lesson.steps.length;
          const type = tb ? null : lesson.steps[i].type;
          const reachable = i <= maxReachable;
          return (
            <button
              key={i}
              disabled={!reachable}
              onClick={() => {
                setIndex(i);
                setLessonStep(lesson.id, i);
              }}
              title={tb ? 'Now you are the teacher!' : STEP_LABEL[type!]}
              aria-current={i === index ? 'step' : undefined}
              className={cx(
                'flex h-11 min-w-11 items-center justify-center rounded-2xl text-xl transition',
                i === index ? 'bg-brand-500 text-white shadow-md ring-4 ring-brand-200' : doneSteps.has(i) ? 'bg-emerald-100' : reachable ? 'bg-white ring-1 ring-brand-200' : 'bg-brand-50 opacity-50',
              )}
            >
              <span aria-hidden>{tb ? '🎓' : STEP_ICON[type!]}</span>
              <span className="sr-only">
                Step {i + 1}: {tb ? 'Now you are the teacher' : STEP_LABEL[type!]}
                {doneSteps.has(i) ? ' (done)' : ''}
              </span>
            </button>
          );
        })}
      </nav>

      <Card className="p-5 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-black">{isTeachBack ? '🎓 Now You Are the Teacher!' : 'title' in step ? step.title : ''}</h2>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-bold text-brand-700">
            Step {index + 1} of {total}
          </span>
        </div>
        <div key={`${lesson.id}-${index}`} className="animate-fade-up">
          {isTeachBack ? <TeachBackStep lessonId={lesson.id} tb={lesson.teachBack!} onDone={advance} /> : <StepView step={step} onComplete={advance} />}
        </div>
        {doneSteps.has(index) && !isTeachBack && step.type !== 'story' && step.type !== 'examples' && (
          <div className="mt-6 border-t border-brand-100 pt-4 text-right">
            <Button variant="ghost" onClick={advance}>
              I’ve done this one before – skip ahead ⏭
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
