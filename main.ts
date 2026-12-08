import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line (141 characters, max 199): the one-line performance review a
// houseplant would write about its caretaker, in the plant's own voice.
// First person as the plant, honest about watering (every 9 days) and
// neglect, with a reversal closer. No links, no wallet addresses.
const SENTENCE =
  "Day 214: he waters me every 9 days, talks to me when guests visit, and calls my brown leaves 'rustic charm' \u2014 I am a fern, not a fixer-upper.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 199
// characters, not only whitespace. Refuse to write an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 199 || SENTENCE.trim().length === 0) {
  throw new Error(`Sentence is ${SENTENCE.length} characters; gate requires 1 to 199.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${outFile}`);
