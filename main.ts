// Why Is the Phone Shouting — entry for u-namduong-dev1809-mom-just-learned-to-text-the-one-f98f76f8
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised: all caps throughout, under the 120-character cap.
// One line, written once. The length guard keeps the entry inside the
// gate cap; the output directory honours MAKEFUN_OUTPUT_DIR for local runs.
const entry = 'HELLO SWEETIE THIS IS MOM. WHY IS THE PHONE SHOUTING. CALL ME. ALSO HOW DO I STOP SHOUTING';
// Brief caps the text at 120 characters.
const cap = 120;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
