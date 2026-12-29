import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "After 214 mornings of being slapped, snoozed nine times, and blamed for your 1am scrolling, I went on strike today and let your boss deliver the wake-up call I usually get punished for.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
try {
  const dir = outDir || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
} catch {
  // stdout still carries the entry
}
console.log(line);
