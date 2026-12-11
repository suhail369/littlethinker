import { MODULES } from '../content/curriculum';
import type { ProfileData } from '../store/state';

// ---------------------------------------------------------------- levels

export const LEVELS = [
  { stars: 0, name: 'Curious Beginner' },
  { stars: 15, name: 'Step Builder' },
  { stars: 40, name: 'Pattern Spotter' },
  { stars: 80, name: 'Clever Planner' },
  { stars: 130, name: 'Bug Catcher' },
  { stars: 200, name: 'Loop Wizard' },
  { stars: 290, name: 'Machine Maker' },
  { stars: 400, name: 'Code Explorer' },
  { stars: 540, name: 'Problem Solver' },
  { stars: 720, name: 'Master Thinker' },
  { stars: 950, name: 'Legendary Thinker' },
];

export function levelFor(stars: number) {
  let i = 0;
  while (i + 1 < LEVELS.length && stars >= LEVELS[i + 1].stars) i++;
  const cur = LEVELS[i];
  const next = LEVELS[i + 1];
  const progress = next ? (stars - cur.stars) / (next.stars - cur.stars) : 1;
  return { level: i + 1, name: cur.name, next, progress, toNext: next ? next.stars - stars : 0 };
}

// ---------------------------------------------------------------- characters

export interface Character {
  id: string;
  name: string;
  body: string; // main colour
  accent: string;
  antenna: 'bulb' | 'bolt' | 'star' | 'heart' | 'double' | 'crown';
  unlockLevel: number;
  personality: string;
}

export const CHARACTERS: Character[] = [
  { id: 'beep', name: 'Beep', body: '#7c6cf2', accent: '#ffb347', antenna: 'bulb', unlockLevel: 1, personality: 'Loves clear instructions.' },
  { id: 'bolt', name: 'Bolt', body: '#38bdf8', accent: '#facc15', antenna: 'bolt', unlockLevel: 1, personality: 'Fast thinker, always curious.' },
  { id: 'pixel', name: 'Pixel', body: '#34d399', accent: '#f472b6', antenna: 'star', unlockLevel: 3, personality: 'Spots every pattern.' },
  { id: 'gizmo', name: 'Gizmo', body: '#fb923c', accent: '#60a5fa', antenna: 'double', unlockLevel: 4, personality: 'Builds machines (functions!).' },
  { id: 'nova', name: 'Nova', body: '#f472b6', accent: '#a78bfa', antenna: 'heart', unlockLevel: 6, personality: 'Never gives up on a bug.' },
  { id: 'sprocket', name: 'Sprocket', body: '#14b8a6', accent: '#fde047', antenna: 'crown', unlockLevel: 8, personality: 'Loves loops and lists.' },
];

export const characterById = (id: string) => CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0];

// ---------------------------------------------------------------- badges

export interface Badge {
  id: string;
  name: string;
  emoji: string;
  description: string; // how to earn, child-facing
  test: (p: ProfileData) => boolean;
}

const moduleDone = (p: ProfileData, id: string) => {
  const m = MODULES.find((x) => x.id === id);
  return !!m && m.lessons.every((l) => p.lessons[l.id]?.status === 'done');
};
const labSolved = (p: ProfileData, cats?: string[]) =>
  Object.entries(p.lab).reduce((s, [k, v]) => s + (!cats || cats.includes(k) ? v?.solved ?? 0 : 0), 0);
const lessonsDone = (p: ProfileData) => Object.values(p.lessons).filter((l) => l.status === 'done').length;
const projectsDone = (p: ProfileData) => Object.values(p.projects).filter((x) => x.status === 'done').length;

