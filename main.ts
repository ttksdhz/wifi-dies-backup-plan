// Entry point: writes the Wi-Fi backup-plan line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const requireFromHere = createRequire(import.meta.url);
const generatorPath = join(dirname(fileURLToPath(import.meta.url)), "generator.js");
const { generateEntry } = requireFromHere(generatorPath) as {
  generateEntry: () => string;
};

const entry: string = generateEntry().trim();

if (typeof entry !== "string" || entry.length < 1 || entry.length > 280) {
  throw new Error("Entry must be between 1 and 280 characters.");
}

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
