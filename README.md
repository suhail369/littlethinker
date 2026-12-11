# Little Thinkers – Think Like a Programmer!

An interactive website that teaches two children (built for ages 11 and 13) to think logically and then to program, step by step:
logic → algorithms → variables → conditions → loops → functions → lists → combining ideas → real Python → projects.

Everything runs in the browser. There is no server, no account, no external AI service and no API key. Progress is saved in the
browser's local storage on this device.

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

Only a nickname and an age are stored, on this device only. Parents can export/import a backup or reset a learner from
**Grown-ups → Settings**, and can set an optional PIN for the parent area.