export const BADGES: Badge[] = [
  { id: 'first-steps', name: 'First Steps', emoji: '👣', description: 'Finish your very first lesson.', test: (p) => lessonsDone(p) >= 1 },
  { id: 'logic-master', name: 'Logic Master', emoji: '🧠', description: 'Finish Module 1: Thinking Like a Programmer.', test: (p) => moduleDone(p, 'm1') },
  { id: 'pattern-detective', name: 'Pattern Detective', emoji: '🔍', description: 'Solve 10 pattern puzzles in the Thinking Lab.', test: (p) => labSolved(p, ['number-patterns', 'pattern-recognition']) >= 10 },
  { id: 'algorithm-explorer', name: 'Algorithm Explorer', emoji: '🗺️', description: 'Finish Module 2: Algorithms.', test: (p) => moduleDone(p, 'm2') },
  { id: 'box-keeper', name: 'Box Keeper', emoji: '📦', description: 'Finish Module 3: Variables.', test: (p) => moduleDone(p, 'm3') },
  { id: 'decision-maker', name: 'Decision Maker', emoji: '🔀', description: 'Finish Module 4: Decisions.', test: (p) => moduleDone(p, 'm4') },
  { id: 'loop-champion', name: 'Loop Champion', emoji: '🔁', description: 'Finish Module 5: Loops.', test: (p) => moduleDone(p, 'm5') },
  { id: 'function-builder', name: 'Function Builder', emoji: '⚙️', description: 'Finish Module 6: Functions.', test: (p) => moduleDone(p, 'm6') },
  { id: 'list-master', name: 'List Master', emoji: '📋', description: 'Finish Module 7: Lists.', test: (p) => moduleDone(p, 'm7') },
  { id: 'super-combiner', name: 'Super Combiner', emoji: '🧪', description: 'Finish Module 8: Putting It All Together.', test: (p) => moduleDone(p, 'm8') },
  { id: 'python-explorer', name: 'Python Explorer', emoji: '🐍', description: 'Finish Module 9: Python Programming.', test: (p) => moduleDone(p, 'm9') },
  { id: 'first-program', name: 'First Program', emoji: '💻', description: 'Make your first Python program pass its check.', test: (p) => Object.keys(p.codePassed).length >= 1 },
  { id: 'debugging-detective', name: 'Debugging Detective', emoji: '🐞', description: 'Solve 10 Debugging Detective cases.', test: (p) => Object.keys(p.debugSolved).length >= 10 },
  { id: 'project-builder', name: 'Project Builder', emoji: '🛠️', description: 'Finish your first project.', test: (p) => projectsDone(p) >= 1 },
  { id: 'master-builder', name: 'Master Builder', emoji: '🏰', description: 'Finish 5 projects.', test: (p) => projectsDone(p) >= 5 },
  { id: 'independent-thinker', name: 'Independent Thinker', emoji: '🦉', description: 'Solve 10 Thinking Lab puzzles without using a hint.', test: (p) => Object.values(p.lab).reduce((s, v) => s + (v?.noHint ?? 0), 0) >= 10 },
  { id: 'puzzle-explorer', name: 'Puzzle Explorer', emoji: '🧭', description: 'Try every kind of puzzle in the Thinking Lab.', test: (p) => Object.values(p.lab).filter((v) => (v?.attempted ?? 0) > 0).length >= 12 },
  { id: 'brave-learner', name: 'Brave Learner', emoji: '🦁', description: 'Keep trying after a mistake 10 times. Mistakes help us learn!', test: (p) => p.mistakesRetried >= 10 },
  { id: 'great-explainer', name: 'Great Explainer', emoji: '🎤', description: 'Be the teacher and explain 3 ideas in your own words.', test: (p) => Object.keys(p.teachBacks).length >= 3 },
  { id: 'reason-giver', name: 'Reason Giver', emoji: '💬', description: 'Explain your reasoning for 5 puzzles.', test: (p) => p.reasoning.length >= 5 },
  { id: 'daily-thinker', name: 'Daily Thinker', emoji: '📅', description: 'Finish 5 daily challenges (any days you like).', test: (p) => Object.values(p.daily).filter((d) => d.length >= 3).length >= 5 },
  { id: 'lab-scientist', name: 'Lab Scientist', emoji: '🔬', description: 'Solve 50 Thinking Lab puzzles.', test: (p) => labSolved(p) >= 50 },
];

export const badgeById = (id: string) => BADGES.find((b) => b.id === id);

/** Returns ids of badges the profile qualifies for but has not received yet. */
export function newBadges(p: ProfileData): string[] {
  return BADGES.filter((b) => !p.badges[b.id] && b.test(p)).map((b) => b.id);
}

// ---------------------------------------------------------------- praise

const PRAISE_RIGHT = [
  'Brilliant thinking!',
  'You worked that out!',
  'Super logical!',
  'Great reasoning!',
  'Nailed it!',
  'Your brain is on fire! 🔥',
  'Programmer-level thinking!',
  'Wonderful!',
];
const PRAISE_RETRY = [
  'You kept trying – that’s what real programmers do!',
  'Mistakes help your brain grow. Well done for not giving up!',
  'You found the bug in your thinking. Great job!',
  'Persistence pays off!',
];
const ENCOURAGE = [
  'Not quite yet – let’s look at it again.',
  'Good try! Let’s think about it together.',
  'Almost! Mistakes are clues.',
  'That’s okay – every programmer gets things wrong first.',
];

const pickOne = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];
export const praise = (afterRetry = false) => pickOne(afterRetry ? PRAISE_RETRY : PRAISE_RIGHT);
export const encourage = () => pickOne(ENCOURAGE);
