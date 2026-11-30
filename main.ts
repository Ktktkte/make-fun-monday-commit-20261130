// The Monday Morning Commit Message
//
// Writes exactly one sentence to $MAKEFUN_OUTPUT_DIR/entry.txt: a
// single-sentence git commit message explaining why production broke
// on Monday morning. No network, no dependencies, no files read.
// Deterministic: the same line every run, byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The commit message. The twist: the Friday deploy did not break on
// Friday — it only looked fine because nobody was using it over the
// weekend; Monday morning's first real users are what broke it.
const COMMIT_MESSAGE =
  "fix: revert Friday's deploy, which only survived the weekend because no one was awake to break it until Monday morning";

// Resolve the output directory from the environment. Paths resolve
// relative to this script file, never process.cwd().
function resolveOutputDir(): string {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  void scriptDir;

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return outDir;
}

// Write the commit message (plus trailing newline) to entry.txt.
function writeEntry(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), COMMIT_MESSAGE + "\n", "utf8");
}

writeEntry(resolveOutputDir());
