/**
 * Parent sign-in page. It is served WITHOUT cross-origin isolation, because Google's sign-in
 * popup cannot talk back to an isolated page. The login is saved for this website, so the main
 * app (which is isolated, for Python) picks it up when we return.
 */
import '@fontsource-variable/nunito';
import './index.css';
import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { getApps, initializeApp } from 'firebase/app';
import { browserPopupRedirectResolver, GoogleAuthProvider, indexedDBLocalPersistence, initializeAuth, signInWithPopup } from 'firebase/auth';
import { firebaseConfig } from './cloud/config';
import { Robot } from './components/Mascot';
import { Button, Card } from './components/ui';

const back = () => window.location.replace('./#/parent/settings');

function AuthPage() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signIn = async () => {
    if (!firebaseConfig) return;
    setBusy(true);
    setError(null);
    try {
      const app = getApps()[0] ?? initializeApp(firebaseConfig);
      const auth = initializeAuth(app, { persistence: indexedDBLocalPersistence, popupRedirectResolver: browserPopupRedirectResolver });
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      await signInWithPopup(auth, provider);
      back();
    } catch (e) {
      const code = (e as { code?: string }).code ?? '';
      setError(
        code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request'
          ? 'The sign-in window was closed. Try again when you are ready.'
          : code === 'auth/popup-blocked'
            ? 'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.'
            : code === 'auth/unauthorized-domain'
              ? 'This website address is not allowed yet. Add it under Firebase console → Authentication → Settings → Authorized domains.'
              : `Sign-in didn’t work (${code || (e as Error).message}).`,
      );
      setBusy(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-5 p-6">
      <Robot mood="happy" size={100} />
      <Card className="w-full space-y-4 text-center">
        <h1 className="text-2xl font-black">☁️ Save progress online</h1>
        {firebaseConfig ? (
          <>
            <p className="text-ink-soft">
              A grown-up signs in with Google. Both children’s progress is then saved to your account and appears on any device where you sign in. Children never need to sign in.
            </p>
            <Button size="lg" onClick={signIn} disabled={busy}>
              {busy ? 'Opening Google…' : 'Sign in with Google'}
            </Button>
            {error && <p className="rounded-2xl bg-rose-50 p-3 text-sm font-bold text-rose-800">{error}</p>}
          </>
        ) : (
          <p>Online saving isn’t set up for this copy of Little Thinkers yet. See “Cloud save” in the README.</p>
        )}
        <button className="text-sm font-bold text-brand-700 underline" onClick={back}>
          Back to Little Thinkers
        </button>
      </Card>
    </main>
  );
}

createRoot(document.getElementById('auth')!).render(<AuthPage />);
