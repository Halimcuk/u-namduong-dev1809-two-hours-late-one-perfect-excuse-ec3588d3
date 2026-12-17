// Two Hours Late, One Perfect Excuse — writes one short text message:
// the excuse sent to the boss after waking up 2 hours late.
// Gate: /output/entry.txt is UTF-8 text of 1 to 180 characters, and the
// brief keeps every message under 25 words. No dependencies, Node 22.
import { mkdirSync, writeFileSync, accessSync, constants } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const MESSAGE =
  "Boss, sorry, I woke at 10:04 to my landlord knocking: 'Rent's due.' Apparently so was I, two hours ago. Leaving now, staying late.";

// Resolve the output directory: MAKEFUN_OUTPUT_DIR first, then the shared
// /output when it exists and is writable, then ./output next to this file.
// Never delete or recreate the grader's output directory; only write inside.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  try {
    accessSync("/output", constants.W_OK);
    return "/output";
  } catch {
    return join(dirname(fileURLToPath(import.meta.url)), "output");
  }
}

// Validate against the gate and the brief before writing anything:
// 1-180 characters, not only white space, under 25 words.
const wordCount = MESSAGE.trim().split(/\s+/).length;
if (MESSAGE.length < 1 || MESSAGE.length > 180 || !MESSAGE.trim()) {
  throw new Error(`gate: message must be 1-180 chars, got ${MESSAGE.length}`);
}
if (wordCount >= 25) {
  throw new Error(`brief: message must stay under 25 words, got ${wordCount}`);
}

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), MESSAGE + "\n", "utf8");
console.log(`wrote ${MESSAGE.length} chars to ${join(outDir, "entry.txt")}`);
