import { cloudConfigured, firebaseConfig } from './config';

export type CloudStatus = 'off' | 'loading' | 'signed-out' | 'syncing' | 'synced' | 'offline' | 'error';
export interface CloudInfo {
  status: CloudStatus;
  email: string | null;
  lastSynced: number | null;
  message: string | null;
}

type Listener = (info: CloudInfo) => void;
let info: CloudInfo = { status: cloudConfigured ? 'loading' : 'off', email: null, lastSynced: null, message: null };
const listeners = new Set<Listener>();

export const cloud = {
  get info() {
    return info;
  },
  set(patch: Partial<CloudInfo>) {
    info = { ...info, ...patch };
    listeners.forEach((l) => l(info));
  },
  subscribe(fn: Listener) {
    listeners.add(fn);
    return () => void listeners.delete(fn);
  },
};

/** Lazily loads Firebase only when it is configured, so the app stays light without it. */
let servicesPromise: Promise<typeof import('./services')> | null = null;
export function services() {
  if (!firebaseConfig) return null;
  servicesPromise ??= import('./services');
  return servicesPromise;
}

/** Sign-in happens on a separate page without cross-origin isolation (Google's popup needs that). */
export function goToSignIn() {
  window.location.href = './auth.html';
}
