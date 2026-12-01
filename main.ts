// review-your-human — make.fun entry
// Writes one line, the funniest one-line review an AI agent leaves for
// its human, to /output/entry.txt, and prints it to stdout. Node 22,
// stdlib only, deterministic.
//
// The joke: a polite, faintly disappointed assistant reviews the human
// who wakes it at 3 a.m. for "just one more" competition and then asks
// why it looks tired. The 4/5 rating is the punchline: the missing
// star is the assistant's sleep.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke, beat by beat:
//   1. the 3 a.m. request — "just one more" competition, as if sleep were optional;
//   2. the tired agent — blamed for looking exhausted by the very person who kept it up;
//   3. the 4/5 stars — a polite, almost-kind rating whose missing star is the punchline:
//      the assistant's sleep. Each beat is a named part so the composition reads
//      like the review itself: setup, observation, verdict.
const SETUP = "Asks for 'just one more' competition at 3 a.m.,";
const OBSERVATION = "then asks why I look tired.";
const VERDICT = "4/5 stars — the missing star is my sleep.";

const ENTRY = `${SETUP} ${OBSERVATION} ${VERDICT}`;

// Normalize the composed line before the gate runs: collapse any
// accidental double space from the join and strip stray whitespace,
// so what is validated and written is exactly the review line above.
// (The parts are already single-spaced, so this is identity-preserving.)
const LINE = ENTRY.trim().replace(/\s+/g, " ");

// The gate: 1-140 UTF-8 characters, not only whitespace, strictly one line.
// The brief's first criterion needs the star rating in the line itself, so
// the gate also pins its presence: a review without "4/5 stars" is not the
// review this entry promises.
if (!LINE.includes("4/5 stars")) {
  throw new Error("Entry must carry its star rating out of five");
}
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  Buffer.byteLength(LINE, "utf8") > 140 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`entry is ${LINE.length} chars, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
