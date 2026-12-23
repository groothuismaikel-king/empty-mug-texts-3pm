// What Your Empty Mug Texts You at 3 PM — one text, first person,
// from an empty desk mug begging its drinker for an afternoon refill.
// Gate: 1-160 characters. This line is 143 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "3pm. I'm empty. You said 'one more' at 10:47, then held me through two meetings like a prop. Refill me, or stop holding me like we're together.";

// Verified locally: 143 characters, inside the 1-160 gate with margin.
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} outside 1-160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
