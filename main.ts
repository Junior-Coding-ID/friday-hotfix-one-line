// friday-hotfix v1 — writes the FINAL LOCK commit message to /output/entry.txt.
// The text lives in entry.txt next to this file and is copied byte-for-byte;
// this program never invents, edits, or re-derives the text at run time.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDir, "entry.txt");
const outputPath = "/output/entry.txt";

const text = readFileSync(sourcePath, "utf8");

if (text.length < 1 || text.length > 100) {
  throw new Error(`entry length ${text.length} outside gate 1-100 chars`);
}
if (!text.trim()) {
  throw new Error("entry is only whitespace");
}
const byteLen = Buffer.byteLength(text, "utf8");
if (byteLen > 100) {
  throw new Error(`entry is ${byteLen} bytes, gate allows at most 100 chars`);
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line with no newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, text, "utf8");
console.log(`wrote ${text.length} chars to ${outputPath}`);
