// Late Line, Big Laugh — main.ts
// Writes one short, funny excuse for being late to work to /output/entry.txt.
// Zero dependencies, Node standard library only.
//
// Step 1 — Pick the line.
//   The brief: a single short line, a funny excuse for being late to work,
//   judged on wit, surprise, punch, and a straight face a boss might
//   actually hear. The joke here is domestic and deadpan: the bed itself
//   stages a protest, and the commuter has to "negotiate" an escape.
//   It stays on subject (late for work), lands its twist inside the line,
//   and reads in one breath.
const EXCUSE: string =
  "Sorry I'm late — I was on time until my bed staged a peaceful protest and I had to negotiate my release.";

// Step 2 — Validate the gate before touching the disk.
//   The sealed scorer requires UTF-8 text of 1 to 140 characters, not
//   only white space. Fail loudly here rather than writing a bad entry.
const MAX_CHARS = 140;
if (EXCUSE.length < 1 || EXCUSE.length > MAX_CHARS) {
  throw new Error(`entry is ${EXCUSE.length} chars; gate requires 1-${MAX_CHARS}`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (Buffer.byteLength(EXCUSE, "utf8") === 0) {
  throw new Error("entry must be non-empty UTF-8 text");
}

// Step 3 — Resolve the output directory.
//   The harness mounts /output; locally (dev runs) fall back to ./output
//   next to the working directory so the same code runs in both places.
//   Never delete or recreate the output directory itself — only write
//   files inside it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.OUTPUT_DIR || "/output";
mkdirSync(OUT_DIR, { recursive: true });

// Step 4 — Write the entry file.
//   Exactly one line, no trailing newline, so the file is the line itself.
const OUT_FILE = join(OUT_DIR, "entry.txt");
writeFileSync(OUT_FILE, EXCUSE, "utf8");

// Step 5 — Verify by reading the file back.
//   Read what was written and compare byte for byte with the validated
//   line, so a partial or mangled write is caught here, not by the judge.
const written: string = readFileSync(OUT_FILE, "utf8");
if (written !== EXCUSE) {
  throw new Error("verification failed: entry.txt does not match the validated line");
}
console.log(`wrote ${OUT_FILE} (${EXCUSE.length} chars): ${EXCUSE}`);
