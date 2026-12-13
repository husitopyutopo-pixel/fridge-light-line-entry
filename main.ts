// Fridge-light one-liner for "Your Fridge Light Saw Everything at 3 A.M."
// Gate: /output/entry.txt must be UTF-8, 1 to 160 characters, non-blank, single line.
// Determinism: the line is fixed text below; no input, randomness, clock, or network.
// The line is spoken by the fridge light, names cold lasagna, gives the excuse,
// names the cat as the one blamed at breakfast, and turns on its final clause.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "Your fridge light here: at 3 a.m. you scooped cold lasagna from the dish, whispering 'just one bite' — at breakfast you'll blame the cat, who was asleep.";

if (line.length < 1 || line.length > 160 || line.trim().length === 0 || line.includes("\n")) {
  throw new Error("Gate failed: entry must be 1 to 160 characters, non-blank, single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
