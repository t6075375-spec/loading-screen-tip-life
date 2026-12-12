// Funniest Loading Screen Tip for Real Life Wins
// Node 22 program: validates the tip, then writes it
// to the grader's entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Real loading-screen voice: second person, short,
// a little fake helpfulness, one clean turn. The
// laundry basket as furniture is universal adult life.
const TIP =
  "Tip: The laundry basket is not a chair, but sitting on it " +
  "while folding nothing counts as progress toward both.";

const LIMIT = 160;
const WORD_LIMIT = 25;

function validate(text: string): void {
  if (!text.trim()) throw new Error("tip must not be blank");
  if (text.length > LIMIT) {
    throw new Error(`tip is ${text.length} chars, limit ${LIMIT}`);
  }
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > WORD_LIMIT) {
    throw new Error(`tip is ${words} words, limit ${WORD_LIMIT}`);
  }
  if (text.includes("\n")) throw new Error("tip must be one line");
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

validate(TIP);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), TIP, "utf8");
if (dir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", TIP, "utf8");
  } catch {
    // Primary directory already holds the entry.
  }
}
console.log(TIP);
console.log(`entry.txt holds the tip (${TIP.length}/${LIMIT} chars)`);
