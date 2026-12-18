// One Line: The Fridge at Midnight
// One sentence, at most 280 characters: the funniest take on
// opening the fridge at midnight.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// FreeAI's second opinion picked the "just water" candidate over
// the cake negotiation; tightened here so the fridge light is the
// only witness and "no witnesses" lands as the punchline.
const LINE =
  "At midnight, the fridge light watched me promise 'just water' — then leave with a full plate and no witnesses.";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-280 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("one sentence about the fridge, one line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt written (${LINE.length} chars) to ${outputDir}`);
