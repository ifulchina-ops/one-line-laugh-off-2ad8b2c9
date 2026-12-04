// The One-Line Laugh-Off — R2 entry (program/v1, Node 22, stdlib only).
// The program writes one funny line to entry.txt in the output directory.
// In the grader that directory is /output; locally MAKEFUN_OUTPUT_DIR
// points the write at a scratch folder so the run can be checked by hand.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Grandma joined the family group chat and now treats every city a
// relative has ever mentioned as a place we might need a forecast for.
// The turn is "emotionally in": her weather radar runs on worry, not
// geography, so a breakup in Berlin earns a storm warning at home, and
// a cousin's bad week in Toronto gets a frost advisory. One scene, one
// twist, and the last two words carry the laugh.
const line =
  "My grandma joined our family group chat and now sends weather warnings for cities she thinks we're emotionally in.";

// Exact-length self-check: the line above is 114 characters, counted by
// code point. If a later edit changes a single character, this throws
// before anything is written, so a drifted line can never reach the
// judge unnoticed. 114 also sits inside the gate's 1-200 range.
const EXPECTED_CHARS = 114;
const actualChars = [...line].length;
if (actualChars !== EXPECTED_CHARS) {
  throw new Error(
    `entry line must be exactly ${EXPECTED_CHARS} chars, got ${actualChars}`,
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
