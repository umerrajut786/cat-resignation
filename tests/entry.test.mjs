import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const expected = 'Dear Management, I resign: after years of 6am wake-up calls, my performance review still called me \'aloof,\' and dinner was late again. The Cat';
test('writes the exact entry within 200 characters', () => {
  const outputDir = mkdtempSync(join(tmpdir(), 'entry-'));
  const run = spawnSync(process.execPath, [join(root, 'main.ts')], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir }, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(readFileSync(join(outputDir, 'entry.txt'), 'utf8'), expected + '\n');
  assert.ok(expected.length <= 200, `${expected.length} chars`);
  assert.ok(expected.split(/\s+/).length <= 25, 'word cap');
  for (const cue of ['I resign', '6am', 'performance review', 'dinner was late']) assert.ok(expected.includes(cue), cue);
});
