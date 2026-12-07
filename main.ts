// The GPS Has No Idea Where You Are — entry program.
// Writes exactly one joke: a single line of dialogue in the voice of a
// GPS unit speaking to a driver who is completely lost.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "You have arrived at your destination. It is a cornfield. I am as surprised as you are.";

// One line, no trailing newline: the gate counts every character (1-200).
const line = JOKE.replace(/\s+/g, " ").trim();
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
