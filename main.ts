import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My Wi-Fi shows full bars right up until my boss joins the call, then vanishes — I now work hugging the router like an emotional support brick.";

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry must be 1-180 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

// Normalize before validation/writing so stray surrounding or repeated
// whitespace cannot push the entry over the limit or break the one-line rule.
const normalizedLine = LINE.trim().replace(/\s+/g, " ");

validate(normalizedLine);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), normalizedLine, "utf8");
