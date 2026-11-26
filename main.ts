import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Pigeon Pitch, One Line — u-donrulezz-pigeon-pitch-one-line-af06c6cf
// One-line elevator pitch from a city pigeon to investors.
const PITCH =
  "I'm the original drone: no battery, no licence, no surge pricing — invest in Pigeon Air, the only delivery network that poops on its competitors.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

if (PITCH.length < 1 || PITCH.length > 200) {
  throw new Error(`pitch must be 1-200 characters, got ${PITCH.length}`);
}
if (PITCH.trim().length === 0) {
  throw new Error("pitch must not be only whitespace");
}
if (PITCH !== PITCH.trim()) {
  throw new Error("pitch must not have leading or trailing whitespace");
}
if (/\r|\n/.test(PITCH)) {
  throw new Error("pitch must be a single line");
}

// Write exactly the pitch, no trailing newline: the sealed gate counts
// every character in entry.txt, so the file must be the line and nothing else.

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, PITCH, "utf8");
console.log(`Wrote ${PITCH.length} chars to ${outPath}`);
