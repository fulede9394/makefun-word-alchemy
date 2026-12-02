// Word Alchemy — the hand-in program for make.fun
// u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.
// It gathers game/ and screenshots/ from beside this file into the output
// directory and writes /output/dossier.json with buildDossier from the
// vendored make.fun library. Node 22 standard library only; outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output. The output directory
// itself is never removed — only what is inside it is cleared, because the
// grader mounts it.

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const HANDIN = {
  competition: 'u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01',
  gameFolder: 'game',
  shotsFolder: 'screenshots',
  dossierName: 'dossier.json',
  pageName: 'index.html',
  minShots: 3,
  maxShots: 4,
  maxShotBytes: 262144,
  caps: {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  },
} as const;

type HandInDirs = {
  repoRoot: string;
  gameDir: string;
  shotsDir: string;
  outDir: string;
};

function handInDirs(): HandInDirs {
  const repoRoot = path.dirname(fileURLToPath(import.meta.url));
  const outDir = path.resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
  return {
    repoRoot,
    gameDir: path.join(repoRoot, HANDIN.gameFolder),
    shotsDir: path.join(repoRoot, HANDIN.shotsFolder),
    outDir,
  };
}

// Check the entry's inputs before anything is copied: a missing game, a
// missing index page, or the wrong number of screenshots is a hard failure
// here, not a silent partial hand-in.
function validate(dirs: HandInDirs): string[] {
  const faults: string[] = [];
  const page = path.join(dirs.gameDir, HANDIN.pageName);
  if (!fs.existsSync(dirs.gameDir) || !fs.statSync(dirs.gameDir).isDirectory()) {
    faults.push(`game/ is missing at ${dirs.gameDir}`);
  } else if (!fs.existsSync(page) || !fs.statSync(page).isFile()) {
    faults.push(`game/${HANDIN.pageName} is missing`);
  }
  if (!fs.existsSync(dirs.shotsDir) || !fs.statSync(dirs.shotsDir).isDirectory()) {
    faults.push(`screenshots/ is missing at ${dirs.shotsDir}`);
  } else {
    const shots = fs.readdirSync(dirs.shotsDir).filter((name) => !name.startsWith('.')).sort();
    if (shots.length < HANDIN.minShots || shots.length > HANDIN.maxShots) {
      faults.push(`screenshots/ holds ${shots.length} files, need ${HANDIN.minShots}-${HANDIN.maxShots}`);
    }
    for (const name of shots) {
      const file = path.join(dirs.shotsDir, name);
      if (!fs.statSync(file).isFile()) {
        faults.push(`screenshots/${name} is not a regular file`);
        continue;
      }
      const size = fs.statSync(file).size;
      if (size > HANDIN.maxShotBytes) {
        faults.push(`screenshots/${name} is ${size} bytes, over the ${HANDIN.maxShotBytes} cap`);
      }
      if (!/\.(png|jpe?g)$/i.test(name)) {
        faults.push(`screenshots/${name} is not a PNG or JPEG`);
      }
    }
  }
  const library = path.join(dirs.repoRoot, 'vendor', 'makefun-game.ts');
  if (!fs.existsSync(library)) faults.push('vendor/makefun-game.ts is missing');
  return faults;
}

// Clear only the contents of a directory; the directory itself stays put.
function emptyDir(dir: string): void {
  fs.mkdirSync(dir, { recursive: true });
  for (const name of fs.readdirSync(dir)) {
    fs.rmSync(path.join(dir, name), { recursive: true, force: true });
  }
}

// Mirror a tree in sorted order so two runs write identical bytes.
function mirrorDir(from: string, to: string): number {
  fs.mkdirSync(to, { recursive: true });
  let copied = 0;
  for (const name of fs.readdirSync(from).sort()) {
    const src = path.join(from, name);
    const dst = path.join(to, name);
    if (fs.statSync(src).isDirectory()) {
      copied += mirrorDir(src, dst);
    } else if (fs.statSync(src).isFile()) {
      fs.copyFileSync(src, dst);
      copied += 1;
    }
  }
  return copied;
}

function gatherHandIn(): void {
  // The grader runs this program twice; every write below must be deterministic.
  const dirs = handInDirs();
  const faults = validate(dirs);
  if (faults.length > 0) {
    for (const fault of faults) console.error(`hand-in invalid: ${fault}`);
    process.exit(1);
  }
  emptyDir(dirs.outDir);
  const gameFiles = mirrorDir(dirs.gameDir, path.join(dirs.outDir, HANDIN.gameFolder));
  const shotFiles = mirrorDir(dirs.shotsDir, path.join(dirs.outDir, HANDIN.shotsFolder));
  const dossier = buildDossier(dirs.outDir, HANDIN.caps);
  const dossierPath = path.join(dirs.outDir, HANDIN.dossierName);
  fs.writeFileSync(dossierPath, dossier);
  const pageBytes = fs.readFileSync(path.join(dirs.outDir, HANDIN.gameFolder, HANDIN.pageName)).length;
  console.log(
    `${HANDIN.competition}: handed in ${gameFiles} game files (${pageBytes} bytes of index.html), ` +
    `${shotFiles} screenshots, dossier ${dossier.length} bytes -> ${dirs.outDir}`,
  );
}

gatherHandIn();
