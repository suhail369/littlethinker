import { useEffect, useMemo, useState } from 'react';
import type { SudokuData } from '../../content/types';
import { Button, Feedback, cx } from '../ui';

/** Interactive sudoku (4×4, 6×6, 9×9). Conflicts are highlighted gently. */
export function SudokuBoard({ data, onCheck, revealed, onRevealCell }: { data: SudokuData; onCheck: (solved: boolean) => void; revealed: boolean; onRevealCell: () => void }) {
  const n = data.size;
  const [grid, setGrid] = useState<number[][]>(() => data.givens.map((r) => [...r]));
  const [sel, setSel] = useState<[number, number] | null>(null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (revealed) setGrid(data.solution.map((r) => [...r]));
  }, [revealed, data]);

  const conflicts = useMemo(() => {
    const bad = new Set<string>();
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) {
        const v = grid[r][c];
        if (!v) continue;
        for (let k = 0; k < n; k++) {
          if (k !== c && grid[r][k] === v) bad.add(`${r},${c}`);
          if (k !== r && grid[k][c] === v) bad.add(`${r},${c}`);
        }
        const br = Math.floor(r / data.boxH) * data.boxH;
        const bc = Math.floor(c / data.boxW) * data.boxW;
        for (let rr = br; rr < br + data.boxH; rr++)
          for (let cc = bc; cc < bc + data.boxW; cc++) if ((rr !== r || cc !== c) && grid[rr][cc] === v) bad.add(`${r},${c}`);
      }
    return bad;
  }, [grid, n, data.boxH, data.boxW]);

  const set = (v: number) => {
    if (!sel || revealed) return;
    const [r, c] = sel;
    if (data.givens[r][c]) return;
    setGrid((g) => g.map((row, i) => (i === r ? row.map((x, j) => (j === c ? v : x)) : row)));
    setMsg('');
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!sel) return;
      const d = Number(e.key);
      if (d >= 1 && d <= n) set(d);
      else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') set(0);
      else if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        const [r, c] = sel;
        const nr = e.key === 'ArrowUp' ? r - 1 : e.key === 'ArrowDown' ? r + 1 : r;
        const nc = e.key === 'ArrowLeft' ? c - 1 : e.key === 'ArrowRight' ? c + 1 : c;
        if (nr >= 0 && nr < n && nc >= 0 && nc < n) setSel([nr, nc]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const check = () => {
    const full = grid.every((row) => row.every((v) => v > 0));
    const right = grid.every((row, r) => row.every((v, c) => v === data.solution[r][c]));
    if (!full) setMsg(`Not finished yet – ${grid.flat().filter((v) => !v).length} empty squares left. You can check again any time.`);
    else if (!right) setMsg('Every square is full, but some numbers clash. Look for the red ones!');
    onCheck(full && right);
  };

  const revealOne = () => {
    const empty: [number, number][] = [];
    grid.forEach((row, r) => row.forEach((v, c) => v !== data.solution[r][c] && empty.push([r, c])));
    if (!empty.length) return;
    const [r, c] = empty[0];
    setGrid((g) => g.map((row, i) => (i === r ? row.map((x, j) => (j === c ? data.solution[r][c] : x)) : row)));
    setSel([r, c]);
    onRevealCell();
  };

  const cellSize = n === 9 ? 'h-9 w-9 text-lg sm:h-11 sm:w-11 sm:text-xl' : n === 6 ? 'h-11 w-11 text-xl sm:h-14 sm:w-14 sm:text-2xl' : 'h-14 w-14 text-2xl sm:h-16 sm:w-16 sm:text-3xl';

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="inline-grid rounded-xl border-4 border-ink bg-ink" style={{ gridTemplateColumns: `repeat(${n}, auto)` }} role="grid" aria-label={`${n} by ${n} sudoku`}>
        {grid.map((row, r) =>
          row.map((v, c) => {
            const given = !!data.givens[r][c];
            const isSel = sel?.[0] === r && sel?.[1] === c;
            const related = sel && (sel[0] === r || sel[1] === c);
            return (
              <button
                key={`${r}-${c}`}
                role="gridcell"
                onClick={() => setSel([r, c])}
                aria-label={`Row ${r + 1} column ${c + 1}: ${v || 'empty'}${given ? ' (given)' : ''}`}
                className={cx(
                  'flex items-center justify-center font-black',
                  cellSize,
                  isSel ? 'bg-amber-200' : related ? 'bg-brand-50' : 'bg-white',
                  given ? 'text-ink' : 'text-brand-600',
                  conflicts.has(`${r},${c}`) && !given && 'text-rose-500',
                  c % data.boxW === data.boxW - 1 && c !== n - 1 ? 'mr-[3px]' : 'mr-px',
                  r % data.boxH === data.boxH - 1 && r !== n - 1 ? 'mb-[3px]' : 'mb-px',
                )}
              >
                {v || ''}
              </button>
            );
          }),
        )}
      </div>
      <div className="flex flex-wrap justify-center gap-2" aria-label="Number pad">
        {Array.from({ length: n }, (_, i) => (
          <Button key={i} variant="secondary" size="sm" className="h-11 w-11 text-xl" onClick={() => set(i + 1)} disabled={!sel || revealed}>
            {i + 1}
          </Button>
        ))}
        <Button variant="ghost" size="sm" className="h-11" onClick={() => set(0)} disabled={!sel || revealed}>
          ⌫ Clear
        </Button>
      </div>
      {!revealed && (
        <div className="flex flex-wrap gap-2">
          <Button size="lg" onClick={check}>Check my sudoku</Button>
          <Button variant="soft" onClick={revealOne}>🔦 Fill one square for me</Button>
        </div>
      )}
      {msg && <Feedback kind="try">{msg}</Feedback>}
    </div>
  );
}
