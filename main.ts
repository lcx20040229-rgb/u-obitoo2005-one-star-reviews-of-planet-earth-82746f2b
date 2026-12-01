// One-Star Reviews of Planet Earth — entry program.
//
// Writes a single-line 1-star review of Planet Earth to /output/entry.txt.
// The review is a fixed, hand-written line: no network, no randomness,
// no external input. It must satisfy the competition gate: UTF-8 text,
// 1-159 characters, not only whitespace, exactly one line.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. Earth shipped humans with wisdom teeth, appendixes, and lower backs, then called the design finished.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });

// Gate self-check (competition gate: 1-159 characters, not only
// whitespace, exactly one line). Fail loudly instead of writing a
// line the sealed scorer would refuse.
const chars = [...REVIEW].length;
if (chars < 1 || chars > 159) {
  throw new Error(`review is ${chars} characters, outside the 1-159 gate`);
}
if (REVIEW.trim().length === 0 || REVIEW.includes("\n")) {
  throw new Error("review must be a single non-blank line");
}

writeFileSync(outFile, REVIEW, "utf8");
