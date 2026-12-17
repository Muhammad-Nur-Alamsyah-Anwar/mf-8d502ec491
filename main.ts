import { mkdirSync, writeFileSync } from 'node:fs';

const OUTPUT_DIR = '/output';
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;
const FRIDGE_LINE =
  '@everyone, fourth door opening at 2 AM. I am not a fridge tonight, I am a nightlight with leftovers.';

function writeEntry(line: string): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, line, 'utf8');
}

writeEntry(FRIDGE_LINE);
