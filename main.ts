import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The Forget-Me-Knot is a shoelace that unties itself so you never forget to tie your shoes. I've fallen nine times today and remembered every one. Investors, retention!";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY);
