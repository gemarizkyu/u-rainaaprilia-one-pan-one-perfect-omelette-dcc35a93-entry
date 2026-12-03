// One Pan, One Perfect Omelette — make.fun entry program.
//
// This program is the whole entry. It loads the complete omelette
// recipe stored beside it in recipe.txt and writes that text,
// unchanged, to /output/entry.txt, where the sealed gate scorer
// reads it.
//
// The recipe lives in recipe.txt so the text the judge sees is exactly
// the text reviewed in this repository. Nothing is generated at run
// time: no model call, no randomness, no clock. Every run writes the
// same bytes, so the replay matches the live run exactly.
//
// The recipe in one paragraph: three eggs whisked with cold water,
// cooked in nutty brown butter with crisp sage, folded around torn
// burrata, and finished with chives and hot honey — fluffy and golden
// because the pan comes off the heat while the top is still wet. Two
// variations (smoky tomato, green garden) and three tips close it out,
// all inside the 1000-character gate at 996 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The grader mounts a fresh /output; MAKEFUN_OUTPUT_DIR lets a local
// run point at a scratch directory instead. It is only a path.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Resolve the recipe file from this module's own URL, never from the
// working directory, so the program works wherever the grader runs it.
const RECIPE_PATH = join(
  dirname(fileURLToPath(import.meta.url)),
  "recipe.txt",
);

const recipe = readFileSync(RECIPE_PATH, "utf8").replace(/\r?\n$/, "");

// Self-check before finishing: the gate wants UTF-8 text of 1-1000
// characters, not only whitespace. The recipe is 996 characters,
// so it passes with room to spare and no trimming at run time.
if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`recipe must be 1-1000 characters, got ${recipe.length}`);
}
if (!recipe.trim()) {
  throw new Error("recipe must not be only whitespace");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, recipe, "utf8");

// Read back and confirm the written bytes are exactly the recipe.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== recipe) {
  throw new Error("read-back mismatch: /output/entry.txt differs");
}

console.log(`wrote ${recipe.length} characters to ${OUTPUT_FILE}`);
