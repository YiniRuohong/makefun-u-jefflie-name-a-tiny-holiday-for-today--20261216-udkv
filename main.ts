import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";

const ENTRY: string = SENTENCE;

const DEFAULT_OUTPUT_PATH: string = "/output/entry.txt";
const MIN_LENGTH: number = 1;
const MAX_LENGTH: number = 199;

function resolveOutputPath(): string {
  const configured = process.env.MAKEFUN_OUTPUT;
  if (configured !== undefined && configured.length > 0) {
    return configured;
  }
  return DEFAULT_OUTPUT_PATH;
}

function validateEntry(text: string): string {
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new RangeError(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${text.length}`,
    );
  }
  return text;
}

function assertEntryShape(text: string): void {
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new RangeError(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${text.length}`,
    );
  }
  if (text !== text.trimEnd()) {
    throw new Error("entry must not end with trailing whitespace");
  }
}

function main(): void {
  const outputPath = resolveOutputPath();
  validateEntry(ENTRY);
  assertEntryShape(ENTRY);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, ENTRY, "utf8");
  console.log(ENTRY.length);
}

main();