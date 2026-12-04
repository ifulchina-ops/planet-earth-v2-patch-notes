// Planet Earth v2.0 Patch Notes — one-line changelog entry (R2).
// Writes the patch note to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PATCH_NOTE =
  "Known issue: users must go offline 8 hours nightly for memory consolidation; the process still plays unskippable surreal cutscenes.";

// Gate self-check: the sealed scorer requires UTF-8 text of 1-180
// characters, not only white space, on a single line. Count Unicode
// code points (not UTF-16 units) and reject any line break, so the
// local check matches the sealed gate exactly.
const chars = [...PATCH_NOTE].length;
const singleLine = !/[\r\n]/.test(PATCH_NOTE);
const utf8RoundTrip = Buffer.from(PATCH_NOTE, "utf8").toString("utf8") === PATCH_NOTE;
if (chars < 1 || chars > 180 || !singleLine || !utf8RoundTrip || PATCH_NOTE.trim() === "") {
  throw new Error(`patch note fails the gate: ${chars} chars`);
}

const outPath = process.env.OUTPUT_FILE ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, PATCH_NOTE + "\n", "utf8");
console.log(`wrote ${chars}-char patch note to ${outPath}`);
