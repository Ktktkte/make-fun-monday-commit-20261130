import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One original single-sentence git commit message explaining why
// production broke on Monday morning. The twist: the Friday deploy
// did not break on Friday — it only looked fine because nobody was
// using it over the weekend; Monday morning's first real users broke it.
const ENTRY =
  "fix: revert Friday's deploy, which only survived the weekend because no one was awake to break it until Monday morning";

// Resolve paths relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
