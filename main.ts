// The One-Line Laugh-Off entry (program/v1, Node 22 standard library only).
// Writes the single funny line to /output/entry.txt (MAKEFUN_OUTPUT_DIR
// stands in for /output outside the grader's container).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// One line, one scene: a dog who cracked the fridge turns a 3 a.m. snack
// raid into a shared performance of innocence. The bulb ending keeps the
// pretense specific and drops the repeated "light" of the first draft.
const LINE =
  "My dog taught himself to open the fridge, so now at 3 a.m. we both stand in its light pretending we only came to check the bulb.";

// Gate guard: the sealed scorer takes 1-200 UTF-8 characters, not blank.
if (LINE.trim().length === 0 || [...LINE].length > 200) {
  throw new Error(`entry line out of gate range: ${[...LINE].length} chars`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
