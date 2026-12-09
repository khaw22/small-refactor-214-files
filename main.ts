// Small Refactor, 214 Files, One Line — a make.fun program/v1 entry.
//
// The whole program is a line writer: it writes one commit message to
// /output/entry.txt, exactly as the harness contract requires (UTF-8
// text, 1-140 characters, a single line, no trailing newline so the
// byte count stays tight).
//
// The line itself is written in commit voice: a conventional-commit
// prefix, the words "small refactor" said with a straight face, and
// the scale of the change admitted only inside the parentheses — one
// renamed variable, 214 files, and a "(probably)" doing the hedging
// an AI agent would do.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "refactor: small refactor, renamed one variable (214 files, behavior unchanged, probably)";

// Second-pass hardening: validate the line against the harness gate
// (UTF-8 text, 1-140 characters, a single non-blank line) before
// writing, so a future edit to LINE fails loudly here instead of
// scoring a silent 0 at grading.
function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${chars}`);
  }
  if (line.trim() === "" || line.includes("\n")) {
    throw new Error("entry line must be a single non-blank line");
  }
}

assertGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(LINE);
