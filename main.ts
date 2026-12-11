import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Your Dog's One-Line Yelp Review of Living With You.
// Bounty brief: one line, at most 199 characters — the review a dog would
// leave on Yelp for the experience of living with its human.
//
// This program emits exactly that single line (plus a trailing newline) to
// entry.txt inside the output directory.

// The entry text: two stars, and the dog is not being generous.
const ENTRY =
  "Two stars: the chef steals my kibble, calls it 'quality control,' and the ambiance is his guilt on a leash; portions criminal, I'd pee on the lease.";

// Write the entry to <entryDir>/entry.txt, creating the directory if needed.
const entryDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(entryDir, { recursive: true });
writeFileSync(join(entryDir, "entry.txt"), ENTRY + "\n", "utf8");
