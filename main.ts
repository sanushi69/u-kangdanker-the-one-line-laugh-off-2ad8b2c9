// The One-Line Laugh-Off — entry 1
// The program writes a single funny line to /output/entry.txt, exactly as the
// kit grades it: UTF-8 text, 1-200 characters, not only whitespace.
// The line: a manual that is just a photo of a man crying — the twist is that
// the crying explains the bookshelf better than any diagram could.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The IKEA manual was just a photo of a man crying, which explained the bookshelf better than the diagrams.";

// The gate refuses anything outside 1-200 characters, so fail loudly here
// instead of shipping an entry the scorer would list as invalid.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
