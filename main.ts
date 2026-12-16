// main.ts — resolves the output path, validates the bounty sentence, creates
// any missing parent directories, writes the sentence plus a trailing newline,
// and prints the sentence length along with the path it wrote to.

import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";
import { validateSentence } from "./validate.ts";
import { banner, formatBytes, formatCount } from "./log.ts";

const DEFAULT_OUTPUT_PATH: string = "/output/entry.txt";

// MAKEFUN_OUTPUT wins when it is set to a non-empty value; otherwise the
// program falls back to /output/entry.txt so the bounty artifact always lands.
function resolveOutputPath(): string {
  const configured = process.env.MAKEFUN_OUTPUT;
  if (configured !== undefined && configured.length > 0) {
    return configured;
  }
  return DEFAULT_OUTPUT_PATH;
}

function main(): void {
  const outputPath = resolveOutputPath();
  validateSentence(SENTENCE);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, SENTENCE + "\n", "utf8");
  console.log(banner("makefun entry"));
  console.log(`${outputPath} (${formatBytes(statSync(outputPath).size)})`);
  console.log(`entry length: ${formatCount(SENTENCE.length)}`);
}

main();