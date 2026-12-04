import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = join(import.meta.dirname, '..');

function filesIn(dir) {
  return readdirSync(join(root, dir), { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? filesIn(join(dir, entry.name)) : [join(dir, entry.name)]
  );
}

test('Offline-Speicher (sw.js) enthält alle App-Dateien', () => {
  const sw = readFileSync(join(root, 'sw.js'), 'utf8');
  const needed = [...filesIn('js'), ...filesIn('data'), ...filesIn('css'), ...filesIn('icons')].map(
    (f) => './' + relative('.', f).replaceAll('\\', '/')
  );
  const missing = needed.filter((f) => !sw.includes(`'${f}'`));
  assert.deepEqual(missing, [], 'Diese Dateien fehlen in FILES in sw.js');
});
