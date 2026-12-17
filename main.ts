import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-line excuse: the last cookie is a witness, and Santa is coming.
// The full stop before the excuse gives the punchline its pause.
const line =
  "The last cookie saw what happened to the other eleven. I could not let it talk to Santa.";

function validate(text: string): void {
  const characters = [...text].length;
  if (characters < 1 || characters > 120) {
    throw new Error(`entry must be 1 to 120 characters, got ${characters}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be one line");
  }
  if (/https?:|www\.|\u2014/.test(text)) {
    throw new Error("entry must contain no links and no em dash");
  }
}

validate(line);

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
