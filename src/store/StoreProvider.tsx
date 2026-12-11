import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { ConceptId, Difficulty, LabCategory } from '../content/types';
import { badgeById, levelFor, newBadges } from '../engine/rewards';
import {
  MAX_EVENTS,
  loadState,
  migrate,
  newProfile,
  saveState,
  today,
  type AppState,
  type LogEvent,
  type ProfileData,
  type ProfileId,
} from './state';

export type Celebration =
  | { id: number; kind: 'stars'; amount: number; reason: string }
  | { id: number; kind: 'badge'; badgeId: string }
  | { id: number; kind: 'level'; level: number; name: string };

interface StoreApi {
  state: AppState;
  profile: ProfileData | null;
  celebrations: Celebration[];
  dismissCelebration: (id: number) => void;
  saveError: boolean;

  setActive: (id: ProfileId | null) => void;
  markWelcomed: () => void;

  /** Records an answer for adaptive learning; awards stars for correct answers and for retrying. */
  recordAnswer: (ref: string, concept: ConceptId | undefined, correct: boolean, opts?: { attempt?: number; silent?: boolean }) => void;
  award: (stars: number, reason: string) => void;

  startLesson: (lessonId: string) => void;
  setLessonStep: (lessonId: string, step: number) => void;
  completeStep: (lessonId: string, step: number) => void;
  completeLesson: (lessonId: string, concepts: ConceptId[]) => void;

  recordLab: (cat: LabCategory, d: Difficulty, r: { solved: boolean; hints: number; firstTry: boolean; ref: string }) => void;
  recordReasoning: (ref: string, text: string) => void;
  recordDebug: (caseId: string, firstTry: boolean) => void;
  saveDraft: (key: string, code: string) => void;
  markCodePassed: (id: string, concept?: ConceptId) => void;
  setProjectStep: (id: string, step: number) => void;
  completeProject: (id: string) => void;
  saveTeachBack: (lessonId: string, text: string, found: string[], mode: 'type' | 'cards' | 'guided') => void;
  markDaily: (part: string, date?: string) => void;
  recordSprint: (solved: number) => void;
  addTime: (seconds: number) => void;

  // parent
  updateProfile: (id: ProfileId, patch: Partial<Pick<ProfileData, 'nickname' | 'age' | 'avatar' | 'unlockAll'>>) => void;
  setAvatar: (avatar: string) => void;
  resetProfile: (id: ProfileId) => void;
  setPin: (pin: string | null) => void;
  toggleTeachingStep: (lessonId: string, step: number) => void;
  resetTeaching: (lessonId: string) => void;
  setNote: (lessonId: string, note: string) => void;
  importData: (json: string) => boolean;
}

const Ctx = createContext<StoreApi | null>(null);

