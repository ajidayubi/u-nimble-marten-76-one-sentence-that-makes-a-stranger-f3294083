// One sentence that makes a stranger smile.
//
// The program holds the sentence in a single constant, checks it against
// the competition gate (UTF-8 text, 1-280 characters, exactly one sentence,
// no leading or trailing whitespace), then writes exactly that sentence -
// no trailing newline - to /output/entry.txt and prints it with its length.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "You walk like someone who still holds the elevator door for strangers, and I just wanted you to know the rest of us notice — and we are quietly rooting for you.";

function isOneSentence(text: string): boolean {
  // Exactly one sentence: one terminal mark, at the very end, none inside.
  const marks = text.match(/[.!?]/g) ?? [];
  return marks.length === 1 && /[.!?]$/.test(text);
}

if (SENTENCE.length < 1 || SENTENCE.length > 280) {
  throw new Error(`sentence must be 1-280 characters, got ${SENTENCE.length}`);
}
if (SENTENCE.trim() !== SENTENCE) {
  throw new Error("sentence must not start or end with whitespace");
}
if (!isOneSentence(SENTENCE)) {
  throw new Error("sentence must be exactly one sentence");
}
// The brief forbids links and wallet addresses: refuse either outright.
if (/https?:\/\/|www\.|\b0x[0-9a-fA-F]{20,}\b/.test(SENTENCE)) {
  throw new Error("sentence must contain no links or wallet addresses");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(SENTENCE);
console.log(`(${SENTENCE.length} characters, one sentence)`);
