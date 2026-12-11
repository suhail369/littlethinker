import { ALL_CONCEPTS, CONCEPTS } from '../content/concepts';
import {
  ALL_LESSONS,
  CODELAB_UNLOCK_LESSON,
  MODULES,
  PROJECTS,
  PROJECTS_UNLOCK_LESSON,
  lessonById,
} from '../content/curriculum';
import { LAB_CATEGORIES } from '../content/labMeta';
import type { ConceptId, Lesson, Module } from '../content/types';
import type { ProfileData } from './state';

export const isLessonDone = (p: ProfileData, id: string) => p.lessons[id]?.status === 'done';

export function moduleProgress(p: ProfileData, m: Module) {
  const done = m.lessons.filter((l) => isLessonDone(p, l.id)).length;
  return { done, total: m.lessons.length, pct: m.lessons.length ? done / m.lessons.length : 0 };
}

/** A module unlocks when every lesson of the previous module is done (understanding checked by activities). */
export function isModuleUnlocked(p: ProfileData, m: Module) {
  if (p.unlockAll) return true;
  const i = MODULES.indexOf(m);
  if (i <= 0) return true;
  return moduleProgress(p, MODULES[i - 1]).done === MODULES[i - 1].lessons.length;
}

/** Lessons unlock in order inside an unlocked module. */
export function isLessonUnlocked(p: ProfileData, lesson: Lesson) {
  if (p.unlockAll) return true;
  const m = MODULES.find((x) => x.id === lesson.moduleId);
  if (!m || !isModuleUnlocked(p, m)) return false;
  const i = m.lessons.indexOf(lesson);
  return i <= 0 || isLessonDone(p, m.lessons[i - 1].id);
}

export function lockReason(p: ProfileData, lesson: Lesson): string | null {
  if (isLessonUnlocked(p, lesson)) return null;
  const m = MODULES.find((x) => x.id === lesson.moduleId)!;
  if (!isModuleUnlocked(p, m)) {
    const prev = MODULES[MODULES.indexOf(m) - 1];
    return `Finish Module ${prev.number} (${prev.title}) to open this.`;
  }
  const prevLesson = m.lessons[m.lessons.indexOf(lesson) - 1];
  return `Finish “${prevLesson.title}” first.`;
}

/** The next lesson to do: first unlocked lesson that is not done. */
export function nextLesson(p: ProfileData): Lesson | null {
  return ALL_LESSONS.find((l) => !isLessonDone(p, l.id) && isLessonUnlocked(p, l)) ?? null;
}

export const codeLabUnlocked = (p: ProfileData) => p.unlockAll || isLessonDone(p, CODELAB_UNLOCK_LESSON);
export const projectsUnlocked = (p: ProfileData) => p.unlockAll || isLessonDone(p, PROJECTS_UNLOCK_LESSON);

export function overallProgress(p: ProfileData) {
  const lessons = ALL_LESSONS.filter((l) => isLessonDone(p, l.id)).length;
  const projects = PROJECTS.filter((x) => p.projects[x.id]?.status === 'done').length;
  const total = ALL_LESSONS.length + PROJECTS.length;
  return { lessons, projects, totalLessons: ALL_LESSONS.length, totalProjects: PROJECTS.length, pct: total ? (lessons + projects) / total : 0 };
}

// ---------------------------------------------------------------- mastery

export type MasteryLevel = 'new' | 'learning' | 'strong' | 'revise';

export function conceptMastery(p: ProfileData, c: ConceptId): MasteryLevel {
  const s = p.concepts[c];
  const lessonDone = isLessonDone(p, CONCEPTS[c].lesson);
  if (!s || s.attempts === 0) return lessonDone ? 'learning' : 'new';
  if (s.streakWrong >= 3 || (s.attempts >= 3 && s.score < 0.45)) return 'revise';
  if (s.attempts >= 4 && s.score >= 0.75) return 'strong';
  return 'learning';
}

