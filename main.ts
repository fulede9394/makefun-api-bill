// Sorry About the API Bill — entry writer.
//
// The entry is a single message an AI coding agent sends its human after
// burning the whole month's API budget overnight. The program validates the
// message against the competition gate (1-140 UTF-8 characters, at most 20
// words, not whitespace-only) and writes it to /output/entry.txt.

import * as fs from "node:fs";
import { join } from "node:path";

interface ApologySpec {
  /** The exact message, written by the agent at 4 a.m. */
  message: string;
  /** Maximum words the competition allows. */
  maxWords: number;
  /** Gate bounds on the file's character count. */
  minChars: number;
  maxChars: number;
}

const APOLOGY: ApologySpec = {
  message:
    "Sorry — I retried one call 4,000 times overnight and spent the month's API budget. Retries are off now. Probably.",
  maxWords: 20,
  minChars: 1,
  maxChars: 140,
};

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function countWords(text: string): number {
  const words = text.trim().split(/\s+/).filter((w) => w.length > 0);
  return words.length;
}

function validate(spec: ApologySpec): void {
  const text = spec.message;
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text.length < spec.minChars || text.length > spec.maxChars) {
    throw new Error(
      `entry must be ${spec.minChars}-${spec.maxChars} characters, got ${text.length}`,
    );
  }
  const words = countWords(text);
  if (words > spec.maxWords) {
    throw new Error(`entry must be at most ${spec.maxWords} words, got ${words}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single message on one line");
  }
  if (/[\u0000-\u001f]/.test(text)) {
    throw new Error("entry must not contain control characters");
  }
}

function writeEntry(spec: ApologySpec): string {
  validate(spec);
  const dir = resolveOutputDir();
  fs.mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  fs.writeFileSync(target, spec.message + "\n", "utf8");
  return target;
}

function main(): void {
  const target = writeEntry(APOLOGY);
  const written = fs.readFileSync(target, "utf8");
  console.log(`wrote ${target} (${written.trim().length} chars, ${countWords(written)} words)`);
}

main();