let celebrationId = 1;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadState());
  const [celebrations, setCelebrations] = useState<Celebration[]>([]);
  const [saveError, setSaveError] = useState(false);
  const pending = useRef<Celebration[]>([]);

  // Persist (debounced) after every change.
  useEffect(() => {
    const t = setTimeout(() => setSaveError(!saveState(state)), 250);
    return () => clearTimeout(t);
  }, [state]);

  // Flush celebrations collected during updates.
  useEffect(() => {
    if (pending.current.length) {
      const items = pending.current;
      pending.current = [];
      setCelebrations((c) => [...c, ...items]);
    }
  });

  type NewCelebration = Celebration extends infer C ? (C extends Celebration ? Omit<C, 'id'> : never) : never;
  const celebrate = (c: NewCelebration) => pending.current.push({ ...c, id: celebrationId++ } as Celebration);

  /** Mutates a copy of the active profile, then checks for new badges / levels. */
  const updateActive = useCallback((fn: (p: ProfileData, s: AppState) => void) => {
    setState((prev) => {
      if (!prev.active) return prev;
      const next: AppState = structuredClone(prev);
      const p = next.profiles[prev.active];
      const levelBefore = levelFor(p.stars).level;
      fn(p, next);
      for (const id of newBadges(p)) {
        p.badges[id] = Date.now();
        p.stars += 5;
        p.events.push({ t: Date.now(), k: 'badge', ref: id });
        if (badgeById(id)) celebrate({ kind: 'badge', badgeId: id });
      }
      const lv = levelFor(p.stars);
      if (lv.level > levelBefore) celebrate({ kind: 'level', level: lv.level, name: lv.name });
      if (p.events.length > MAX_EVENTS) p.events = p.events.slice(-MAX_EVENTS);
      return next;
    });
  }, []);

  const log = (p: ProfileData, e: Omit<LogEvent, 't'>) => p.events.push({ t: Date.now(), ...e });
  const giveStars = (p: ProfileData, n: number, reason: string, silent = false) => {
    if (n <= 0) return;
    p.stars += n;
    if (!silent) celebrate({ kind: 'stars', amount: n, reason });
  };

  const api = useMemo<StoreApi>(
    () => ({
      state,
      profile: state.active ? state.profiles[state.active] : null,
      celebrations,
      saveError,
      dismissCelebration: (id) => setCelebrations((c) => c.filter((x) => x.id !== id)),

      setActive: (id) => setState((s) => ({ ...s, active: id })),
      markWelcomed: () => setState((s) => ({ ...s, welcomed: true })),

      recordAnswer: (ref, concept, correct, opts) =>
        updateActive((p) => {
          const attempt = opts?.attempt ?? 1;
          if (concept) {
            const c = p.concepts[concept] ?? { attempts: 0, correct: 0, score: 0.5, streakWrong: 0, lastAt: 0 };
            c.attempts += 1;
            if (correct) c.correct += 1;
            c.score = c.score * 0.7 + (correct ? 1 : 0) * 0.3;
            c.streakWrong = correct ? 0 : c.streakWrong + 1;
            c.lastAt = Date.now();
            p.concepts[concept] = c;
          }
          log(p, { k: 'answer', ref, c: concept, ok: correct, x: String(attempt) });
          if (correct) {
            if (attempt > 1) p.mistakesRetried += 1;
            giveStars(p, attempt === 1 ? 2 : 1, attempt === 1 ? 'Correct!' : 'You kept trying!', opts?.silent);
          }
        }),

      award: (n, reason) => updateActive((p) => giveStars(p, n, reason)),

      startLesson: (id) =>
        updateActive((p) => {
          if (!p.lessons[id]) p.lessons[id] = { status: 'started', step: 0, doneSteps: [], startedAt: Date.now(), mistakes: 0 };
        }),
      setLessonStep: (id, step) =>
        updateActive((p) => {
          const l = p.lessons[id];
          if (l) l.step = step;
        }),
      completeStep: (id, step) =>
        updateActive((p) => {
          const l = p.lessons[id] ?? (p.lessons[id] = { status: 'started', step: 0, doneSteps: [], startedAt: Date.now(), mistakes: 0 });
          if (!l.doneSteps.includes(step)) {
            l.doneSteps.push(step);
            log(p, { k: 'step', ref: `${id}#${step}` });
          }
        }),
      completeLesson: (id, concepts) =>
        updateActive((p) => {
          const l = p.lessons[id];
          if (!l || l.status === 'done') return;
          l.status = 'done';
          l.doneAt = Date.now();
          log(p, { k: 'lesson', ref: id, c: concepts[0] });
          giveStars(p, 10, 'Lesson complete!');
        }),

      recordLab: (cat, d, r) =>
        updateActive((p) => {
          const s = p.lab[cat] ?? { attempted: 0, solved: 0, noHint: 0, hints: 0, rating: 1 };
          s.attempted += 1;
          s.hints += r.hints;
          if (r.solved) {
            s.solved += 1;
            if (r.hints === 0) s.noHint += 1;
            // Adaptive: clean solves at/above the current level push the suggestion up.
            if (r.firstTry && r.hints === 0 && d >= Math.round(s.rating)) s.rating = Math.min(3, s.rating + 0.34);
            else if (r.hints >= 2) s.rating = Math.max(1, s.rating - 0.15);
          } else {
            s.rating = Math.max(1, s.rating - 0.25);
          }
          p.lab[cat] = s;
          log(p, { k: 'lab', ref: r.ref, ok: r.solved, x: `${cat}:${d}:${r.hints}` });
          if (r.solved) giveStars(p, d + (r.hints === 0 ? 1 : 0), r.hints === 0 ? 'Solved on your own!' : 'Puzzle solved!');
        }),
      recordReasoning: (ref, text) =>
        updateActive((p) => {
          p.reasoning.push({ at: Date.now(), ref, text: text.slice(0, 600) });
          if (p.reasoning.length > 200) p.reasoning = p.reasoning.slice(-200);
          log(p, { k: 'reasoning', ref });
          giveStars(p, 2, 'Thanks for explaining your thinking!');
        }),
      recordDebug: (caseId, firstTry) =>
        updateActive((p) => {
          if (p.debugSolved[caseId]) return;
          p.debugSolved[caseId] = { at: Date.now(), firstTry };
          log(p, { k: 'debug', ref: caseId, ok: true, c: 'debugging' });
          giveStars(p, firstTry ? 3 : 2, 'Bug squashed! 🐞');
        }),
      saveDraft: (key, code) =>
        updateActive((p) => {
          p.drafts[key] = code;
        }),
      markCodePassed: (id, concept) =>
        updateActive((p) => {
          if (p.codePassed[id]) return;
          p.codePassed[id] = Date.now();
          log(p, { k: 'code', ref: id, c: concept, ok: true });
          giveStars(p, 3, 'Your code works!');
        }),
      setProjectStep: (id, step) =>
        updateActive((p) => {
          const pr = p.projects[id] ?? { status: 'started' as const, step: 0 };
          pr.step = step;
          p.projects[id] = pr;
        }),
      completeProject: (id) =>
        updateActive((p) => {
          const pr = p.projects[id] ?? { status: 'started' as const, step: 0 };
          if (pr.status === 'done') return;
          pr.status = 'done';
          pr.doneAt = Date.now();
          p.projects[id] = pr;
          log(p, { k: 'project', ref: id, ok: true });
          giveStars(p, 25, 'Project complete! 🚀');
        }),
      saveTeachBack: (lessonId, text, found, mode) =>
        updateActive((p) => {
          const first = !p.teachBacks[lessonId];
          p.teachBacks[lessonId] = { text: text.slice(0, 1500), found, at: Date.now(), mode };
          log(p, { k: 'teachback', ref: lessonId, x: mode });
          if (first) giveStars(p, mode === 'type' ? 5 : 3, 'Great teaching!');
        }),
      markDaily: (part, date = today()) =>
        updateActive((p) => {
          const d = p.daily[date] ?? [];
          if (d.includes(part)) return;
          p.daily[date] = [...d, part];
          log(p, { k: 'daily', ref: `${date}:${part}` });
          giveStars(p, 2, 'Daily challenge done!');
        }),
      recordSprint: (solved) =>
        updateActive((p) => {
          log(p, { k: 'practice', ref: 'sprint', x: String(solved) });
          if (solved > p.sprintBest) p.sprintBest = solved;
        }),
      addTime: (seconds) =>
        updateActive((p) => {
          const d = today();
          p.time[d] = (p.time[d] ?? 0) + seconds;
        }),

      updateProfile: (id, patch) =>
        setState((s) => ({ ...s, profiles: { ...s.profiles, [id]: { ...s.profiles[id], ...patch } } })),
      setAvatar: (avatar) => updateActive((p) => void (p.avatar = avatar)),
      resetProfile: (id) =>
        setState((s) => {
          const keep = s.profiles[id];
          const fresh = newProfile(id);
          return { ...s, profiles: { ...s.profiles, [id]: { ...fresh, nickname: keep.nickname, age: keep.age, avatar: keep.avatar } } };
        }),
      setPin: (pin) => setState((s) => ({ ...s, parent: { ...s.parent, pin } })),
      toggleTeachingStep: (lessonId, step) =>
        setState((s) => {
          const cur = s.parent.teaching[lessonId] ?? [];
          const next = cur.includes(step) ? cur.filter((x) => x !== step) : [...cur, step];
          return { ...s, parent: { ...s.parent, teaching: { ...s.parent.teaching, [lessonId]: next } } };
        }),
      resetTeaching: (lessonId) =>
        setState((s) => ({ ...s, parent: { ...s.parent, teaching: { ...s.parent.teaching, [lessonId]: [] } } })),
      setNote: (lessonId, note) =>
        setState((s) => ({ ...s, parent: { ...s.parent, notes: { ...s.parent.notes, [lessonId]: note } } })),
      importData: (json) => {
        try {
          const data = migrate(JSON.parse(json));
          setState(data);
          return true;
        } catch {
          return false;
        }
      },
    }),
    [state, celebrations, saveError, updateActive],
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}

/** The active profile; components using this are only rendered when a profile is chosen. */
export function useProfile() {
  const { profile } = useStore();
  if (!profile) throw new Error('No active profile');
  return profile;
}
