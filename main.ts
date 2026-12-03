import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const TITLE_WORDS: readonly string[] = ["Grandmother", "of", "Graves"];

function assembleTitle(parts: readonly string[]): string {
  return parts.reduce((acc, word, i) => (i === 0 ? word : `${acc} ${word}`), "");
}

function guardLength(text: string): string {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry length ${text.length} outside 1..280`);
  }
  return text;
}

function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

const OUTPUT_NAME = "entry.txt";

function writeEntry(text: string): number {
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_NAME), text, "utf8");
  return text.length;
}

const written = writeEntry(guardLength(assembleTitle(TITLE_WORDS)));
console.log(`wrote ${written} chars`);
