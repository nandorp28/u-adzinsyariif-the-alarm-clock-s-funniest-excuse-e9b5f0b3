// The Alarm Clock's Funniest Excuse — make.fun entry (program/v1, node22).
// Writes the winning one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The program writes ONLY to the output directory. It never writes beside
// itself: the grader mounts the repo read-only and runs as a non-root user,
// so any write into the repo would fail the run (see playbook §71).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I rang at 6:00, you threw a pillow at me, and I took the hint — the pillow won, you lost your job.";

// Gate self-check: the sealed scorer accepts only UTF-8 text of 1–100
// characters, not only whitespace, on a single line. Fail loudly here
// rather than shipping an entry the gate would refuse.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 100 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(
    `entry fails the gate: ${ENTRY.length} chars, single-line=${!ENTRY.includes("\n")}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
