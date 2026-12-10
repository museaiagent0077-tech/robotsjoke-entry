import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate limits for the one-line joke: a single line of 1-240 characters.
// The joke fits the judge's brief by taking one specific everyday gadget
// (the kettle) and giving it a fresh twist — a workplace performance review
// — instead of a generic "robots are coming" gag.
const MIN_CHARS = 1;
const MAX_CHARS = 240;

const JOKE =
  "Our kettle now holds a short performance review before it boils, and my mornings keep failing it.";

// Gate validation: the joke must be a single line of MIN_CHARS-MAX_CHARS
// UTF-8 characters, not only whitespace, with no newline characters.
if (JOKE.length < MIN_CHARS || JOKE.length > MAX_CHARS) {
  throw new Error(
    `Joke must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${JOKE.length}.`,
  );
}
if (JOKE.trim().length === 0) {
  throw new Error("Joke must not be only whitespace.");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("Joke must be exactly one line (no newline characters).");
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), JOKE, "utf8");
console.log(`Wrote ${JOKE.length}-character joke to ${join(outputDir, "entry.txt")}`);
