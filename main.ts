import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "The crosswalk countdown hits zero, the green man steps out of his box, and my shadow follows him home.";

function ensureDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
}

function writeFileAtomic(filePath: string, content: string): void {
  writeFileSync(filePath, content, "utf8");
}

function readAndVerify(filePath: string, expected: string): number {
  const actual = readFileSync(filePath, "utf8");
  if (actual !== expected) {
    throw new Error("Self-check failed: written content does not match constant");
  }
  return expected.length;
}

function run(outputDir: string): void {
  const filePath = join(outputDir, "entry.txt");
  ensureDir(outputDir);
  writeFileAtomic(filePath, ENTRY);
  const charCount = readAndVerify(filePath, ENTRY);
  console.error(`Character count: ${charCount}`);
}

run(process.env.MAKEFUN_OUTPUT_DIR || "/output");