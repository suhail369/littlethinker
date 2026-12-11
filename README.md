# Little Thinkers – Think Like a Programmer!

An interactive website that teaches two children (built for ages 11 and 13) to think logically and then to program, step by step:
logic → algorithms → variables → conditions → loops → functions → lists → combining ideas → real Python → projects.

Everything runs in the browser. There is no external AI service. Progress is always saved in the browser on this device, and can
optionally be saved online with Firebase (see **Cloud save** below) so it follows the children to any device.

## Running it locally

You need **Node.js 20.19 or newer** (an `.nvmrc` is included).

```bash
nvm use            # or install Node 20 another way
npm install        # also copies the Python runtime (Pyodide) into public/pyodide
npm run dev        # open http://localhost:5173
```

Production build:

```bash
npm run build
npm run preview    # open http://localhost:4173
```

If `public/pyodide` is missing (for example after cloning), run `node scripts/copy-pyodide.mjs`.

### Hosting

`dist/` is a static site. For the full Python experience (programs that ask questions with `input()` and a working **Stop** button)
the host must send these headers:

```
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

`npm run dev` and `npm run preview` already send them. Without them Python still works, but `input()` uses a browser pop-up and
runaway loops are stopped after 8 seconds.

### Netlify

`netlify.toml` is included (build command, `dist` folder, Node 20 and the Python headers). In Netlify: **Add new site → Import from
Git →** pick this repository → **Deploy**. For cloud save, add the four `VITE_FIREBASE_*` values under **Site configuration →
Environment variables**, redeploy, and add your `*.netlify.app` address to Firebase **Authentication → Settings → Authorized domains**.

## Cloud save (Firebase)

Optional. A parent signs in with Google in **Grown-ups → Settings → Cloud save**; both children's progress is then stored in one
Firestore document under that parent's account and kept in sync on every device where the parent signs in. Children never sign in.
If two devices are used at the same time, each child keeps whichever copy they used most recently.

### One-time setup (about 10 minutes)

1. Go to <https://console.firebase.google.com>, **Add project** (Google Analytics not needed).
2. **Build → Authentication → Get started → Sign-in method → Google → Enable**, choose a support email, **Save**.
3. **Build → Firestore Database → Create database** → pick a location → **Start in production mode**.
4. **Project settings (⚙️) → Your apps → Web (`</>`)** → register an app (no hosting tick needed). Copy the config values.
5. In this folder: `cp .env.example .env` and fill in the four values from step 4. Restart `npm run dev`.
6. Publish the security rules (they allow each parent to read/write only their own family's data):

   ```bash
   npm install -g firebase-tools
   firebase login
   firebase use --add          # pick your project
   firebase deploy --only firestore:rules
   ```

   (Or paste the contents of `firestore.rules` into **Firestore → Rules** and press **Publish**.)

### Hosting on Firebase (optional)

```bash
npm run build
firebase deploy --only hosting
```

`firebase.json` already sends the headers Python needs. If you host somewhere else, add that address under
**Authentication → Settings → Authorized domains**.

### How it works

- `src/cloud/CloudSync.tsx` loads progress after sign-in, merges it with this device's copy (`src/cloud/merge.ts`), then saves
  changes 2 seconds after they happen and listens for changes from other devices.
- Sign-in uses a separate page, `auth.html`, because the main app is cross-origin isolated (for Python input and Stop), which
  blocks Google's sign-in popup. The login is shared across the site, so the app picks it up on return.
- The Firebase config values are project identifiers, not secrets; `firestore.rules` is what protects the data.
- Without a `.env`, the app works exactly as before and Firebase code is never downloaded.

## Tests

```bash
npm test            # validates ALL content: every lesson, puzzle generator, project and exercise
npm run typecheck
```

The content validator really runs every Python solution with Pyodide, checks every robot level is solvable, every puzzle generator
produces valid and varied puzzles, every teacher guide is complete, and every “teach it back” model answer passes the checker.
Run one part with `ONLY=m4 npm test` (matches file paths).

## What's inside

| Area | Where |
| --- | --- |
| Child mode: journey, lessons, Thinking Lab, practice, daily challenge, Debugging Detective, Code Lab, projects, rewards | `src/pages` |
| Parent / Teacher mode (dashboard, weekly report, My Teaching Room, guided teaching, settings) | `src/pages/parent`, `src/layouts/ParentLayout.tsx` |
| Lessons (Modules 1–9) as typed data | `src/content/modules` |
| Projects (Module 10) | `src/content/projects` |
| Thinking Lab puzzle generators (12 kinds × 3 levels) | `src/content/lab` |
| Debugging cases, Python practice bank | `src/content/debug`, `src/content/practice` |
| Python runner (Pyodide in a Web Worker) | `src/python` |
| Adaptive learning, rewards, robot engine | `src/engine`, `src/store` |

Content schema: `src/content/types.ts`. Writing guide for new content: `docs/CONTENT_BRIEF.md`.

## Privacy

Only a nickname, an age and learning progress are stored – on this device, and in the parent's Firebase project if cloud save is
turned on. No real names or child accounts. Parents can export/import a backup or reset a learner from
**Grown-ups → Settings**, and can set an optional PIN for the parent area.
