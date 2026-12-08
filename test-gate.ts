// test-gate.ts — checks /output/entry.txt against the Friday Hotfix gate:
// UTF-8 text, 1-100 chars, not only whitespace, single line, no trailing newline.
import { readFileSync } from "node:fs";

const raw = readFileSync("/output/entry.txt");
const text = raw.toString("utf8");

let pass = 0;
let fail = 0;
function check(name: string, ok: boolean, detail = "") {
  if (ok) {
    pass++;
    console.log(`PASS  ${name}${detail ? ` (${detail})` : ""}`);
  } else {
    fail++;
    console.log(`FAIL  ${name}${detail ? ` (${detail})` : ""}`);
  }
}

check("UTF-8 decodable", Buffer.from(text, "utf8").toString("utf8") === text);
check("1-100 chars", text.length >= 1 && text.length <= 100, `got ${text.length}`);
check("not only whitespace", text.trim().length > 0);
check("single line", !text.includes("\n") && !text.includes("\r"));
check("no trailing newline", !text.endsWith("\n"));
check(
  "matches source entry.txt",
  text === readFileSync(new URL("./entry.txt", import.meta.url), "utf8"),
);

console.log(`\n${pass}/${pass + fail} checks passed`);
if (fail > 0) process.exit(1);
