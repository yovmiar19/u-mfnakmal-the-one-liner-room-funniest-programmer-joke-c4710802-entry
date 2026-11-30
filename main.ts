// The One-Liner Room: Funniest Programmer Joke
// Writes exactly one line of programmer comedy to /output/entry.txt.
// Node 22+, standard library only, no network at runtime.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I named my variable 'temp' in 2019 and I'm still using it because renaming it would be a breaking change.";

// Guard: the gate requires 1-140 characters, a single line, not only whitespace.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
