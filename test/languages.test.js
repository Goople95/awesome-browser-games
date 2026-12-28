import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { canonicalOf } from '../public/address.js';
import { choiceCookies, LANGS, pickLang, split, translate } from '../public/lang.js';
import { OTHERS, pageOf } from '../scripts/pages.js';
import { safePath } from '../src/index.js';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

// Every text the site itself draws: t('…') in app.js and the marked words of index.html. Labels of kinds.json are translated too,
// but like a game's description a new one may wait in English, so that a contributor's pull request does not fail.
const used = new Set([
  ...[...read('public/app.js').matchAll(/\bt\('((?:[^'\\]|\\.)*)'/g)].map((m) => m[1].replace(/\\'/g, "'")),
  ...[...read('public/index.html').matchAll(/data-t(?:-label)?="([^"]*)"/g)].map((m) => m[1]),
  'All', 'New', 'Search',
]);

describe('the other languages (docs/adr/0004)', () => {
  test.each(OTHERS)('%s has every text of the site, with the same blanks to fill in', async (lang) => {
    const { text } = await import(`../public/i18n/${lang}.js`);
    expect([...used].filter((words) => !text[words])).toEqual([]);
    const blanks = (s) => (s.match(/\{\w+\}/g) || []).sort();
    for (const [english, other] of Object.entries(text)) expect(blanks(other)).toEqual(blanks(english));
  });

  test.each(OTHERS)('public/%s/index.html is what scripts/pages.js writes: run it after a change to index.html', async (lang) => {
    const html = read(`public/${lang}/index.html`);
    expect(html).toBe(await pageOf(lang));
    for (const code of [...Object.keys(LANGS), 'x-default']) expect(html).toContain(`rel="alternate" hreflang="${code}"`);
  });

  test('every page of the app has an address in every language', () => {
    const redirects = read('public/_redirects');
    for (const lang of OTHERS) for (const path of ['feed', 'saved', 'how', 'play/*']) expect(redirects).toContain(`\n/${lang}/${path} /${lang}/ 200\n`);
  });

  test('the address, then the earlier choice, then the browser, then English', () => {
    const all = { pathname: '/', search: '', cookie: 'a=1; flisk_lang=fr', languages: ['zh-CN', 'en'] };
    expect(pickLang({ ...all, pathname: '/zh/play/x' })).toBe('zh');
    expect(pickLang({ ...all, search: '?lang=en' })).toBe('en');
    expect(pickLang(all)).toBe('fr');
    expect(pickLang({ ...all, cookie: 'flisk_lang=fr; flisk_lang=en' })).toBe('en');
    expect(pickLang({ ...all, cookie: 'flisk_lang=de' })).toBe('zh');
    expect(pickLang({ languages: ['de-DE', 'fr-CA'] })).toBe('fr');
    expect(pickLang({ languages: ['de'] })).toBe('en');
    expect(pickLang({ search: '?lang=constructor' })).toBe('en');
  });

  test('a prefix is a language only when we have it', () => {
    expect(split('/fr/play/x')).toEqual(['fr', '/play/x']);
    expect(split('/zh/')).toEqual(['zh', '/']);
    expect(split('/play/zh')).toEqual(['', '/play/zh']);
    expect(split('/en/')).toEqual(['', '/en/']);
    expect(split('/constructor/x')).toEqual(['', '/constructor/x']);
  });

  test('each language has its own canonical address, and sign-in can return to it', () => {
    expect(canonicalOf('/', null, 'zh')).toBe('https://games.flisk.si/zh/');
    expect(canonicalOf('/play/x', { id: 'x' }, 'fr')).toBe('https://games.flisk.si/fr/play/x');
    expect(canonicalOf('/how', null, 'en')).toBe('https://games.flisk.si/how');
    expect(canonicalOf('/saved', null, 'fr')).toBe('');
    expect(safePath('/zh/play/x')).toBe('/zh/play/x');
  });

  test('a choice counts on every flisk.si site (.github ADR 0017)', () => {
    expect(choiceCookies('zh', 'games.flisk.si')).toEqual(['flisk_lang=; Path=/; Max-Age=0', 'flisk_lang=zh; Path=/; Max-Age=31536000; SameSite=Lax; Domain=.flisk.si; Secure']);
    expect(choiceCookies('fr', 'localhost')).toEqual(['flisk_lang=fr; Path=/; Max-Age=31536000; SameSite=Lax; Secure']);
  });

  test('a missing text stays in English', () => {
    expect(translate({ a: 'b' }, 'Play on {host}', { host: 'x.y' })).toBe('Play on x.y');
  });
});
