// FridayFinds — hand the site in.
//
// This file is the entrypoint the grader runs (Node 22, standard library
// only). It takes the site in app/ and the screenshots in screenshots/,
// both sitting beside this file, copies them into the output directory, and
// writes the dossier the judge reads: dossier.json, built by the vendored
// make.fun library from the copied files. The library must stay exactly as
// the kit ships it (vendor/makefun-frontend.ts), because the scorer rebuilds
// the dossier with its own copy and compares the two byte for byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR pointing somewhere:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// and serve the site while developing with:
//   node serve.ts        (then open http://localhost:8080)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps from the scorer: at most 4 screenshots of 256 KiB each, app/ at most
// 993 files and directories and 16 MiB, the dossier text at most 160 KiB.
const DOSSIER_OPTIONS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function handIn() {
  mkdirSync(outDir, { recursive: true });

  // The site itself, whole.
  cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });

  // The screenshots, when they exist yet.
  const shots = join(repoRoot, 'screenshots');
  const outShots = join(outDir, 'screenshots');
  mkdirSync(outShots, { recursive: true });
  if (existsSync(shots)) cpSync(shots, outShots, { recursive: true });

  // The dossier, built from what was just copied.
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, DOSSIER_OPTIONS));
}

handIn();
