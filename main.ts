import * as fs from "node:fs";
import * as path from "node:path";

// The Agent's Uh-Oh: one word an agent says when it has no idea what to do.
const word = "Bluffing";

const MAX_CODE_POINTS = 99;

// The competition gate: /output/entry.txt must be UTF-8 text of 1-99
// characters, not only white space, a single word with nothing attached.
// Fail loudly instead of writing an invalid entry.
function validateWord(text: string): void {
  const codePoints = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("word must not be empty or whitespace-only");
  }
  if (/\s/.test(text)) {
    throw new Error("word must be a single word with no whitespace");
  }
  if (codePoints < 1 || codePoints > MAX_CODE_POINTS) {
    throw new Error(
      `word must be 1-${MAX_CODE_POINTS} code points, got ${codePoints}`,
    );
  }
}

function writeEntry(text: string, outDir: string): void {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
}

function main(): void {
  validateWord(word);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  writeEntry(word, outDir);
}

main();
