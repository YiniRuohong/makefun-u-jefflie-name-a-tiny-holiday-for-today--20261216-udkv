export const MIN_LENGTH: number = 1;
export const MAX_LENGTH: number = 199;

export function validateSentence(text: string): string {
  if (text.length < MIN_LENGTH) {
    throw new Error("sentence must not be empty");
  }
  if (text.length > MAX_LENGTH) {
    throw new Error(
      `sentence must be at most ${MAX_LENGTH} characters, got ${text.length}`,
    );
  }
  if (text !== text.trimEnd()) {
    throw new Error("sentence must not end with trailing whitespace");
  }
  return text;
}