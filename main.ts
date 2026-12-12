// Tidebound Reliquary — hand-in program for the make.fun roguelike
// deckbuilder bounty (best-roguelike-deckbuilder-game-20261212-1600).
//
// The game itself is the static site in game/ (one self-contained
// index.html: no network, no build step). This program's only job is
// to deliver it: copy game/ and screenshots/ into the output folder
// (/output in the grader, MAKEFUN_OUTPUT_DIR locally) and write the
// dossier.json the judge reads, using the kit's vendored library.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Caps from the competition gate: the text cap shapes dossier.json,
// the rest refuse anything the scorer would refuse anyway.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(rootDir, name);
  const to = join(outputDir, name);
  // game/ must exist — without it there is no entry at all, so fail
  // loudly here instead of letting the dossier step report a mystery.
  if (name === "game" && !existsSync(join(from, "index.html"))) {
    console.error("game/index.html is missing beside main.ts; nothing to hand in");
    process.exit(1);
  }
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyTree("game");
copyTree("screenshots");

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log(`dossier.json written (${dossier.length} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier refused: ${err.message}`);
    console.error("check game/ and screenshots/ against the caps in main.ts, then re-run locally");
    process.exitCode = 1;
  } else {
    throw err;
  }
}
