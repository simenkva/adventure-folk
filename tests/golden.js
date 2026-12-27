/* Picture hashes. After an intended art change, run `npm run test:update` and
   review the diff of the golden files. */
import {createHash} from 'node:crypto';
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';

export function hash(...surfaces) {
  const h = createHash('sha256');
  for (const s of surfaces) h.update(s.data);
  return h.digest('hex').slice(0, 16);
}

export function matchesGolden(name, actual) {
  const file = new URL(`golden/${name}.json`, import.meta.url);
  if (process.env.UPDATE_GOLDEN) writeFileSync(file, JSON.stringify(actual, null, 2) + '\n');
  assert.ok(existsSync(file), `No golden file for ${name}. Run npm run test:update.`);
  assert.deepEqual(actual, JSON.parse(readFileSync(file, 'utf8')));
}
