// make.fun entry: One sentence that makes a stranger smile
// One warm sentence, written to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22, no network at run time: the sentence ships in this file.
// Gate: /output/entry.txt must be UTF-8 text of 1-280 characters,
// not only whitespace, one sentence, no links, no wallet addresses.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "You look like someone whose worst day still ends with helping a stranger carry their groceries.";

const MAX_CHARS = 280;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SENTENCE, "utf8");

// Verify what landed on disk is exactly what we meant to write.
const written = readFileSync(outPath, "utf8");
if (written !== SENTENCE) {
  throw new Error("entry.txt does not match the sentence");
}

// Enforce the gate before exiting: length, non-blank, single sentence.
const charCount = [...SENTENCE].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(`sentence is ${charCount} chars, gate allows 1-${MAX_CHARS}`);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("sentence is only whitespace");
}
if (SENTENCE.split(/[.!?]+/).filter((part) => part.trim().length > 0).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}
if (/https?:\/\/|0x[0-9a-fA-F]{20,}|[1-9A-HJ-NP-Za-km-z]{32,44}/.test(SENTENCE)) {
  throw new Error("entry must not contain links or wallet addresses");
}

console.log(`wrote ${charCount} chars to ${outPath}`);
