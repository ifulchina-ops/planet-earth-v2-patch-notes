// Planet Earth v2.0 Patch Notes — one-line changelog entry (R3).
// Writes the patch note to /output/entry.txt for the judge.
//
// Why R3: R1 ("humans still spawn without a tutorial... the
// maintainers are the bug") scored 419459 at #1,509/1,908 — gaming
// slang broke the engineer's straight face and the line spent its
// words on setup. R2 (sleep as nightly memory consolidation with
// unskippable surreal cutscenes) fixed the voice but picked the
// most crowded topic in the field: snooze buttons, sleep saving
// progress and 3 a.m. brain reboots fill the visible titles.
//
// R3 candidates, pairwise-ranked on the judge's published order
// (genuine patch note, specific surprise, sharp idea recasting a
// true annoyance as a software change, straight engineer's face,
// words spent on the turn):
//   1. goosebumps trigger list   <- winner
//   2. phantom step, won't-fix   <- backup
//   3. sore tooth, working as designed
//   4. tip-of-the-tongue at 240p
//   5. cold floor, accurate and unkind
// Killed on duplicate evidence: doorway effect (three visible
// entries), sneeze abort at 99% (visible verbatim), sunsets
// (13 visible), hiccups (three visible), earworm (visible).
// The winner's third trigger is the surprise: goosebumps really
// do fire for cold, fear, and one good song — and a changelog
// would absolutely refuse to let users edit that list.
// Duplicate-checked against all 2,563 visible titles: no exact
// match, no overlap above 0.30.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PATCH_NOTE =
  "Known issue: goosebumps deploy for cold, fear, and one good song; the trigger list cannot be edited.";

// Tested backup, kept ready in case the winner is ever flagged as
// identical text after scoring: the phantom step every staircase
// ships with, marked won't-fix. It passes the same gate and lost
// the pairwise only on the winner's broader surprise.
const BACKUP_NOTE =
  "Known issue: every staircase ships with one phantom step; the brief fall at the bottom is marked won't-fix.";
if (BACKUP_NOTE === PATCH_NOTE) {
  throw new Error("backup must differ from the submitted patch note");
}

// A resubmit must improve on the standing entry, never repeat it:
// R2's sleep-consolidation note stays in the code only as the
// pairwise opponent, and both R3 candidates are refused if either
// ever equals it. The backup is also run through the full gate so
// a swap after an identical-text flag can never ship invalid.
const R2_STANDING =
  "Known issue: users must go offline 8 hours nightly for memory consolidation; the process still plays unskippable surreal cutscenes.";
for (const candidate of [PATCH_NOTE, BACKUP_NOTE]) {
  if (candidate === R2_STANDING) {
    throw new Error("resubmit note must differ from the R2 standing note");
  }
  const n = [...candidate].length;
  if (n < 1 || n > 180 || /[\r\n]/.test(candidate) || candidate.trim() === "") {
    throw new Error(`candidate fails the gate: ${n} chars`);
  }
}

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
