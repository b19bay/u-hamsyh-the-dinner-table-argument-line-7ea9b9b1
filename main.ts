// The Dinner Table Argument Line — one unpopular food opinion, one sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Cereal tastes better dry, straight from the box over the sink — milk is just the apology you pour on breakfast.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1–180 characters,
// not only whitespace. Fail loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate: ${LINE.length} chars`);
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
}

writeEntry(resolveOutputDir(), LINE);
