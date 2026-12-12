// restart-popup-1212 — make.fun entry for "Restart Required to Update: The Honest One-Line Popup"
// Writes the single entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// The line is written exactly, with no trailing newline, and must be at most 199 characters.

import { mkdirSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Update ready: restart now and lose your 40 unsaved tabs, or wait and lose them later — either way, the tabs were never really yours.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const DEST = join(OUT_DIR, "entry.txt");

const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry line is ${chars} characters, outside the 1-199 limit`);
}

// The character count uses spread syntax on purpose: the em dash in the line
// is one character but three UTF-8 bytes, and a byte count would misjudge it.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(DEST, LINE, "utf8");
const out = statSync(DEST);
console.log(`wrote ${DEST} (${chars} characters, ${out.size} bytes)`);
