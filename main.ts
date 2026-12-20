// Why Is the Phone Shouting — mom's first text message.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// All caps throughout because she has not found the caps key yet;
// the last sentence asks the phone itself for help.
const entry =
  'HELLO SWEETIE THIS IS MOM. WHY IS THE PHONE SHOUTING. ' +
  'CALL ME. ALSO HOW DO I STOP SHOUTING';

// Brief cap: at most 120 characters.
const cap = 120;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
