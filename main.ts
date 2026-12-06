// Nightshift tagline entry.
// Writes one original tagline (13 words, 88 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No network, no input files, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAGLINE =
  "Nightshift counts every x402 agent payment on-chain \u2014 real numbers, corrected in public.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer needs 1-100 chars and under 15 words.
if (TAGLINE.length < 1 || TAGLINE.length > 100 || TAGLINE.split(/\s+/).length >= 15) {
  throw new Error("tagline does not fit the gate");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TAGLINE + "\n", "utf8");
