// One line of advice for someone starting over.
// Writes the line to /output/entry.txt and nothing else.
// No network, no clock, no randomness: the same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Pick the smallest thing you can finish before lunch, and let finishing it be the proof you can begin again.";

// The gate allows 1–120 UTF-8 characters, not only whitespace.
// Fail loudly here instead of shipping an entry the gate would refuse.
const length = Buffer.byteLength(LINE, "utf8");
if (length < 1 || length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${length} bytes, outside the 1–120 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
