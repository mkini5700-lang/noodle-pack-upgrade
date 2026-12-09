// One Instant Noodle Pack, One Genius Upgrade
// Writes one sentence (1-180 chars) naming the single best real-world
// upgrade that turns a packet of instant noodles into a restaurant-grade bowl.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 180;
const ENTRY_FILE = "entry.txt";

// Final line: "swirl" is the active, sensory verb; one upgrade only
// (peanut butter + chilli oil as a single dan-dan move), vivid payoff.
const UPGRADE_LINE =
  "Swirl a spoonful of peanut butter and chilli oil through the broth — it turns thin soup into a silky, nutty dan-dan sauce that clings to every noodle.";

function entryDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function checkLine(line: string): void {
  const size = [...line].length;
  if (size < MIN_CHARS || size > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${size}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim() !== line) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function main(): void {
  checkLine(UPGRADE_LINE);
  const dir = entryDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, ENTRY_FILE);
  writeFileSync(target, UPGRADE_LINE, "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== UPGRADE_LINE) {
    throw new Error("written entry does not match");
  }
  console.log(`wrote ${[...UPGRADE_LINE].length} chars to ${target}`);
}

main();
