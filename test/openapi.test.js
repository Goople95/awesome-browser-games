// The API is two files in public/. public/openapi.json describes them, and these tests keep it true.
import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { handle } from '../src/index.js';
import { differs, doc } from './described.js';

const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');

test('both files are as described', () => {
  expect(Object.keys(doc.paths)).toEqual(['/catalog.json', '/kinds.json']);
  for (const [path, { get }] of Object.entries(doc.paths)) {
    expect(differs(JSON.parse(read(`public${path}`)), get.responses[200].content['application/json'].schema)).toEqual([]);
  }
  expect(read('public/llms.txt')).toContain('https://games.flisk.si/openapi.json');
});

test('an unknown /v1 address answers 404 as JSON, and the Worker is asked before the page', async () => {
  for (const path of ['/v1', '/v1/nothing']) {
    const res = await handle(new Request(`https://games.flisk.si${path}`), { PUBLIC_ORIGIN: 'https://games.flisk.si' });
    expect([path, res.status, await res.json()]).toEqual([path, 404, { error: 'not found' }]);
  }
  expect(Bun.TOML.parse(read('wrangler.toml')).assets.run_worker_first).toEqual(expect.arrayContaining(['/v1', '/v1/*']));
});
