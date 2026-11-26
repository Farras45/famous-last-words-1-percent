// Famous Last Words at 1 Percent — the funniest one-line farewell a phone
// could say as its battery hits 1 percent. Writes the winning line (and
// nothing else, no trailing newline) to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";

// The winning line in three beats, each carrying its own concrete
// noun/number/name so the line lands on one read:
//   1. the secret kept — Sam, 3 a.m., his ex, 89 drafts;
//   2. the last merciful act — the phone deletes them at one percent;
//   3. the reframe — the cloud backup restores a brand-new draft, number 90.
const segments: string[] = [
  "I kept Sam's 3 a.m. texts to his ex, all 89 drafts he never sent.",
  "At one percent I delete them for him —",
  "and the cloud backup just restored draft number 90.",
];

function buildLine(parts: readonly string[]): string {
  const line = parts.join(" ");
  if (line.length < 1 || line.length > 199) {
    throw new Error(`entry line must be 1-199 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.trim() !== line) {
    throw new Error("entry line must be a single clean line");
  }
  return line;
}

const line = buildLine(segments);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
