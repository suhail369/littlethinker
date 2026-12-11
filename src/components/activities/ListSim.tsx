import { useEffect, useState } from 'react';
import type { ListOp, ListTask } from '../../content/types';
import { useStore } from '../../store/StoreProvider';
import { Button, CodeBlock, Feedback, cx } from '../ui';

const q = (s: string) => JSON.stringify(s);
const OP_LABEL: Record<ListOp, string> = {
  append: '➕ Add to end',
  insert: '📍 Put at a position',
  remove: '🗑 Remove an item',
  change: '✏️ Change an item',
  pop: '⏏️ Take the last one',
  find: '🔎 Find an item',
};

/** List simulator: add, insert, remove, change, pop and find items – with index labels from 0. */
export function ListSim({ task, onSolved }: { task: ListTask; onSolved: () => void }) {
  const { recordAnswer } = useStore();
  const [items, setItems] = useState<string[]>(task.start);
  const [mode, setMode] = useState<ListOp>(task.ops[0]);
  const [pos, setPos] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [log, setLog] = useState<string[]>([`${task.listName} = [${task.start.map(q).join(', ')}]`]);
  const [solved, setSolved] = useState(false);
  const [found, setFound] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [note, setNote] = useState('');
  const name = task.listName;

  useEffect(() => {
    if (solved || moves === 0 || task.findItem) return;
    if (items.length === task.goal.length && items.every((x, i) => x === task.goal[i])) {
      setSolved(true);
      recordAnswer(task.id, 'lists', true, { attempt: 1, silent: true });
      onSolved();
    }
  }, [items, moves, solved, task, onSolved, recordAnswer]);

  const apply = (next: string[], line: string, msg = '') => {
    setItems(next);
    setLog((l) => [...l, line]);
    setMoves((m) => m + 1);
    setSelected(null);
    setNote(msg);
  };

  const tapItem = (i: number) => {
    if (solved) return;
    if (mode === 'remove') apply(items.filter((_, k) => k !== i), `${name}.remove(${q(items[i])})`);
    else if (mode === 'change') setSelected(i);
    else if (mode === 'find') {
      setLog((l) => [...l, `${name}.index(${q(items[i])})   # → ${i}`]);
      if (task.findItem && items[i] === task.findItem) {
        setFound(i);
        setSolved(true);
        recordAnswer(task.id, 'indexes', true, { attempt: 1 });
        onSolved();
      } else {
        setNote(`That’s ${items[i]} at index ${i}. Keep looking for ${task.findItem}!`);
        recordAnswer(task.id, 'indexes', false, { attempt: 1, silent: true });
      }
    }
  };

  const usePalette = (item: string) => {
    if (solved) return;
    if (mode === 'append') apply([...items, item], `${name}.append(${q(item)})`);
    else if (mode === 'insert') {
      const p = Math.min(pos, items.length);
      apply([...items.slice(0, p), item, ...items.slice(p)], `${name}.insert(${p}, ${q(item)})`);
    } else if (mode === 'change' && selected !== null) {
      apply(items.map((x, k) => (k === selected ? item : x)), `${name}[${selected}] = ${q(item)}`);
    }
  };

  const showPalette = mode === 'append' || mode === 'insert' || (mode === 'change' && selected !== null);

  return (
    <div className="space-y-4">
      <p className="text-lg font-bold">🎯 {task.instruction}</p>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="List actions">
        {task.ops.map((op) => (
          <Button key={op} size="sm" variant={mode === op ? 'primary' : 'secondary'} onClick={() => { setMode(op); setSelected(null); setNote(''); }} role="tab" aria-selected={mode === op}>
            {OP_LABEL[op]}
          </Button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-3xl bg-teal-50 p-4 ring-1 ring-teal-100">
        <p className="code-font mb-2 font-bold text-teal-800">{name}</p>
        <div className="flex min-h-24 gap-2">
          {items.length === 0 && <p className="self-center text-ink-soft">The list is empty: [ ]</p>}
          {items.map((it, i) => (
            <div key={`${i}-${it}`} className="flex flex-col items-center animate-pop">
              <button
                onClick={() => tapItem(i)}
                disabled={!(mode === 'remove' || mode === 'change' || mode === 'find')}
                aria-label={`Item ${it} at index ${i}`}
                className={cx(
                  'flex h-16 min-w-16 items-center justify-center rounded-2xl bg-white px-3 text-3xl shadow ring-2 transition',
                  selected === i || found === i ? 'ring-amber-400 scale-110' : 'ring-teal-200',
                  (mode === 'remove' || mode === 'change' || mode === 'find') && !solved && 'hover:-translate-y-1 hover:ring-teal-500',
                )}
              >
                {it}
              </button>
              <span className="mt-1 rounded-full bg-teal-600 px-2 text-sm font-black text-white" title="index">
                {i}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs font-bold text-teal-700">The little numbers are the INDEXES (positions). Python starts counting at 0!</p>
      </div>

      {mode === 'insert' && (
        <div className="flex items-center gap-2 font-bold">
          Position:
          {Array.from({ length: items.length + 1 }, (_, i) => (
            <Button key={i} size="sm" variant={pos === i ? 'primary' : 'soft'} onClick={() => setPos(i)}>{i}</Button>
          ))}
        </div>
      )}
      {mode === 'pop' && (
        <Button onClick={() => items.length && apply(items.slice(0, -1), `${name}.pop()   # takes off ${q(items[items.length - 1])}`)} disabled={!items.length || solved}>
          ⏏️ Take the last item off
        </Button>
      )}
      {mode === 'change' && selected === null && <p className="font-bold text-ink-soft">Tap the item you want to change.</p>}
      {mode === 'remove' && <p className="font-bold text-ink-soft">Tap the item you want to remove.</p>}
      {mode === 'find' && <p className="font-bold text-ink-soft">Tap {task.findItem} to find its index.</p>}
      {showPalette && (
        <div>
          <p className="mb-1 text-sm font-bold uppercase tracking-wide text-ink-soft">{mode === 'change' ? `Change index ${selected} to:` : 'Choose an item:'}</p>
          <div className="flex flex-wrap gap-2">
            {task.palette.map((p) => (
              <button key={p} onClick={() => usePalette(p)} disabled={solved} className="h-14 min-w-14 rounded-2xl bg-white px-3 text-2xl shadow ring-2 ring-brand-100 transition hover:-translate-y-0.5 hover:ring-brand-400">
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="mb-1 text-sm font-bold uppercase tracking-wide text-ink-soft">Python code for what you did</p>
        <CodeBlock code={log.slice(-7).join('\n')} />
      </div>
      {note && !solved && <Feedback kind="info">{note}</Feedback>}
      {solved && <Feedback kind="good">{task.findItem && found !== null ? `Yes! ${task.findItem} is at index ${found}. ` : ''}{task.success}</Feedback>}
      {!solved && moves >= 3 && <Feedback kind="hint"><strong>Hint:</strong> {task.hint}</Feedback>}
      {!solved && moves > 0 && (
        <Button variant="ghost" size="sm" onClick={() => { setItems(task.start); setLog([`${name} = [${task.start.map(q).join(', ')}]`]); setMoves(0); setNote(''); }}>
          ↺ Start again
        </Button>
      )}
    </div>
  );
}
