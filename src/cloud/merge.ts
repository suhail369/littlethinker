import type { AppState, ProfileData, ProfileId } from '../store/state';

/** What is stored in the cloud: everything except per-device choices (who is active). */
export type SyncedState = Omit<AppState, 'active'>;

export function toSynced(s: AppState): SyncedState {
  const { active: _active, ...rest } = s;
  return rest;
}

export const lastActivity = (p: ProfileData) => p.events.reduce((m, e) => (e.t > m ? e.t : m), 0);

const isEmptyProfile = (p: ProfileData) => p.events.length === 0 && p.stars === 0;
export const isEmptyState = (s: SyncedState) => (Object.values(s.profiles) as ProfileData[]).every(isEmptyProfile);

/**
 * Merges two copies of the family's progress.
 * Each child is taken whole from whichever copy was used most recently, so two children
 * learning on two devices at the same time never overwrite each other.
 * Teaching checklists and notes are combined.
 */
export function mergeStates(local: SyncedState, remote: SyncedState): SyncedState {
  const profiles = {} as Record<ProfileId, ProfileData>;
  for (const id of Object.keys(remote.profiles) as ProfileId[]) {
    const l = local.profiles[id];
    const r = remote.profiles[id];
    profiles[id] = l && lastActivity(l) > lastActivity(r) ? l : r;
  }
  const teaching: Record<string, number[]> = { ...remote.parent.teaching };
  for (const [k, v] of Object.entries(local.parent.teaching)) teaching[k] = [...new Set([...(teaching[k] ?? []), ...v])].sort();
  return {
    v: remote.v,
    welcomed: local.welcomed || remote.welcomed,
    profiles,
    parent: {
      pin: local.parent.pin ?? remote.parent.pin,
      teaching,
      notes: { ...local.parent.notes, ...remote.parent.notes, ...Object.fromEntries(Object.entries(local.parent.notes).filter(([, v]) => v)) },
    },
  };
}
