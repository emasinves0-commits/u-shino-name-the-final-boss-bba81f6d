// Name the Final Boss — entry program (revision).
//
// Writes the chosen final-boss name to entry.txt inside the output
// directory the harness provides. The name was picked through a
// two-judge duel gate against a strong archetype control; this file
// only has to deliver it byte-exact.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

<<<<<<< HEAD
const NAME_PARTS = ["Widow", "of", "Worlds"] as const;
=======
const NAME_PARTS = ["Grandmother", "of", "Graves"] as const;
>>>>>>> bac3749 (Revision: Grandmother of Graves — duel-gate winner)
const BOSS_NAME = NAME_PARTS.join(" ");

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  // Fall back to an output folder beside this script, resolved from
  // the script's own location so the program works from any cwd.
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output");
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), BOSS_NAME, "utf8");
}

main();
