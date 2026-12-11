import { useRef, useState } from 'react';
import { Button, Card, Feedback } from '../../components/ui';
import { CloudCard } from '../../cloud/CloudCard';
import { CHARACTERS } from '../../engine/rewards';
import { useStore } from '../../store/StoreProvider';
import { STORAGE_KEY, type ProfileId } from '../../store/state';

export default function Settings() {
  const { state, updateProfile, resetProfile, setPin, importData } = useStore();
  const [pin, setPinInput] = useState('');
  const [msg, setMsg] = useState('');
  const [confirmReset, setConfirmReset] = useState<ProfileId | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const exportData = () => {
    const blob = new Blob([localStorage.getItem(STORAGE_KEY) ?? JSON.stringify(state)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `little-thinkers-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="max-w-3xl space-y-5">
      <h1 className="text-3xl font-black">⚙️ Settings</h1>
      {msg && <Feedback kind="good">{msg}</Feedback>}
      <CloudCard />
      {(['p1', 'p2'] as ProfileId[]).map((id) => {
        const p = state.profiles[id];
        return (
          <Card key={id} className="space-y-3">
            <h2 className="text-xl font-black">Learner {id === 'p1' ? 1 : 2}</h2>
            <div className="flex flex-wrap gap-4">
              <label className="flex flex-col text-sm font-bold">
                Nickname (no real name needed)
                <input value={p.nickname} maxLength={20} onChange={(e) => updateProfile(id, { nickname: e.target.value || 'Thinker' })} className="mt-1 rounded-xl border-2 border-brand-200 px-3 py-2 text-base" />
              </label>
              <label className="flex flex-col text-sm font-bold">
                Age
                <input type="number" min={5} max={16} value={p.age} onChange={(e) => updateProfile(id, { age: Number(e.target.value) || p.age })} className="mt-1 w-24 rounded-xl border-2 border-brand-200 px-3 py-2 text-base" />
              </label>
              <label className="flex flex-col text-sm font-bold">
                Robot
                <select value={p.avatar} onChange={(e) => updateProfile(id, { avatar: e.target.value })} className="mt-1 rounded-xl border-2 border-brand-200 px-3 py-2 text-base">
                  {CHARACTERS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
            </div>
            <label className="flex items-start gap-2">
              <input type="checkbox" className="mt-1 h-5 w-5" checked={p.unlockAll} onChange={(e) => updateProfile(id, { unlockAll: e.target.checked })} />
              <span><strong>Unlock all lessons</strong> for this learner. Normally each lesson opens only after the previous one is completed through its activities. Use this if you are teaching a lesson out of order.</span>
            </label>
            {confirmReset === id ? (
              <div className="rounded-2xl bg-rose-50 p-3">
                <p className="font-bold text-rose-800">This permanently deletes all of {p.nickname}’s progress, stars and badges on this device. It cannot be undone.</p>
                <div className="mt-2 flex gap-2">
                  <Button variant="danger" onClick={() => { resetProfile(id); setConfirmReset(null); setMsg(`${p.nickname}’s progress was reset.`); }}>Yes, reset</Button>
                  <Button variant="secondary" onClick={() => setConfirmReset(null)}>Cancel</Button>
                </div>
              </div>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => setConfirmReset(id)}>Reset progress…</Button>
            )}
          </Card>
        );
      })}
      <Card className="space-y-3">
        <h2 className="text-xl font-black">🔒 Parent PIN</h2>
        <p className="text-ink-soft">Optional. Keeps reports and settings away from curious fingers. It is stored only on this device.</p>
        <div className="flex flex-wrap items-center gap-2">
          <input value={pin} onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" placeholder="4–6 digits" aria-label="New PIN" className="w-36 rounded-xl border-2 border-brand-200 px-3 py-2" />
          <Button disabled={pin.length < 4} onClick={() => { setPin(pin); setPinInput(''); setMsg('PIN saved.'); }}>Save PIN</Button>
          {state.parent.pin && <Button variant="ghost" onClick={() => { setPin(null); setMsg('PIN removed.'); }}>Remove PIN</Button>}
        </div>
      </Card>
      <Card className="space-y-3">
        <h2 className="text-xl font-black">💾 Backup</h2>
        <p className="text-ink-soft">Download a copy of all progress as a file – useful as an extra backup or to move progress without cloud save.</p>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={exportData}>⬇ Download backup</Button>
          <Button variant="secondary" onClick={() => fileRef.current?.click()}>⬆ Restore from backup</Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              setMsg(importData(await f.text()) ? 'Backup restored.' : 'That file is not a Little Thinkers backup.');
            }}
          />
        </div>
      </Card>
    </div>
  );
}
