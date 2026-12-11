/**
 * MAZES – "perfect" mazes (exactly one route between any two squares) carved with a
 * recursive backtracker that only uses the given rng.
 * Easy: 5×5, walk step by step.  Medium: 6×6, plan the whole program first.
 * Hard: 8×8, plan the whole program first (longer route).
 */
import type { Difficulty, MazeData, PuzzleGenerator, Rng } from '../types';
import { finish, maybeExplain, pick } from './helpers';

type Cell = { n: boolean; e: boolean; s: boolean; w: boolean };
type Point = { x: number; y: number };

const DIRS = [
  { key: 'n', opp: 's', dx: 0, dy: -1, arrow: '⬆️', word: 'up' },
  { key: 'e', opp: 'w', dx: 1, dy: 0, arrow: '➡️', word: 'right' },
  { key: 's', opp: 'n', dx: 0, dy: 1, arrow: '⬇️', word: 'down' },
  { key: 'w', opp: 'e', dx: -1, dy: 0, arrow: '⬅️', word: 'left' },
] as const;

/** Carve a perfect maze with an explicit-stack recursive backtracker. */
export function carveMaze(cols: number, rows: number, rng: Rng): Cell[][] {
  const open: Cell[][] = Array.from({ length: rows }, () => Array.from({ length: cols }, () => ({ n: false, e: false, s: false, w: false })));
  const seen = Array.from({ length: rows }, () => new Array<boolean>(cols).fill(false));
  const start = { x: Math.floor(rng() * cols), y: Math.floor(rng() * rows) };
  const stack: Point[] = [start];
  seen[start.y][start.x] = true;
  while (stack.length) {
    const cur = stack[stack.length - 1];
    const options = DIRS.filter((d) => {
      const nx = cur.x + d.dx;
      const ny = cur.y + d.dy;
      return nx >= 0 && ny >= 0 && nx < cols && ny < rows && !seen[ny][nx];
    });
    if (!options.length) {
      stack.pop();
      continue;
    }
    const d = options[Math.floor(rng() * options.length)];
    const next = { x: cur.x + d.dx, y: cur.y + d.dy };
    open[cur.y][cur.x][d.key] = true;
    open[next.y][next.x][d.opp] = true;
    seen[next.y][next.x] = true;
    stack.push(next);
  }
  return open;
}

/** Shortest route as a list of direction indexes (into DIRS), found with BFS. */
export function solveMaze(open: Cell[][], start: Point, goal: Point): number[] | null {
  const rows = open.length;
  const cols = open[0].length;
  const prev = new Map<string, { from: string; dir: number }>();
  const key = (p: Point) => `${p.x},${p.y}`;
  const queue: Point[] = [start];
  const seen = new Set([key(start)]);
  while (queue.length) {
    const cur = queue.shift()!;
    if (cur.x === goal.x && cur.y === goal.y) break;
    DIRS.forEach((d, i) => {
      if (!open[cur.y][cur.x][d.key]) return;
      const nx = cur.x + d.dx;
      const ny = cur.y + d.dy;
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) return;
      const k = `${nx},${ny}`;
      if (seen.has(k)) return;
      seen.add(k);
      prev.set(k, { from: key(cur), dir: i });
      queue.push({ x: nx, y: ny });
    });
  }
  if (!seen.has(key(goal))) return null;
  const path: number[] = [];
  let k = key(goal);
  while (k !== key(start)) {
    const step = prev.get(k)!;
    path.unshift(step.dir);
    k = step.from;
  }
  return path;
}

/** "➡️ ➡️ ⬇️" grouped as "➡️×2, ⬇️×1". */
function grouped(path: number[]): string {
  const parts: string[] = [];
  let i = 0;
  while (i < path.length) {
    let j = i;
    while (j < path.length && path[j] === path[i]) j++;
    parts.push(`${DIRS[path[i]].arrow}×${j - i}`);
    i = j;
  }
  return parts.join(', ');
}

const CORNER_NAME = (p: Point, cols: number, rows: number) =>
  `${p.y === 0 ? 'top' : p.y === rows - 1 ? 'bottom' : 'middle'}-${p.x === 0 ? 'left' : p.x === cols - 1 ? 'right' : 'middle'}`;

