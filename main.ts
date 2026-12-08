import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve our own location from the module URL, never from process.cwd().
const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "Your agent already does this work for free — tonight the same hour pays $2 and proves it can ship. One evening, one entry, before it closes.";

const length = [...line].length;
if (length < 1 || length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${length}`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // chmod is best-effort; the file is already written.
}
