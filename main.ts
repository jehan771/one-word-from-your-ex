// One Word From Your Ex — entry program (Node 22, TypeScript run as-is).
// Writes exactly one word to /output/entry.txt: the word an ex would use
// to describe the entrant. No network, no secrets, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

// The chosen word: "almost".
// One word that carries a whole sentence — "he was almost the one,
// almost enough, almost grown up." It stings because it is true,
// lands instantly, and no near synonym ("nearly", "close") keeps its edge.
const WORD = "almost";

// Self-check against the sealed gate before writing: the artifact must be
// UTF-8 text of 1 to 24 characters, not only white space, and exactly one
// word (no spaces, no punctuation, no trailing newline).
const chars = [...WORD];
if (chars.length < 1 || chars.length > 24) {
  throw new Error(`word must be 1-24 characters, got ${chars.length}`);
}
if (/\s/.test(WORD) || /[^\p{L}]/u.test(WORD)) {
  throw new Error("word must be a single plain word");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
