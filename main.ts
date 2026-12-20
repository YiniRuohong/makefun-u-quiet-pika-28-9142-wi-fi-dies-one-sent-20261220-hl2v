import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";

export function validateSentence(text: string): string {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`sentence must be 1-199 characters, got ${text.length}`);
  }
  if (/\s$/.test(text)) {
    throw new Error("sentence must not end with whitespace");
  }
  return text;
}

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
const sentence = validateSentence(SENTENCE);
if (/\s$/.test(sentence) || sentence.length < 1 || sentence.length > 199) {
  throw new Error("entry must be 1-199 characters with no trailing whitespace");
}
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, sentence + "\n", "utf8");
console.log(`wrote ${outputPath}`);
console.log(`length: ${sentence.length}`);
