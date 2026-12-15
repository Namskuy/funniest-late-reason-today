// One Line: The Funniest Reason You Are Running Late Today
// Gate: write /output/entry.txt, UTF-8, 1-200 characters, single line.
// Funnel winner (see FUNNEL.md): politeness escalates into employment —
// holding a cafe door for one man becomes a tipped Saturday shift.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I'm late — I held Café Luna's door at 8:20 for one man, then his running club, then a pram, then the man again with coffees; he tipped me $5 and offered me the Saturday shift.";

const chars = [...entry].length;
if (chars < 1 || chars > 200 || entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error(`entry violates gate: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts characters, and the line must land
// exactly as written in FUNNEL.md (175 chars). Never chmod the output dir.
writeFileSync(join(outDir, "entry.txt"), entry, { encoding: "utf8" });
