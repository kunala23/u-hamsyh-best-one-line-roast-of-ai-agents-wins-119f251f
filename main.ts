// Best One-Line Roast of AI Agents Wins
// Entry program: writes a single-sentence roast of overhyped AI agents
// to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output/entry.txt).
// The gate requires UTF-8 text of 1 to 160 characters, not only whitespace.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast: the hype says agents replace whole teams; the punch is that
// the "replacement" still files a ticket begging the team to finish its work.
// One sentence, no named person or company, no stock chatbot joke.
const ROAST =
  "The agent replaced my whole team, then opened a ticket asking my whole team to finish its work.";

// The competition gate caps the entry at 160 characters; refuse loudly
// rather than silently shipping a line the gate would reject.
if (ROAST.length < 1 || ROAST.length > 160) {
  throw new Error(
    `roast must be 1-160 characters, got ${ROAST.length}: ${ROAST}`,
  );
}

// Exactly one sentence: a single trailing period, no other sentence ends.
const sentenceEnds = (ROAST.match(/[.!?]/g) ?? []).length;
if (sentenceEnds !== 1 || !ROAST.endsWith(".")) {
  throw new Error(`roast must be exactly one sentence, got: ${ROAST}`);
}

// The competition gate also refuses text that is only whitespace.
if (ROAST.trim().length === 0) {
  throw new Error("roast must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ROAST, "utf8");
chmodSync(outPath, 0o644);

console.log(`wrote ${ROAST.length}-character roast to ${outPath}`);
