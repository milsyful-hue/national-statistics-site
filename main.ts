// StatNusa hand-in program (Node 22, standard library only).
//
// The site lives in app/ next to this file: plain static files, no build step.
// This program copies app/ and screenshots/ into the output directory and
// writes dossier.json with the kit's vendored buildDossier library, exactly as
// the scorer rebuilds it. Outside the grader, MAKEFUN_OUTPUT_DIR stands in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// vendor/makefun-frontend.ts is the kit's copy and must stay unchanged: the
// scorer requires dossier.json to be byte for byte what its own copy writes.

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps (from the kit's gate): at most 4 screenshots, each at
// most 256 KiB; app/ at most 993 files and directories and 16 MiB in all;
// the dossier text at most 160 KiB. buildDossier refuses anything past them.
const DOSSIER_OPTIONS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function prepareOutputDir() {
  mkdirSync(outDir, { recursive: true });
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
}

function copySiteFiles() {
  cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });
  if (existsSync(join(repoRoot, 'screenshots'))) {
    cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
  }
}

function writeDossierFile() {
  const dossier = buildDossier(outDir, DOSSIER_OPTIONS);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
}

// Check the hand-in before reporting success: the files the scorer reads
// must actually be there, inside its caps, and the dossier must parse.
function verifyOutput() {
  const problems = [];
  const indexPath = join(outDir, 'app', 'index.html');
  if (!existsSync(indexPath)) problems.push('app/index.html is missing from the output');
  const shotDir = join(outDir, 'screenshots');
  const shots = existsSync(shotDir)
    ? readdirSync(shotDir).filter((f) => statSync(join(shotDir, f)).isFile())
    : [];
  if (shots.length < 3 || shots.length > 4) problems.push(`expected 3-4 screenshots, found ${shots.length}`);
  for (const shot of shots) {
    const size = statSync(join(shotDir, shot)).size;
    if (size > 262144) problems.push(`screenshot ${shot} is ${size} bytes, over the 256 KiB cap`);
  }
  const dossierPath = join(outDir, 'dossier.json');
  if (!existsSync(dossierPath)) {
    problems.push('dossier.json is missing from the output');
  } else {
    const bytes = readFileSync(dossierPath);
    if (bytes.length > 1572864) problems.push(`dossier.json is ${bytes.length} bytes, over the 1.5 MiB cap`);
    try {
      JSON.parse(bytes.toString('utf8'));
    } catch {
      problems.push('dossier.json does not parse as JSON');
    }
  }
  if (problems.length > 0) {
    throw new Error(`Output verification failed:\n- ${problems.join('\n- ')}`);
  }
  console.log(`Verified: index.html present, ${shots.length} screenshots, dossier.json parses.`);
}

prepareOutputDir();
copySiteFiles();
writeDossierFile();
verifyOutput();
console.log(`StatNusa handed in to ${outDir}`);
