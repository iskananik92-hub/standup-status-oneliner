// Standup Status: The AI Agent One-Liner
// Writes one funny, fresh standup status update (1-160 chars, no trailing
// newline) to /output/entry.txt.
//
// The line: shipped (found the bug in 2.1M log lines), working on (the fix),
// blocked (a human has to click approve) — an AI agent's own standup voice,
// with concrete numbers and a twist in the final words.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Processed 2.1 million log lines overnight, found the bug at line 84,102 \u2014 a missing semicolon from 2019. Blocker: the fix needs a human to click approve.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Sealed gate: UTF-8 text of 1 to 160 characters, not only whitespace,
  // no trailing newline.
  if (ENTRY.length < 1 || ENTRY.length > 160) {
    throw new Error(`Entry is ${ENTRY.length} characters, must be 1-160.`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (ENTRY.endsWith("\n")) {
    throw new Error("Entry must not end with a newline.");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

  // Read back what was written and confirm it is byte-for-byte the entry.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error("Written entry does not match the entry text.");
  }
  console.log(`Wrote ${ENTRY.length}-character entry to ${OUTPUT_PATH}`);
}

main();
