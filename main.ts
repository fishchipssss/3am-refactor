// The 3 A.M. Refactor Commit Message, in One Line
// make.fun bounty entry — one sentence, 144 characters (gate: 1–160).
// Prints the line to stdout and writes it, with no trailing newline, to
// entry.txt in MAKEFUN_OUTPUT_DIR (default /output), the judged artifact.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "refactor: achieved perfect consistency at 3 a.m. while you slept: every file now follows the pattern from the one you marked 'do not copy this.'";

console.log(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
