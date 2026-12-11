import { useEffect, useState } from 'react';
import { Button, Card, cx } from '../components/ui';
import { cloud, goToSignIn, services, type CloudInfo } from './cloud';

export function useCloud() {
  const [info, setInfo] = useState<CloudInfo>(cloud.info);
  useEffect(() => cloud.subscribe(setInfo), []);
  return info;
}

const LABEL: Record<CloudInfo['status'], { text: string; dot: string }> = {
  off: { text: 'Not set up', dot: 'bg-slate-300' },
  loading: { text: 'Checking…', dot: 'bg-slate-300' },
  'signed-out': { text: 'Saved on this device only', dot: 'bg-amber-400' },
  syncing: { text: 'Saving…', dot: 'bg-sky-400 animate-pulse' },
  synced: { text: 'Saved online', dot: 'bg-emerald-500' },
  offline: { text: 'Offline – will save when back online', dot: 'bg-amber-400' },
  error: { text: 'Problem saving online', dot: 'bg-rose-500' },
};

export function CloudCard() {
  const info = useCloud();
  const l = LABEL[info.status];
  return (
    <Card className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-black">☁️ Cloud save</h2>
        <span className="flex items-center gap-2 rounded-full bg-slate-50 px-3 py-1 text-sm font-bold">
          <span className={cx('h-2.5 w-2.5 rounded-full', l.dot)} aria-hidden /> {l.text}
        </span>
      </div>
      {info.status === 'off' ? (
        <p className="text-ink-soft">
          Online saving isn’t set up for this copy yet. A grown-up can connect a free Firebase project – the README’s “Cloud save” section explains how, step by step.
        </p>
      ) : info.email ? (
        <>
          <p>
            Signed in as <strong>{info.email}</strong>. Both children’s progress is saved to this account automatically and appears on every device where you sign in.
            {info.lastSynced && <span className="text-ink-soft"> Last saved {new Date(info.lastSynced).toLocaleTimeString()}.</span>}
          </p>
          {info.message && <p className="rounded-2xl bg-rose-50 p-3 text-sm font-bold text-rose-800">{info.message}</p>}
          <p className="text-sm text-ink-soft">
            If two devices are used at the same time, each child keeps whichever copy they used most recently. Only nicknames, ages and learning progress are stored – no real names.
          </p>
          <Button variant="secondary" size="sm" onClick={() => services()?.then((s) => s.logOut())}>
            Sign out on this device
          </Button>
        </>
      ) : (
        <>
          <p className="text-ink-soft">
            Progress is saved in this browser only. Sign in with a grown-up’s Google account to keep it safe online and use it on other devices. Children never need to sign in.
          </p>
          {info.message && <p className="rounded-2xl bg-rose-50 p-3 text-sm font-bold text-rose-800">{info.message}</p>}
          <Button onClick={goToSignIn} disabled={info.status === 'loading'}>
            Sign in with Google
          </Button>
        </>
      )}
    </Card>
  );
}
