// The One-Sentence Debugging Rule — make.fun bounty entry.
//
// The rule this program writes names a real trap (silent failure: a step
// that reports success without proving it did the work) and hands over a
// concrete move (assert the postcondition), so a developer or an AI coding
// agent can use it the same day, mid-debug, without guessing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE =
  "A step that returns success without proving it did the work is the bug: assert the postcondition, or the silent failure will pass every test you write.";

if (RULE.length < 1 || RULE.length > 200) {
  throw new Error(`Rule must be 1-200 characters, got ${RULE.length}`);
}
if (RULE.includes("\n")) {
  throw new Error("Rule must be a single sentence on one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RULE + "\n", "utf8");