export function conceptGroups(p: ProfileData) {
  const strong: ConceptId[] = [];
  const revise: ConceptId[] = [];
  const learning: ConceptId[] = [];
  for (const c of ALL_CONCEPTS) {
    const m = conceptMastery(p, c);
    if (m === 'strong') strong.push(c);
    else if (m === 'revise') revise.push(c);
    else if (m === 'learning') learning.push(c);
  }
  return { strong, revise, learning };
}

/**
 * Adaptive learning: when a child keeps struggling with a concept, step back to an earlier
 * prerequisite that is also weak (or not yet strong) and suggest that lesson with a new method.
 */
export function stepBackSuggestion(p: ProfileData, c: ConceptId): { concept: ConceptId; lesson: Lesson } | null {
  const queue = [...CONCEPTS[c].prerequisites];
  const seen = new Set<ConceptId>();
  while (queue.length) {
    const pre = queue.shift()!;
    if (seen.has(pre)) continue;
    seen.add(pre);
    const m = conceptMastery(p, pre);
    if (m !== 'strong') {
      const lesson = lessonById(CONCEPTS[pre].lesson);
      if (lesson) return { concept: pre, lesson };
    }
    queue.push(...CONCEPTS[pre].prerequisites);
  }
  const own = lessonById(CONCEPTS[c].lesson);
  return own ? { concept: c, lesson: own } : null;
}

// ---------------------------------------------------------------- stats & reports

const DAY = 24 * 60 * 60 * 1000;

export function puzzleStats(p: ProfileData) {
  return LAB_CATEGORIES.map((cat) => {
    const s = p.lab[cat.id];
    return {
      cat,
      attempted: s?.attempted ?? 0,
      solved: s?.solved ?? 0,
      noHint: s?.noHint ?? 0,
      rating: s?.rating ?? 1,
      rate: s && s.attempted ? s.solved / s.attempted : 0,
    };
  });
}

export function independence(p: ProfileData) {
  const solved = Object.values(p.lab).reduce((s, v) => s + (v?.solved ?? 0), 0);
  const noHint = Object.values(p.lab).reduce((s, v) => s + (v?.noHint ?? 0), 0);
  const debugFirst = Object.values(p.debugSolved).filter((d) => d.firstTry).length;
  const debugTotal = Object.keys(p.debugSolved).length;
  return {
    labSolved: solved,
    labNoHint: noHint,
    labIndependence: solved ? noHint / solved : 0,
    debugTotal,
    debugFirst,
  };
}

export function totalTime(p: ProfileData, sinceDays?: number) {
  const cutoff = sinceDays ? Date.now() - sinceDays * DAY : 0;
  return Object.entries(p.time).reduce((s, [d, sec]) => (new Date(d).getTime() >= cutoff - DAY ? s + sec : s), 0);
}

export function formatMinutes(sec: number) {
  const m = Math.round(sec / 60);
  if (m < 60) return `${m} min`;
  return `${Math.floor(m / 60)} h ${m % 60} min`;
}

export interface WeeklyReport {
  from: Date;
  to: Date;
  lessonsDone: Lesson[];
  conceptsPractised: ConceptId[];
  understood: ConceptId[];
  struggling: { concept: ConceptId; wrong: number; right: number }[];
  weakPuzzles: string[];
  revise: Lesson[];
  teachNext: Lesson | null;
  bestActivity: { title: string; detail: string };
  minutes: number;
  answers: { right: number; wrong: number };
  puzzlesSolved: number;
  debugSolved: number;
  codePassed: number;
  projectsDone: number;
  teachBacks: number;
  badges: string[];
}

