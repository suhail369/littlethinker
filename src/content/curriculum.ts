import type { Lesson, LessonStep, Module, Project, Question } from './types';
import m1 from './modules/m1';
import m2 from './modules/m2';
import m3 from './modules/m3';
import m4 from './modules/m4';
import m5 from './modules/m5';
import m6 from './modules/m6';
import m7 from './modules/m7';
import m8 from './modules/m8';
import m9 from './modules/m9';
import { projects } from './projects';

export const MODULES: Module[] = [m1, m2, m3, m4, m5, m6, m7, m8, m9];
export const PROJECTS: Project[] = projects;
export const ALL_LESSONS: Lesson[] = MODULES.flatMap((m) => m.lessons);

const lessonIndex = new Map(ALL_LESSONS.map((l, i) => [l.id, i]));
const moduleIndex = new Map(MODULES.map((m) => [m.id, m]));
const projectIndex = new Map(PROJECTS.map((p) => [p.id, p]));

export const lessonById = (id: string): Lesson | undefined => {
  const i = lessonIndex.get(id);
  return i === undefined ? undefined : ALL_LESSONS[i];
};
export const moduleById = (id: string): Module | undefined => moduleIndex.get(id);
export const projectById = (id: string): Project | undefined => projectIndex.get(id);
export const lessonOrder = (id: string) => lessonIndex.get(id) ?? -1;

/** Module that the project section counts as (Module 10). */
export const PROJECT_MODULE = {
  id: 'm10',
  number: 10,
  title: 'Project Building',
  emoji: '🚀',
  color: 'amber' as const,
  description: 'Build real programs from start to finish: games, calculators, adventures and more!',
};

/** Every quiz question in a lesson (incl. easier/challenge variants), for practice mode. */
export function lessonQuestions(lesson: Lesson): Question[] {
  return lesson.steps.flatMap((s: LessonStep) => (s.type === 'quiz' ? s.questions : []));
}

/** Projects unlock once the child can use input() in Python. */
export const PROJECTS_UNLOCK_LESSON = 'm9-l4';
/** The Code Lab (free Python editor) unlocks with the first Python lesson. */
export const CODELAB_UNLOCK_LESSON = 'm3-l4';
