import { useEffect, useRef } from 'react';
import { useStore } from '../store/StoreProvider';
import { migrate } from '../store/state';
import { cloud, services } from './cloud';
import { isEmptyState, mergeStates, toSynced, type SyncedState } from './merge';

const MAX_DOC_CHARS = 900_000; // Firestore documents are limited to 1 MiB.
const WRITE_DELAY = 2000;

/** JSON with sorted keys, so the same progress always gives the same text. */
function stable(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(stable).join(',')}]`;
  if (v && typeof v === 'object') {
    return `{${Object.keys(v)
      .sort()
      .filter((k) => (v as Record<string, unknown>)[k] !== undefined)
      .map((k) => `${JSON.stringify(k)}:${stable((v as Record<string, unknown>)[k])}`)
      .join(',')}}`;
  }
  return JSON.stringify(v);
}

function deviceId() {
  let id = localStorage.getItem('lt-device');
  if (!id) {
    id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem('lt-device', id);
  }
  return id;
}

const errorText = (e: unknown) =>
  !navigator.onLine ? 'You are offline. Progress is safe on this device and will sync when you are back online.' : e instanceof Error ? e.message : String(e);

/** Keeps this device's progress and the family's Firestore copy in step. Renders nothing. */
export function CloudSync() {
  const { state, importData } = useStore();
  const stateRef = useRef(state);
  stateRef.current = state;
  const uid = useRef<string | null>(null);
  const synced = useRef<string | null>(null); // the payload known to be in the cloud
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flushRef = useRef<() => void>(() => {});
  const device = useRef(deviceId());

  useEffect(() => {
    const sp = services();
    if (!sp) return;
    let cancelled = false;
    let unsubAuth: (() => void) | undefined;
    let unsubDoc: (() => void) | undefined;

    sp.then((s) => {
      if (cancelled) return;

      const write = async (json: string) => {
        if (!uid.current) return;
        if (json.length > MAX_DOC_CHARS) {
          cloud.set({ status: 'error', message: 'Progress is too big to save online (over 1 MB). It is still saved on this device.' });
          return;
        }
        cloud.set({ status: 'syncing' });
        try {
          await s.writeFamily(uid.current, { state: json, updatedAt: Date.now(), device: device.current });
          synced.current = json;
          cloud.set({ status: 'synced', lastSynced: Date.now(), message: null });
        } catch (e) {
          cloud.set({ status: navigator.onLine ? 'error' : 'offline', message: errorText(e) });
        }
      };

      const apply = (next: SyncedState) => importData(JSON.stringify({ ...next, active: stateRef.current.active }));

      /** Combines the cloud copy with this device's copy, then makes both match. */
      const reconcile = async (remoteJson: string | null) => {
        const local = toSynced(stateRef.current);
        if (remoteJson === null) return write(stable(local));
        const remote = toSynced(migrate(JSON.parse(remoteJson)));
        const merged = isEmptyState(local) ? remote : mergeStates(local, remote);
        const mergedJson = stable(merged);
        if (mergedJson !== stable(local)) apply(merged);
        if (mergedJson !== remoteJson) return write(mergedJson);
        synced.current = mergedJson;
        cloud.set({ status: 'synced', lastSynced: Date.now(), message: null });
      };

      flushRef.current = () => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = null;
        if (!uid.current || synced.current === null) return;
        const json = stable(toSynced(stateRef.current));
        if (json !== synced.current) void write(json);
      };

      unsubAuth = s.watchUser(async (user) => {
        unsubDoc?.();
        uid.current = null;
        synced.current = null;
        if (!user) {
          cloud.set({ status: 'signed-out', email: null, lastSynced: null, message: null });
          return;
        }
        cloud.set({ status: 'syncing', email: user.email, message: null });
        try {
          const remote = await s.readFamily(user.uid);
          uid.current = user.uid;
          await reconcile(remote?.state ?? null);
          // Live updates from the family's other devices.
          unsubDoc = s.watchFamily(user.uid, (d) => {
            if (!d || d.device === device.current || d.state === synced.current) return;
            reconcile(d.state).catch((e) => cloud.set({ status: 'error', message: errorText(e) }));
          });
        } catch (e) {
          cloud.set({ status: navigator.onLine ? 'error' : 'offline', message: errorText(e) });
        }
      });
    }).catch((e) => cloud.set({ status: 'error', message: errorText(e) }));

    const onHide = () => document.visibilityState === 'hidden' && flushRef.current();
    const onOnline = () => flushRef.current();
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('online', onOnline);
    return () => {
      cancelled = true;
      unsubAuth?.();
      unsubDoc?.();
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('online', onOnline);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Save changes to the cloud a moment after they happen.
  useEffect(() => {
    if (!uid.current || synced.current === null) return;
    if (stable(toSynced(state)) === synced.current) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => flushRef.current(), WRITE_DELAY);
  }, [state]);

  return null;
}

export const __test = { stable };
