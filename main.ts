// The Monday Morning Commit Message — make.fun entry (account 1).
// The message lives in one-line.txt; this program copies it verbatim to
// /output/entry.txt, where the sealed scorer reads it. It never prints
// anything else to the output file: the console echo is only for humans.
// Gate for this bounty: 1 to 200 characters, a single line, no control
// characters. Characters are counted per Unicode code point, the way
// the gate counts them, not per UTF-16 unit.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 200;

function fail(message: string): never {
  throw new Error(message);
}

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "one-line.txt"), "utf8").trim();
const chars = Array.from(line);

if (chars.length < 1 || chars.length > MAX_CHARS) {
  fail(`entry must be 1-${MAX_CHARS} characters, got ${chars.length}`);
}
if (line.trim().length === 0) {
  fail("entry must not be only white space");
}
if (line.includes("\n") || line.includes("\r")) {
  fail("entry must be a single line");
}
for (const ch of chars) {
  const code = ch.codePointAt(0)!;
  if (code < 0x20 || code === 0x7f) {
    fail("entry must not contain control characters");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");

const written = readFileSync(target, "utf8");
if (written !== line) {
  fail("entry.txt does not match one-line.txt");
}

console.log(line);
