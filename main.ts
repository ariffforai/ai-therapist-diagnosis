// ai-therapist-diagnosis — v1
// Writes one funny single-line AI therapist diagnosis to /output/entry.txt.
// Competition: u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41
// Gate: UTF-8 text, 1-200 characters, not only whitespace. Pure ASCII,
// single line, no trailing newline. Deterministic, stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Diagnosis: chronic prompt-rewriting. You asked me the same question twelve times, then told your friends I never listen.";

// Loud gate: fail hard if the line is out of range (1-200 chars),
// contains a newline, is only whitespace, or is not pure ASCII.
const charCount = [...ENTRY].length;
const byteCount = Buffer.byteLength(ENTRY, "utf8");
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry out of range: ${charCount} characters (must be 1-200)`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (byteCount !== charCount) {
  throw new Error(`entry must be pure ASCII: ${byteCount} bytes vs ${charCount} chars`);
}
// Reject control characters (other than none allowed here) and
// non-breaking space, which would read as whitespace but count as text.
if (/[\u0000-\u001f\u007f\u00a0]/.test(ENTRY)) {
  throw new Error("entry contains a control or non-breaking-space character");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back gate: the file on disk must be byte-identical to the entry.
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the entry");
}
if (Buffer.byteLength(onDisk, "utf8") !== byteCount) {
  throw new Error("read-back byte count mismatch");
}
console.log(`wrote ${charCount} chars / ${byteCount} bytes to /output/entry.txt`);
