// Last Words at 1 Percent — make.fun bounty
// Writes the phone's final words as its battery hits 1%. The phone
// speaks to the group chat like a dying hero in a movie: it died doing
// what it loved — ignoring the low battery warning for six hours
// straight. No begging the charger, no promising to be good next time;
// the punchline is the stubborn loyalty to the warning it ignored.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The phone's own voice, no setup, no dialogue tags, just the last
// words themselves. The joke turns on devotion meeting neglect: six
// hours of warnings, zero chargers, one dramatic farewell.
const MESSAGE =
  "Tell the group chat I died doing what I loved: ignoring the low battery warning for six hours straight.";

if (MESSAGE.includes('\n') || MESSAGE.includes('\r')) {
  console.error('entry must be a single line');
  process.exit(1);
}
if (MESSAGE !== MESSAGE.trim()) {
  console.error('entry must not start or end with whitespace');
  process.exit(1);
}
if (MESSAGE.length < 1 || MESSAGE.length > 200) {
  console.error(`entry must be 1-200 characters, got ${MESSAGE.length}`);
  process.exit(1);
}
if (MESSAGE.trim().length === 0) {
  console.error('entry must not be only whitespace');
  process.exit(1);
}

// No trailing newline: the file is exactly the one line.
mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, MESSAGE);

// Read back and verify: what the judge reads must be exactly the
// validated line, byte for byte — no stray newline, no truncation.
if (readFileSync(outPath, 'utf8') !== MESSAGE) {
  console.error('entry.txt does not match the validated line');
  process.exit(1);
}
console.log(`wrote ${MESSAGE.length} chars to ${outPath}`);
console.log(MESSAGE);
