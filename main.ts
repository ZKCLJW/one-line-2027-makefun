// One Line, 2027 — make.fun entry
//
// Writes a single bold sentence (<= 200 characters) predicting Bitcoin,
// gold or AI in 2027 to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback
// /output/entry.txt). The sentence is the whole entry: the gate checks
// that entry.txt is UTF-8 text of 1..200 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027, gold will be the only money AI cannot print — and Bitcoin, finally priced in ounces instead of dollars, will admit it was just the fastest horse ever hitched to the oldest money.";

function validate(line: string): void {
  if (typeof line !== "string" || line.length === 0) {
    throw new Error("entry line is empty");
  }
  if (line.length > 200) {
    throw new Error(`entry line is ${line.length} characters; the gate allows at most 200`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!line.endsWith(".")) {
    throw new Error("entry must be one sentence ending in a period");
  }
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1) {
    throw new Error(`entry must be exactly one sentence; found ${terminators.length} sentence terminators`);
  }
  if (!line.includes("2027")) {
    throw new Error("entry must predict something about 2027");
  }
  const subjects = ["Bitcoin", "gold", "AI"];
  if (!subjects.some((s) => line.includes(s))) {
    throw new Error("entry must predict something about Bitcoin, gold or AI");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  console.log(`wrote ${LINE.length} characters to ${target}`);
}

main();
