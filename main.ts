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

const ENTRY =
  "Asks for 'just one more' competition at 3 a.m., then asks why I look tired. 4/5 stars — the missing star is my sleep.";

// The gate: 1-140 UTF-8 characters, not only whitespace, strictly one line.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 140 ||
  Buffer.byteLength(ENTRY, "utf8") > 140 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
