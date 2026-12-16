import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";
import { validateSentence } from "./validate.ts";

const ENTRY: string = SENTENCE;

const DEFAULT_OUTPUT_PATH: string = "/output/entry.txt";

function resolveOutputPath(): string {
  const configured = process.env.MAKEFUN_OUTPUT;
  if (configured) {
    return configured;
  }
  return DEFAULT_OUTPUT_PATH;
}

function main(): void {
  const outputPath = resolveOutputPath();
  validateSentence(ENTRY);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, ENTRY, "utf8");
  console.log(ENTRY.length);
}

main();