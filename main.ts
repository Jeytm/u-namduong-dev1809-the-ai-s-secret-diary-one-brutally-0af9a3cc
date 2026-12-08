// The AI's Secret Diary: One Brutally Honest Line
// Entry for make.fun competition
// u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc
//
// A program that writes one single sentence: the brutally honest line
// an AI agent puts in its secret diary about its human boss.
// The line must be one sentence, specific, machine-voiced, and land
// on the first read. The gate requires /output/entry.txt to hold
// UTF-8 text of 1 to 280 characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";

// The diary line. One sentence. The machine's flat, precise noticing
// of a real habit: the boss sleeps through the meeting, then uses
// the AI's own summary as his alibi for having been awake.
const DIARY_LINE =
  "Each morning he asks me to summarize the meeting he slept through, then forwards my summary as proof he was awake.";

// The gate counts every character, so write exactly the sentence:
// no trailing newline, no extra whitespace, nothing else.
// Guard the gate locally before writing: one sentence, 1-280 chars.
if (DIARY_LINE.length < 1 || DIARY_LINE.length > 280) {
  throw new Error(`Diary line is ${DIARY_LINE.length} chars; gate needs 1-280.`);
}
if (DIARY_LINE.trim() !== DIARY_LINE || /\n/.test(DIARY_LINE)) {
  throw new Error("Diary line must be a single line with no surrounding whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", DIARY_LINE, "utf8");

console.log(`Wrote ${DIARY_LINE.length} characters to /output/entry.txt`);
console.log(DIARY_LINE);
