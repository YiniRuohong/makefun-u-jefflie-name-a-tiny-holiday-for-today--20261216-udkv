import { validateSentence } from "./validate.ts";
import { SENTENCE } from "./sentence.ts";

type Case = {
  name: string;
  input: string;
  shouldThrow: boolean;
};

const TOO_LONG: string = "x".repeat(200);

const CASES: Case[] = [
  { name: "empty string is rejected", input: "", shouldThrow: true },
  { name: "200 characters is rejected", input: TOO_LONG, shouldThrow: true },
  { name: "trailing space is rejected", input: "hello ", shouldThrow: true },
  { name: "valid sentence is accepted", input: SENTENCE, shouldThrow: false },
];

let failures = 0;

for (const testCase of CASES) {
  let threw = false;
  let returned: string | undefined;
  try {
    returned = validateSentence(testCase.input);
  } catch {
    threw = true;
  }

  const ok = threw === testCase.shouldThrow && (threw || returned === testCase.input);
  if (ok) {
    console.log(`ok: ${testCase.name}`);
  } else {
    failures += 1;
    console.error(`FAIL: ${testCase.name}`);
  }
}

if (failures > 0) {
  console.error(`${failures} case(s) failed`);
  process.exitCode = 1;
} else {
  console.log("PASS");
}