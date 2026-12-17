// Guard: midnight text is one non-blank line within 140 characters.
// Your Pillow Texts You at Midnight — make.fun entry program.
// Writes one short line to /output/entry.txt (or $OUTPUT_DIR/entry.txt
// when set, which is handy for a local smoke test).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The midnight text itself. Memory foam remembering everything is the
// whole joke: the pillow has receipts, and the list escalates from
// sad to gross to incriminating before the period snaps it shut.
const PILLOW_TEXT =
  "u up? I'm memory foam, so yes, I remember the crying, the drool, " +
  "and what you muttered about your boss at 3 a.m.";

// Gate from the kit: UTF-8 text, 1 to 140 characters, not only
// whitespace, and the brief asks for a closing period.
function checkLine(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("entry must not be blank");
  }
  if (line.length > 140) {
    throw new Error(`entry is ${line.length} characters, cap is 140`);
  }
  if (!trimmed.endsWith(".")) {
    throw new Error("entry must finish with a period");
  }
  if (line.includes("\n")) {
    throw new Error("entry must stay on one line");
  }
}

function main(): void {
  checkLine(PILLOW_TEXT);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  // Never delete the output folder: in the grader it is a mount point.
  // Creating it if needed and overwriting the file is enough.
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, PILLOW_TEXT, "utf8");
  console.log(`wrote ${PILLOW_TEXT.length} characters to ${target}`);
}

main();
