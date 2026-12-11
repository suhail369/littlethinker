// Copies the Pyodide runtime (real CPython compiled to WebAssembly) into public/pyodide
// so the Python editor works offline and from the same origin.
import { cpSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'node_modules', 'pyodide');
const dest = join(root, 'public', 'pyodide');

if (!existsSync(src)) {
  console.warn('[copy-pyodide] pyodide package not installed yet - skipping.');
  process.exit(0);
}
mkdirSync(dest, { recursive: true });
const wanted = /\.(js|mjs|wasm|zip|json)$/;
for (const file of readdirSync(src)) {
  if (!wanted.test(file) || file === 'package.json') continue;
  cpSync(join(src, file), join(dest, file));
}
console.log('[copy-pyodide] Copied Pyodide runtime to public/pyodide');
