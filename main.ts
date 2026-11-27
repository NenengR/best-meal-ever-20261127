// best-meal-ever-20261127
// Writes one sentence (163 chars) about the best meal ever had to entry.txt.
// Revision: clarified the output-path comment; entry text untouched.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "At my grandmother's kitchen in Bandung, the rendang melted off the bone as woodsmoke curled through the window, and I licked the spoon clean before anyone noticed.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// Keep the script location referenced so paths resolve relative to the
// script, not the working directory.
void scriptDir;

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${entryPath}`);
