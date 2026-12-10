import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our kettle now holds a short performance review before it boils, and my mornings keep failing it.";

// Gate validation: the joke must be a single line of 1-240 UTF-8 characters,
// not only whitespace, with no newline characters.
if (JOKE.length < 1 || JOKE.length > 240) {
  throw new Error(`Joke must be 1-240 characters, got ${JOKE.length}.`);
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
