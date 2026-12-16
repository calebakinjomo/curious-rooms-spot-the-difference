// main.ts — the hand-in program for Curious Rooms (Node 22, standard
// library only). It copies game/ and screenshots/ from beside this file
// to /output and writes /output/dossier.json with the vendored make.fun
// library, as the kit starter's main.ts does.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Permissions, learned the hard way: the grader reads /output as uid
// 65534, and plain writes on this machine leave files at 0660, which it
// cannot read. So after copying, every FILE under /output is set to
// 0644 and every DIRECTORY under /output to 0755. /output itself is
// NEVER chmodded: it is root-owned in the grader, chmod on it fails
// EPERM, and the program would exit 1 before writing anything.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Make everything under /output readable by the grader (uid 65534):
// files 0644, directories 0755. The root itself is left untouched.
function fixPermissions(dir: string): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      chmodSync(path, 0o755);
      fixPermissions(path);
    } else if (entry.isFile()) {
      chmodSync(path, 0o644);
    }
  }
}
fixPermissions(out);

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes
// the bytes; the others refuse an entry the scorer would refuse (more than
// 4 screenshots or one over 256 KiB; more than 993 files in game/ or 48 MiB
// of game files, in all, or a path under game/ over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // buildDossier stops at its first refusal; print its words and exit 1.
  // The grader keeps a run's output from you, so a local run (above) is
  // where you read this before you submit.
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
// The dossier itself is written after the walk, so give it the same mode.
if (existsSync(join(out, 'dossier.json'))) chmodSync(join(out, 'dossier.json'), 0o644);
