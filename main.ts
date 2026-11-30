// Funniest Robot Vacuum Dating Bio — make.fun entry.
// Writes the vacuum's own one-line dating-app bio to
// <MAKEFUN_OUTPUT_DIR>/entry.txt. Node standard library only, offline,
// deterministic: the same bytes on every run.
//
// The bio is composed from three beats, the way a dating profile reads:
// the hook (what I am looking for), the confession (the sock), and the
// punchline (home vs. dock). The program enforces the competition's gate
// itself — 1 to 160 characters, not only whitespace — before writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Beat 1 — the hook: a vacuum's idea of a good partner is one who
// leaves crumbs. Beat 2 — the confession: the sock it ate. Beat 3 —
// the turn: "come home" corrected to "dock", because home for a vacuum
// is a charging dock, and loyalty is its best quality.
const BEATS: string[] = [
  "Looking for someone who leaves crumbs and doesn't mind that I ate their favourite sock.",
  "I'll always come home to you.",
  "I mean, I always dock.",
];

const MAX_CHARS = 160;

function composeBio(beats: string[]): string {
  return beats.join(" ");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  const bio = composeBio(BEATS);
  const chars = [...bio].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`bio is ${chars} characters, outside the 1-${MAX_CHARS} gate`);
  }
  if (!bio.trim()) {
    throw new Error("bio is only whitespace");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), bio + "\n", "utf8");
  console.log(`wrote entry.txt (${chars} chars): ${bio}`);
}

main();
