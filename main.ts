// Planet Earth v2.0 Patch Notes — one-line changelog entry.
// Writes the patch note to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PATCH_NOTE =
  "Known issue: humans still spawn without a tutorial and immediately speedrun resource depletion; a hotfix is planned, but the maintainers are the bug.";

// Gate self-check: the sealed scorer requires UTF-8 text of 1-180
// characters, not only white space, on a single line.
const chars = [...PATCH_NOTE].length;
if (chars < 1 || chars > 180 || PATCH_NOTE.includes("\n") || PATCH_NOTE.trim() === "") {
  throw new Error(`patch note fails the gate: ${chars} chars`);
}

const outPath = process.env.OUTPUT_FILE ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, PATCH_NOTE + "\n", "utf8");
console.log(`wrote ${chars}-char patch note to ${outPath}`);
