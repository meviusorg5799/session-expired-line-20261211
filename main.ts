// SPDX-License-Identifier: MIT
// Entry for make.fun bounty u-azazex-your-session-has-expired-the-one-line-6bbcc24e:
// writes the one-line session-expired notice from entry.txt to /output/entry.txt.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
// Gate: one line, 1 to 199 characters (counted as Unicode code points),
// not only whitespace. A trailing newline in entry.txt is stripped;
// any other newline fails the one-line check.
const text = readFileSync(join(here, "entry.txt"), "utf8")
  .replace(/\r\n/g, "\n")
  .replace(/\n$/, "");
const charCount = [...text].length;
const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
if (text.includes("\n")) throw new Error("entry must be exactly one line");
if (charCount < 1 || charCount > 199) {
  throw new Error(`entry must be 1-199 characters, got ${charCount}`);
}
if (wordCount === 0) throw new Error("entry must not be only whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${charCount} characters (${wordCount} words) to ${join(outDir, "entry.txt")}`);
