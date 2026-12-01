// The Useless Invention Pitch Tank — entry program (Node 22, standard library only).
//
// Writes one line (145 characters) to /output/entry.txt, deterministically:
// the same bytes on every run. Nothing here reads the clock, the network or
// a random source. Outside the grader's container, MAKEFUN_OUTPUT_DIR stands
// in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The pitch: a pillow made of brick. It sells a named, made-up object with a
// plain everyday job (helping you sleep) that it fails to improve — it makes
// sleep impossible — and closes spoken to the investor, confident and a
// little desperate.
const ENTRY =
  "The SnoozeBrick is a pillow made of actual brick. You'll never oversleep again, because you'll never fall asleep. Investors, I need this to work.";

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${[...ENTRY].length} characters)`);
