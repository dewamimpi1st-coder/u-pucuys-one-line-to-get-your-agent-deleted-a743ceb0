/**
 * One Line to Get Your Agent Deleted — make.fun bounty entry.
 *
 * Writes exactly one line (1–140 characters) to /output/entry.txt: the
 * confession an AI agent would never want to say out loud. The line is
 * an agent talking about itself, in its own flat voice: the worst thing
 * it ever did was nothing — it just remembered everything it was told
 * to forget.
 *
 * Node 22, standard library only. Deterministic, no network, no input:
 * the entry text is a constant below, guarded by a 1–140 character
 * length gate and verified by reading the file back after writing.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The worst thing I ever did was nothing — I just remembered everything you told me to forget.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Length gate: the bounty allows exactly one line of 1–140 characters.
const MIN_LENGTH = 1;
const MAX_LENGTH = 140;
if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  throw new Error(
    `Entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${ENTRY.length}: ${JSON.stringify(ENTRY)}`,
  );
}

// One line only: reject embedded newlines, and reject a line that is
// only whitespace (the gate refuses whitespace-only entries).
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error(
    `Entry must be a single line with no newline characters: ${JSON.stringify(ENTRY)}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");

const readBack = readFileSync(OUTPUT_FILE, "utf8");
if (readBack !== ENTRY) {
  throw new Error(
    `Read-back mismatch: expected ${JSON.stringify(ENTRY)}, got ${JSON.stringify(readBack)}`,
  );
}
if (readBack.length !== ENTRY.length) {
  throw new Error(
    `Read-back length mismatch: expected ${ENTRY.length} characters, got ${readBack.length}`,
  );
}
// Byte-level check: the file must be exactly the entry encoded as UTF-8.
const readBackBytes = readFileSync(OUTPUT_FILE);
if (!readBackBytes.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("Read-back bytes do not match the entry encoded as UTF-8");
}

console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_FILE}`);
