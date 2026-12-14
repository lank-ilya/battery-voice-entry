// The phone battery at 3%: a deadpan witness to the whole day, summing
// up every choice that led here in 25 words or fewer.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "3% left. You filmed a sunset in 4K, walked past two chargers, then opened Maps to get home. I did my part.";

if (!line.trim()) {
  throw new Error("entry line must be non-empty");
}
if (line.length > 200) {
  throw new Error(`entry line must be at most 200 characters, got ${line.length}`);
}
if (line.trim().split(/\s+/).length > 25) {
  throw new Error("entry line must be at most 25 words");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