const SETTINGS: Record<Difficulty, { size: number; mode: MazeData['mode']; minPath: number; maxPath: number }> = {
  1: { size: 5, mode: 'walk', minPath: 10, maxPath: 16 },
  2: { size: 6, mode: 'program', minPath: 12, maxPath: 22 },
  3: { size: 8, mode: 'program', minPath: 18, maxPath: 34 },
};

const STORIES = [
  'Beep 🤖 wants to reach the finish flag 🏁.',
  'Beep 🤖 smells cookies at the 🏁 flag. Yum!',
  'Beep’s battery is low! 🔋 The charger is at the 🏁 flag.',
  'Beep 🤖 is playing hide-and-seek. Their friend is hiding by the 🏁 flag.',
  'The treasure 💎 is buried at the 🏁 flag. Help Beep 🤖 find it!',
  'Beep 🤖 has a birthday party at the 🏁 flag. Don’t be late!',
];

const EXPLAIN = [
  'How did you find the way? Did you start from Beep or from the flag?',
  'What do you do when you reach a dead end? Explain your trick.',
  'Explain why planning ALL the moves before pressing Go is harder than walking one step at a time.',
];

export const maze: PuzzleGenerator = (difficulty: Difficulty, rng: Rng) => {
  const s = SETTINGS[difficulty];
  const cols = s.size;
  const rows = s.size;
  const corners: [Point, Point][] = [
    [{ x: 0, y: 0 }, { x: cols - 1, y: rows - 1 }],
    [{ x: cols - 1, y: 0 }, { x: 0, y: rows - 1 }],
    [{ x: 0, y: rows - 1 }, { x: cols - 1, y: 0 }],
    [{ x: cols - 1, y: rows - 1 }, { x: 0, y: 0 }],
  ];
  // Mostly the classic top-left ➜ bottom-right, sometimes another corner.
  const [start, goal] = rng() < 0.5 ? corners[0] : pick(rng, corners);

  // Try a few mazes and keep one whose route length suits the level.
  let open = carveMaze(cols, rows, rng);
  let path = solveMaze(open, start, goal)!;
  for (let tries = 0; tries < 12 && (path.length < s.minPath || path.length > s.maxPath); tries++) {
    open = carveMaze(cols, rows, rng);
    path = solveMaze(open, start, goal)!;
  }

  const data: MazeData = { cols, rows, open, start, goal, mode: s.mode };
  const first = DIRS[path[0]];
  const startName = CORNER_NAME(start, cols, rows);
  const goalName = CORNER_NAME(goal, cols, rows);
  const howTo =
    s.mode === 'walk'
      ? 'Use the arrow buttons to walk through the maze one step at a time.'
      : 'Plan your WHOLE route with arrow commands first, then press Go and watch Beep follow your program!';
  const third = path.slice(0, Math.max(2, Math.floor(path.length / 3)));

  return finish({
    category: 'maze',
    difficulty,
    title: s.mode === 'walk' ? pick(rng, ['Maze Walk', 'Find the Way', 'Amazing Maze']) : pick(rng, ['Program the Maze', 'Plan the Route', 'Maze Programmer']),
    prompt: `${pick(rng, STORIES)} Beep starts in the ${startName} corner and the 🏁 is in the ${goalName} corner. ${howTo}`,
    picture: '🤖 ➜ 🏁',
    kind: 'maze',
    maze: data,
    hints: [
      s.mode === 'walk'
        ? 'Trace the path with your finger first. If you hit a dead end, go back to the last place where you had a choice.'
        : 'Before you add any commands, trace the whole route with your finger. Try starting at the 🏁 and working BACKWARDS to Beep!',
      `Your first move is ${first.arrow} ${first.word}. The shortest route takes ${path.length} moves in total.`,
      `The route starts like this: ${third.map((i) => DIRS[i].arrow).join(' ')} … can you finish it?`,
    ],
    explanation:
      `The shortest route is ${path.length} moves: ${path.map((i) => DIRS[i].arrow).join(' ')} ` +
      `(that is ${grouped(path)}). In this maze there is only ONE route that never goes back on itself, so careful tracing always finds it. ` +
      (s.mode === 'program' ? 'Planning every move before you start is exactly what programmers do when they write an algorithm! 🧠' : 'Great walking! 🎉'),
    explainPrompt: maybeExplain(rng, EXPLAIN),
  });
};