export function weeklyReport(p: ProfileData, now = Date.now()): WeeklyReport {
  const from = now - 7 * DAY;
  const ev = p.events.filter((e) => e.t >= from);
  const lessonsDone = ev.filter((e) => e.k === 'lesson').map((e) => lessonById(e.ref)).filter(Boolean) as Lesson[];

  const perConcept = new Map<ConceptId, { right: number; wrong: number }>();
  for (const e of ev) {
    if (e.k !== 'answer' || !e.c) continue;
    const s = perConcept.get(e.c) ?? { right: 0, wrong: 0 };
    if (e.ok) s.right++;
    else s.wrong++;
    perConcept.set(e.c, s);
  }
  const conceptsPractised = [...perConcept.keys()];
  const { strong, revise: reviseConcepts } = conceptGroups(p);
  const struggling = [...perConcept.entries()]
    .filter(([c, s]) => s.wrong >= 2 && s.wrong >= s.right * 0.6 || reviseConcepts.includes(c))
    .map(([concept, s]) => ({ concept, wrong: s.wrong, right: s.right }))
    .sort((a, b) => b.wrong - a.wrong);
  for (const c of reviseConcepts) if (!struggling.some((s) => s.concept === c)) struggling.push({ concept: c, wrong: 0, right: 0 });

  const labEv = ev.filter((e) => e.k === 'lab');
  const labByCat = new Map<string, { ok: number; total: number }>();
  for (const e of labEv) {
    const cat = (e.x ?? '').split(':')[0];
    const s = labByCat.get(cat) ?? { ok: 0, total: 0 };
    s.total++;
    if (e.ok) s.ok++;
    labByCat.set(cat, s);
  }
  const weakPuzzles = [...labByCat.entries()]
    .filter(([, s]) => s.total >= 2 && s.ok / s.total < 0.5)
    .map(([cat]) => LAB_CATEGORIES.find((c) => c.id === cat)?.name ?? cat);

  const revise = struggling
    .map((s) => lessonById(CONCEPTS[s.concept].lesson))
    .filter((l, i, arr): l is Lesson => !!l && arr.indexOf(l) === i)
    .slice(0, 3);

  const teachNext = nextLesson(p);
  let bestActivity: WeeklyReport['bestActivity'];
  if (struggling.length) {
    const c = struggling[0].concept;
    const lesson = lessonById(CONCEPTS[c].lesson);
    const offline = lesson?.guide.offline[0];
    bestActivity = {
      title: `Revise “${CONCEPTS[c].name}” away from the screen`,
      detail: offline
        ? `${offline} Then try the “${LAB_CATEGORIES.find((x) => x.id === CONCEPTS[c].lab[0])?.name}” puzzles in the Thinking Lab.`
        : `Re-teach the lesson “${lesson?.title}” using the alternative explanation in the Teaching Room.`,
    };
  } else if (teachNext) {
    bestActivity = {
      title: `Prepare the next lesson: “${teachNext.title}”`,
      detail: teachNext.guide.offline[0] ?? 'Open the Teaching Room and follow the guided teaching steps.',
    };
  } else {
    bestActivity = { title: 'Build a project of their own', detail: 'Pick one of the project challenges and let them design it themselves.' };
  }

  return {
    from: new Date(from),
    to: new Date(now),
    lessonsDone,
    conceptsPractised,
    understood: strong,
    struggling,
    weakPuzzles,
    revise,
    teachNext,
    bestActivity,
    minutes: Math.round(totalTime(p, 7) / 60),
    answers: {
      right: ev.filter((e) => e.k === 'answer' && e.ok).length,
      wrong: ev.filter((e) => e.k === 'answer' && !e.ok).length,
    },
    puzzlesSolved: labEv.filter((e) => e.ok).length,
    debugSolved: ev.filter((e) => e.k === 'debug').length,
    codePassed: ev.filter((e) => e.k === 'code').length,
    projectsDone: ev.filter((e) => e.k === 'project').length,
    teachBacks: ev.filter((e) => e.k === 'teachback').length,
    badges: ev.filter((e) => e.k === 'badge').map((e) => e.ref),
  };
}

/** Recent achievements (badges + lessons + projects), newest first. */
export function recentAchievements(p: ProfileData, n = 6) {
  return p.events
    .filter((e) => e.k === 'badge' || e.k === 'lesson' || e.k === 'project')
    .slice(-n)
    .reverse();
}
