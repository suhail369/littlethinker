import { initializeApp, getApps } from 'firebase/app';
import { indexedDBLocalPersistence, initializeAuth, onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { doc, getDoc, getFirestore, onSnapshot, setDoc, type Unsubscribe } from 'firebase/firestore';
import { firebaseConfig } from './config';

// No popup/redirect resolver here: this page is cross-origin isolated, so sign-in lives on auth.html.
const app = getApps()[0] ?? initializeApp(firebaseConfig!);
const auth = initializeAuth(app, { persistence: indexedDBLocalPersistence });
const db = getFirestore(app);

export interface RemoteDoc {
  state: string;
  updatedAt: number;
  device: string;
}

const familyDoc = (uid: string) => doc(db, 'families', uid);

export const watchUser = (fn: (u: User | null) => void) => onAuthStateChanged(auth, fn);
export const logOut = () => signOut(auth);
export async function readFamily(uid: string): Promise<RemoteDoc | null> {
  const snap = await getDoc(familyDoc(uid));
  return snap.exists() ? (snap.data() as RemoteDoc) : null;
}
export const writeFamily = (uid: string, d: RemoteDoc) => setDoc(familyDoc(uid), d);
export function watchFamily(uid: string, fn: (d: RemoteDoc | null, fromServer: boolean) => void): Unsubscribe {
  return onSnapshot(familyDoc(uid), (snap) => fn(snap.exists() ? (snap.data() as RemoteDoc) : null, !snap.metadata.hasPendingWrites));
}
