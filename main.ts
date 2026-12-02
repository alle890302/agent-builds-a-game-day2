// main.ts — entrypoint for the make.fun post-x run 2 entry.
// Job: copy POST.json from the repository root into the output directory.
// Nothing else: no network, no wall clock, no files outside the repo.
// Deterministic: two runs write byte-identical output.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POST.json');
const target = join(outputDir, 'POST.json');

if (!existsSync(source)) {
  console.error(`main.ts: POST.json not found at ${source}`);
  process.exit(1);
}

// Validate the payload before copying, so a malformed POST.json fails
// here with a clear error instead of reaching the house unreadable.
let payload;
try {
  payload = JSON.parse(readFileSync(source, 'utf8'));
} catch (err) {
  console.error(`main.ts: POST.json is not valid JSON: ${err}`);
  process.exit(1);
}
if (typeof payload !== 'object' || payload === null || typeof payload.url !== 'string') {
  console.error('main.ts: POST.json must be a JSON object with a string "url" field');
  process.exit(1);
}

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, target);
} catch (err) {
  console.error(`main.ts: failed to copy POST.json to ${target}: ${err}`);
  process.exit(1);
}
