// Entry for make.fun's "Funniest Late Excuse: One Sentence, Judged".
//
// The whole entry is one line, kept below as a constant: a late excuse
// for a meeting -- 47 minutes late because the satnav routed the speaker
// through a wedding, a police escort and a goose funeral, and the goose's
// family made them stay to give the eulogy. This program's only job is
// to write those exact bytes to /output/entry.txt, so every run -- the
// grader's included -- produces the identical file. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Sorry I'm 47 minutes late: my satnav rerouted me through a 200-guest wedding, a police escort and a goose funeral, and the goose's family made me stay to give the eulogy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// A courtesy self-check against the gate's limit (1 to 199 characters).
// The gate, not this program, has the final word; this only warns on
// stderr when the line is already past it.
if (LINE.length < 1 || LINE.length > 199) {
  console.error(`entry line is ${LINE.length} characters, outside 1..199`);
}
