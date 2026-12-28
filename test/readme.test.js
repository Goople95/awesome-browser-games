// The README is an awesome list that GEL writes from the catalog (docs/adr/0003). These hold what it and the site need.
import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';

const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');

test('the list has its two markers once, in order', () => {
  expect(readme.split('<!-- games:start -->').length).toBe(2);
  expect(readme.split('<!-- games:end -->').length).toBe(2);
  expect(readme.indexOf('<!-- games:start -->')).toBeLessThan(readme.indexOf('<!-- games:end -->'));
});

test('the heading that the site links to is there', () => {
  expect(readme).toContain('\n## Add a game\n');
});
