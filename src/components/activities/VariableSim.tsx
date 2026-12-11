import { useEffect, useState } from 'react';
import type { VarValue, VariableTask } from '../../content/types';
import { useStore } from '../../store/StoreProvider';
import { Button, CodeBlock, Feedback, cx } from '../ui';

const py = (v: VarValue) => (typeof v === 'number' ? String(v) : JSON.stringify(v));
const parseValue = (raw: string): VarValue => {
  const t = raw.trim();
  if (t !== '' && /^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  return t.replace(/^["']|["']$/g, '');
};
const validName = (n: string) => /^[a-z_][a-z0-9_]*$/.test(n);

/** Variable box simulator: create, name, fill, change and read boxes. */
export function VariableSim({ task, onSolved }: { task: VariableTask; onSolved: () => void }) {
  const { recordAnswer } = useStore();
  const [boxes, setBoxes] = useState<{ name: string; value: VarValue }[]>(task.start ?? []);
  const [code, setCode] = useState<string[]>((task.start ?? []).map((b) => `${b.name} = ${py(b.value)}`));
  const [newName, setNewName] = useState('');
  const [newValue, setNewValue] = useState('');
  const [error, setError] = useState('');
  const [peek, setPeek] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [solved, setSolved] = useState(false);
  const [changes, setChanges] = useState(0);

  useEffect(() => {
    if (solved || changes === 0) return;
    const ok = task.goal.every((g) => boxes.some((b) => b.name === g.name && b.value === g.value));
    if (ok) {
      setSolved(true);
      recordAnswer(task.id, 'variables', true, { attempt: 1 });
      onSolved();
    }
  }, [boxes, changes, solved, task, onSolved, recordAnswer]);

  const setBox = (name: string, value: VarValue, line: string) => {
    setBoxes((bs) => (bs.some((b) => b.name === name) ? bs.map((b) => (b.name === name ? { ...b, value } : b)) : [...bs, { name, value }]));
    setCode((c) => [...c, line]);
    setChanges((n) => n + 1);
  };

  const create = () => {
    const name = newName.trim().toLowerCase().replace(/\s+/g, '_');
    if (!name) return setError('Give your box a name first.');
    if (!validName(name)) return setError('Box names use small letters, numbers and _ (no spaces), and can’t start with a number. Try “my_score”.');
    if (newValue.trim() === '') return setError('What do you want to put inside the box?');
    const value = parseValue(newValue);
    setError('');
    setBox(name, value, `${name} = ${py(value)}`);
    setNewName('');
    setNewValue('');
  };

  return (
    <div className="space-y-5">
      <p className="text-lg font-bold">🎯 {task.instruction}</p>

      <div className="flex min-h-40 flex-wrap items-end gap-4 rounded-3xl bg-gradient-to-b from-emerald-50 to-white p-4 ring-1 ring-emerald-100">
        {boxes.length === 0 && <p className="self-center text-ink-soft">No boxes yet. Make one below! 👇</p>}
        {boxes.map((b) => (
          <div key={b.name} className="flex w-40 flex-col items-center gap-2 animate-pop">
            <div className="relative w-full">
              {peek === b.name && (
                <div className="absolute -top-12 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-xl bg-ink px-3 py-1.5 text-sm font-bold text-white shadow">
                  print({b.name}) → {String(b.value)}
                </div>
              )}
              <div className="rounded-t-2xl bg-amber-300 px-2 py-1 text-center text-lg font-black text-amber-900 shadow-inner">
                {typeof b.value === 'number' ? b.value : `"${b.value}"`}
              </div>
              <div className="rounded-b-2xl bg-amber-500 px-2 py-3 text-center shadow-md">
                <span className="rounded-lg bg-white px-2 py-0.5 text-sm font-black text-ink">{b.name}</span>
              </div>
            </div>
            {editing === b.name ? (
              <form
                className="flex w-full gap-1"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (editValue.trim() === '') return;
                  const v = parseValue(editValue);
                  setBox(b.name, v, `${b.name} = ${py(v)}`);
                  setEditing(null);
                }}
              >
                <input autoFocus value={editValue} onChange={(e) => setEditValue(e.target.value)} aria-label={`New value for ${b.name}`} className="w-full min-w-0 rounded-lg border-2 border-brand-200 px-2 py-1 font-bold" />
                <Button size="sm" type="submit">OK</Button>
              </form>
            ) : (
              <div className="flex flex-wrap justify-center gap-1">
                {typeof b.value === 'number' && (
                  <>
                    <Button size="sm" variant="soft" aria-label={`Add 1 to ${b.name}`} onClick={() => setBox(b.name, (b.value as number) + 1, `${b.name} = ${b.name} + 1`)}>+1</Button>
                    <Button size="sm" variant="soft" aria-label={`Take 1 from ${b.name}`} onClick={() => setBox(b.name, (b.value as number) - 1, `${b.name} = ${b.name} - 1`)}>−1</Button>
                  </>
                )}
                <Button size="sm" variant="soft" onClick={() => { setEditing(b.name); setEditValue(String(b.value)); }}>Change</Button>
                <Button
                  size="sm"
                  variant="soft"
                  onClick={() => {
                    setPeek(b.name);
                    setCode((c) => [...c, `print(${b.name})`]);
                    setTimeout(() => setPeek((p) => (p === b.name ? null : p)), 2200);
                  }}
                >
                  👀 Look
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>

      <form
        className="flex flex-wrap items-end gap-3 rounded-2xl bg-white p-4 ring-1 ring-brand-100"
        onSubmit={(e) => {
          e.preventDefault();
          create();
        }}
      >
        <label className="flex flex-col text-sm font-bold">
          Box name
          <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g. apples" className="mt-1 w-40 rounded-xl border-2 border-brand-200 px-3 py-2 text-base font-semibold" />
        </label>
        <span className="pb-2 text-2xl font-black text-ink-soft">=</span>
        <label className="flex flex-col text-sm font-bold">
          What goes inside
          <input value={newValue} onChange={(e) => setNewValue(e.target.value)} placeholder="e.g. 5 or Sam" className="mt-1 w-40 rounded-xl border-2 border-brand-200 px-3 py-2 text-base font-semibold" />
        </label>
        <Button type="submit">📦 Make box</Button>
        {error && <p className="w-full text-sm font-bold text-rose-600">{error}</p>}
      </form>

      {code.length > 0 && (
        <div>
          <p className="mb-1 text-sm font-bold uppercase tracking-wide text-ink-soft">The same thing in Python</p>
          <CodeBlock code={code.slice(-8).join('\n')} />
        </div>
      )}

      {solved ? (
        <Feedback kind="good">{task.success}</Feedback>
      ) : (
        changes >= 3 && (
          <Feedback kind="hint">
            <strong>Hint:</strong> {task.hint}
          </Feedback>
        )
      )}
      <div className={cx(solved && 'hidden')}>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setBoxes(task.start ?? []);
            setCode((task.start ?? []).map((b) => `${b.name} = ${py(b.value)}`));
          }}
        >
          ↺ Start again
        </Button>
      </div>
    </div>
  );
}
