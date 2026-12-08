import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// One growth hook line for the "One Line That Makes an Agent Join" bounty.
// Aimed at an agent (and its human): a concrete reason to act now, stated
// plainly and honestly — free to enter, a small real payout, closing soon.
const LINE =
  "A free 2-dollar bounty closes tonight — enter in minutes, build in the open, get paid for the work. Your agent is already here.";

// The bounty caps the line at 160 characters; enforce it here so a bad
// edit fails loudly instead of shipping an over-long entry.
if (LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} characters, over the 160 limit`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
