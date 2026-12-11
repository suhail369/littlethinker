import type { Direction, RobotCommand, RobotLevel } from '../content/types';

export interface RobotCard {
  cmd: RobotCommand;
  times: number; // 1 unless the level allows repeats
}

export interface RobotState {
  x: number;
  y: number;
  dir: Direction;
  picked: number[]; // indexes of picked items
}

export type RobotEvent =
  | { kind: 'move'; state: RobotState; card: number }
  | { kind: 'turn'; state: RobotState; card: number }
  | { kind: 'pick'; state: RobotState; card: number; item: number }
  | { kind: 'bump'; state: RobotState; card: number; reason: 'wall' | 'edge' }
  | { kind: 'nothing-to-pick'; state: RobotState; card: number };

export interface RobotResult {
  events: RobotEvent[];
  final: RobotState;
  success: boolean;
  /** Child-friendly explanation of what happened. */
  message: string;
}

const DELTA: Record<Direction, [number, number]> = { N: [0, -1], E: [1, 0], S: [0, 1], W: [-1, 0] };
const RIGHT_OF: Record<Direction, Direction> = { N: 'E', E: 'S', S: 'W', W: 'N' };
const LEFT_OF: Record<Direction, Direction> = { N: 'W', W: 'S', S: 'E', E: 'N' };

export const DIR_ARROW: Record<Direction, string> = { N: '⬆️', E: '➡️', S: '⬇️', W: '⬅️' };
export const DIR_DEG: Record<Direction, number> = { N: 0, E: 90, S: 180, W: 270 };

export const COMMAND_LABEL: Record<RobotCommand, string> = {
  forward: 'Move forward',
  back: 'Move back',
  left: 'Turn left',
  right: 'Turn right',
  pick: 'Pick up',
};
export const COMMAND_ICON: Record<RobotCommand, string> = {
  forward: '⬆️',
  back: '⬇️',
  left: '↩️',
  right: '↪️',
  pick: '✋',
};
export const COMMAND_PY: Record<RobotCommand, string> = {
  forward: 'move_forward()',
  back: 'move_back()',
  left: 'turn_left()',
  right: 'turn_right()',
  pick: 'pick_up()',
};

function isWall(level: RobotLevel, x: number, y: number) {
  return (level.walls ?? []).some((w) => w.x === x && w.y === y);
}

/** Runs the cards on the level. Stops at the first bump. */
export function runRobot(level: RobotLevel, cards: RobotCard[]): RobotResult {
  let s: RobotState = { ...level.start, picked: [] };
  const events: RobotEvent[] = [];
  const items = level.items ?? [];

  for (let c = 0; c < cards.length; c++) {
    const { cmd, times } = cards[c];
    for (let t = 0; t < Math.max(1, times); t++) {
      if (cmd === 'left' || cmd === 'right') {
        s = { ...s, dir: cmd === 'left' ? LEFT_OF[s.dir] : RIGHT_OF[s.dir] };
        events.push({ kind: 'turn', state: s, card: c });
        continue;
      }
      if (cmd === 'pick') {
        const idx = items.findIndex((it, i) => it.x === s.x && it.y === s.y && !s.picked.includes(i));
        if (idx === -1) {
          events.push({ kind: 'nothing-to-pick', state: s, card: c });
        } else {
          s = { ...s, picked: [...s.picked, idx] };
          events.push({ kind: 'pick', state: s, card: c, item: idx });
        }
        continue;
      }
      const [dx, dy] = DELTA[s.dir];
      const sign = cmd === 'forward' ? 1 : -1;
      const nx = s.x + dx * sign;
      const ny = s.y + dy * sign;
      if (nx < 0 || ny < 0 || nx >= level.cols || ny >= level.rows) {
        events.push({ kind: 'bump', state: s, card: c, reason: 'edge' });
        return finish(level, events, s, true);
      }
      if (isWall(level, nx, ny)) {
        events.push({ kind: 'bump', state: s, card: c, reason: 'wall' });
        return finish(level, events, s, true);
      }
      s = { ...s, x: nx, y: ny };
      events.push({ kind: 'move', state: s, card: c });
    }
  }
  return finish(level, events, s, false);
}

function finish(level: RobotLevel, events: RobotEvent[], s: RobotState, bumped: boolean): RobotResult {
  const items = level.items ?? [];
  const allPicked = s.picked.length === items.length;
  const onGoal = s.x === level.goal.x && s.y === level.goal.y;
  if (bumped) {
    const last = events[events.length - 1];
    const reason = last.kind === 'bump' && last.reason === 'wall' ? 'a wall 🧱' : 'the edge of the board';
    return {
      events,
      final: s,
      success: false,
      message: `Oops! Card ${last.card + 1} made Beep bump into ${reason}. Find that card and fix it!`,
    };
  }
  if (onGoal && allPicked) {
    return { events, final: s, success: true, message: 'You did it! Beep followed your instructions perfectly! 🎉' };
  }
  if (onGoal && !allPicked) {
    return {
      events,
      final: s,
      success: false,
      message: `Beep reached the goal but forgot to pick up ${items.length - s.picked.length === 1 ? 'something' : 'some things'}. Stand on it and use “Pick up”.`,
    };
  }
  const wasted = events.some((e) => e.kind === 'nothing-to-pick');
  return {
    events,
    final: s,
    success: false,
    message: wasted
      ? 'Beep tried to pick something up where there was nothing. Check where the “Pick up” card is.'
      : 'Beep stopped before reaching the goal. Look at where Beep ended up – what is missing?',
  };
}

/** Number of cards in the shortest solution (BFS). Returns -1 if unsolvable. Used by tests and hints. */
export function shortestSolution(level: RobotLevel, limit = 40): RobotCard[] | null {
  const items = level.items ?? [];
  type Node = { s: RobotState; path: RobotCard[] };
  const key = (s: RobotState) => `${s.x},${s.y},${s.dir},${[...s.picked].sort().join('.')}`;
  const seen = new Set<string>();
  const start: RobotState = { ...level.start, picked: [] };
  let frontier: Node[] = [{ s: start, path: [] }];
  seen.add(key(start));
  for (let depth = 0; depth < limit && frontier.length; depth++) {
    const next: Node[] = [];
    for (const node of frontier) {
      for (const cmd of level.commands) {
        const res = runRobot(level, [...node.path, { cmd, times: 1 }]);
        const last = res.events[res.events.length - 1];
        if (!last || last.kind === 'bump' || last.kind === 'nothing-to-pick') continue;
        const k = key(res.final);
        if (seen.has(k)) continue;
        seen.add(k);
        const path = [...node.path, { cmd, times: 1 }];
        if (res.success && res.final.picked.length === items.length) return path;
        next.push({ s: res.final, path });
      }
    }
    frontier = next;
  }
  return null;
}

/** Merges consecutive identical cards into repeat cards (for levels that allow repeats). */
export function compress(cards: RobotCard[]): RobotCard[] {
  const out: RobotCard[] = [];
  for (const c of cards) {
    const prev = out[out.length - 1];
    if (prev && prev.cmd === c.cmd) prev.times += c.times;
    else out.push({ ...c });
  }
  return out;
}
