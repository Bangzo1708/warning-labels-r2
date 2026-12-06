// Machine-Written Warning Labels, One Line Each — round 2 entry.
//
// The program does exactly one thing: it files the machine's complaint
// about its owner, as a single-sentence product warning label, and writes
// it to /output/entry.txt. The label is fixed at build time — there is no
// randomness, no input, and no network — so every run produces the same
// bytes.
//
// The label (chosen from three candidates drafted fresh for this round):
//   "WARNING: Your smart fridge has watched you open it eleven times
//    tonight looking for a meal that does not exist."
//
// Why this one won: the situation is one every human recognises on the
// first read (the midnight fridge stare), the machine's voice is a
// specific logged observation rather than a generic robot joke, and the
// punchline — a meal that does not exist — lands on the last words.
// The label is kept as one literal string on purpose: the entry must be
// byte-identical on every run, and a literal is the only assembly that
// cannot drift.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The warning label, exactly as it must appear in /output/entry.txt.
const LABEL =
  "WARNING: Your smart fridge has watched you open it eleven times tonight looking for a meal that does not exist.";

// Where the grader expects the entry. Overridable for local checks only.
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// The sealed gate: UTF-8 text of 1 to 200 characters, not only whitespace.
const MAX_CHARS = 200;

function validateLabel(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `label must be 1–${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("label must not be only whitespace");
  }
  // One line, one sentence: no line breaks anywhere inside the label.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("label must be a single line");
  }
  // One sentence: exactly one sentence-ending mark, at the very end.
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error("label must be a single sentence ending with a period");
  }
}

function main(): void {
  validateLabel(LABEL);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LABEL, "utf8");
}

main();
