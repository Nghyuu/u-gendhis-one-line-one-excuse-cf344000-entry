import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// One funny sentence excusing another delay at the game studio.
// The NPCs have unionised, and the villagers refuse to work until
// their demands are met — so the game cannot ship.
const excuse =
  "We regret to announce another delay: the NPCs have unionised, and until we meet their demands, not one villager will stand in the rain pretending to be busy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The gate allows 1–200 characters; refuse to write a line that fails it.
if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`excuse is ${excuse.length} characters, outside the 1-200 range`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, excuse, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // The file is already written; a chmod failure is not fatal.
}
