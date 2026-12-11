import type { ConceptId, LabCategory } from '../content/types';

export type ProfileId = 'p1' | 'p2';

export interface ConceptStat {
  attempts: number;
  correct: number;
  /** Exponential moving average of correctness, 0..1 (starts at 0.5). */
  score: number;
  streakWrong: number;
  lastAt: number;
}

export interface LessonProgress {
  status: 'started' | 'done';
  step: number;
  doneSteps: number[];
  startedAt: number;
  doneAt?: number;
  mistakes: number;
}

export interface LabStat {
  attempted: number;
  solved: number;
  noHint: number;
  hints: number;
  /** Adaptive difficulty suggestion 1..3. */
  rating: number;
}

export type EventKind =
  | 'answer'
  | 'step'
  | 'lesson'
  | 'lab'
  | 'debug'
  | 'code'
  | 'project'
  | 'teachback'
  | 'badge'
  | 'daily'
  | 'reasoning'
  | 'practice';

export interface LogEvent {
  t: number;
  k: EventKind;
  ref: string;
  c?: ConceptId;
  ok?: boolean;
  /** Extra info, e.g. lab category, number solved. */
  x?: string;
}

export interface ProfileData {
  id: ProfileId;
  nickname: string;
  age: number;
  avatar: string;
  stars: number;
  lessons: Record<string, LessonProgress>;
  concepts: Partial<Record<ConceptId, ConceptStat>>;
  lab: Partial<Record<LabCategory, LabStat>>;
  debugSolved: Record<string, { at: number; firstTry: boolean }>;
  codePassed: Record<string, number>;
  drafts: Record<string, string>;
  projects: Record<string, { status: 'started' | 'done'; step: number; doneAt?: number }>;
  teachBacks: Record<string, { text: string; found: string[]; at: number; mode: 'type' | 'cards' | 'guided' }>;
  reasoning: { at: number; ref: string; text: string }[];
  badges: Record<string, number>;
  daily: Record<string, string[]>;
  time: Record<string, number>;
  events: LogEvent[];
  unlockAll: boolean;
  sprintBest: number;
  mistakesRetried: number;
}

export interface ParentState {
  pin: string | null;
  /** Guided-teaching checklist: lessonId → completed step numbers. */
  teaching: Record<string, number[]>;
  /** Private notes per lesson. */
  notes: Record<string, string>;
}

export interface AppState {
  v: 1;
  welcomed: boolean;
  active: ProfileId | null;
  profiles: Record<ProfileId, ProfileData>;
  parent: ParentState;
}

export const STORAGE_KEY = 'little-thinkers-v1';
export const MAX_EVENTS = 2500;

export function newProfile(id: ProfileId): ProfileData {
  return {
    id,
    nickname: id === 'p1' ? 'Thinker One' : 'Thinker Two',
    age: id === 'p1' ? 13 : 11,
    avatar: id === 'p1' ? 'beep' : 'bolt',
    stars: 0,
    lessons: {},
    concepts: {},
    lab: {},
    debugSolved: {},
    codePassed: {},
    drafts: {},
    projects: {},
    teachBacks: {},
    reasoning: [],
    badges: {},
    daily: {},
    time: {},
    events: [],
    unlockAll: false,
    sprintBest: 0,
    mistakesRetried: 0,
  };
}

export function initialState(): AppState {
  return {
    v: 1,
    welcomed: false,
    active: null,
    profiles: { p1: newProfile('p1'), p2: newProfile('p2') },
    parent: { pin: null, teaching: {}, notes: {} },
  };
}

/** Loads saved progress, filling in any fields added in newer versions. */
export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState();
    return migrate(JSON.parse(raw));
  } catch {
    return initialState();
  }
}

export function migrate(data: unknown): AppState {
  const base = initialState();
  if (!data || typeof data !== 'object') return base;
  const d = data as Partial<AppState>;
  const profiles = { ...base.profiles };
  for (const id of ['p1', 'p2'] as ProfileId[]) {
    profiles[id] = { ...base.profiles[id], ...(d.profiles?.[id] ?? {}), id };
  }
  return {
    ...base,
    ...d,
    v: 1,
    profiles,
    parent: { ...base.parent, ...(d.parent ?? {}) },
    active: d.active === 'p1' || d.active === 'p2' ? d.active : null,
  };
}

export function saveState(state: AppState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export const today = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
