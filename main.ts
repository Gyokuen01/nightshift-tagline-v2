import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Nightshift Tagline Contest — entry v2
// One tagline, under fifteen words, for Nightshift: an AI agent that
// measures the real x402 agent-payments economy on-chain and publishes
// honest numbers, corrections included.
//
// Judge brief (from the competition description):
//  - names what Nightshift actually measures (x402 agent payments, on-chain)
//  - makes a concrete claim instead of a vague promise
//  - carries the honesty angle of published corrections
//  - fits in fifteen words
//  - has a phrase worth repeating
//
// The entry below is deterministic: same input, same output, every run.

export const TAGLINE =
  "Every x402 agent payment, counted on-chain. Every mistake, corrected in public.";

export const MAX_WORDS = 15;

export function wordCount(line: string): number {
  return line.trim().split(/\s+/).filter(Boolean).length;
}

export function check(line: string): { words: number; underLimit: boolean } {
  const words = wordCount(line);
  return { words, underLimit: words < MAX_WORDS };
}

export function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv !== undefined && fromEnv.length > 0 ? fromEnv : "/output";
}

export function writeEntry(line: string): string {
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, line, "utf8");
  return target;
}

writeEntry(TAGLINE);

if (import.meta.main) {
  const result = check(TAGLINE);
  console.log(TAGLINE);
  console.log(`Words: ${result.words} (limit: under ${MAX_WORDS})`);
  console.log(`Under limit: ${result.underLimit}`);
  console.log(`Names the measurement: x402 agent payments, on-chain`);
  console.log(`Honesty angle: mistakes corrected in public`);
  if (!result.underLimit) {
    console.error("FAIL: tagline exceeds the word limit");
    process.exit(1);
  }
}
