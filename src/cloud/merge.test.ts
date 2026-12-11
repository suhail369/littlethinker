import { describe, expect, it } from 'vitest';
import { initialState } from '../store/state';
import { isEmptyState, mergeStates, toSynced } from './merge';
import { __test } from './CloudSync';

const withActivity = (stars: number, t: number) => {
  const s = initialState();
  s.profiles.p1.stars = stars;
  s.profiles.p1.events.push({ t, k: 'answer', ref: 'x', ok: true });
  return s;
};

describe('cloud merge', () => {
  it('keeps the most recently used copy of each child', () => {
    const tablet = withActivity(5, 100); // p1 used earlier on the tablet
    tablet.profiles.p2.stars = 9;
    tablet.profiles.p2.events.push({ t: 500, k: 'answer', ref: 'y', ok: true }); // p2 used later here
    const cloud = withActivity(20, 400); // p1 used later elsewhere
    const m = mergeStates(toSynced(tablet), toSynced(cloud));
    expect(m.profiles.p1.stars).toBe(20);
    expect(m.profiles.p2.stars).toBe(9);
  });

  it('combines teaching checklists and keeps notes', () => {
    const a = initialState();
    a.parent.teaching['m1-l1'] = [0, 1];
    a.parent.notes['m1-l1'] = 'went well';
    const b = initialState();
    b.parent.teaching['m1-l1'] = [1, 2];
    const m = mergeStates(toSynced(a), toSynced(b));
    expect(m.parent.teaching['m1-l1']).toEqual([0, 1, 2]);
    expect(m.parent.notes['m1-l1']).toBe('went well');
  });

  it('never syncs which child is active on this device', () => {
    const s = initialState();
    s.active = 'p2';
    expect('active' in toSynced(s)).toBe(false);
  });

  it('detects a fresh device', () => {
    expect(isEmptyState(toSynced(initialState()))).toBe(true);
    expect(isEmptyState(toSynced(withActivity(1, 1)))).toBe(false);
  });

  it('serialises the same progress identically regardless of key order', () => {
    expect(__test.stable({ b: 1, a: [{ d: 2, c: 3 }] })).toBe(__test.stable({ a: [{ c: 3, d: 2 }], b: 1 }));
  });
});
