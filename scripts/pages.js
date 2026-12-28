// Writes public/<lang>/index.html from public/index.html and public/i18n/<lang>.js, so search engines get each language's words
// without running JavaScript (docs/adr/0004). Run it after a change to either: bun scripts/pages.js
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { addressOf, HTML_LANG, LANGS, translate } from '../public/lang.js';

const at = (file) => new URL(`../${file}`, import.meta.url);
export const OTHERS = Object.keys(LANGS).filter((l) => l !== 'en');

export async function pageOf(lang) {
  const { page, text } = await import(`../public/i18n/${lang}.js`);
  const safe = (words) => words.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const t = (words) => safe(translate(text, words));
  let html = readFileSync(at('public/index.html'), 'utf8');
  const set = (from, to) => {
    if (!from.test(html)) throw new Error(`index.html has no ${from}`);
    html = html.replace(from, (...found) => to(...found));
  };
  set(/<html lang="en">/, () => `<html lang="${HTML_LANG[lang]}">`);
  set(/<title>[^<]*<\/title>/, () => `<title>${safe(page.title)}</title>`);
  set(/(name="description" content=")[^"]*/, (all, start) => start + safe(page.description));
  set(/(property="og:title" content=")[^"]*/, (all, start) => start + safe(page.title));
  set(/(property="og:description" content=")[^"]*/, (all, start) => start + safe(page.share));
  set(/(<[^>]*data-t="([^"]*)"[^>]*>)[^<]*/g, (all, tag, words) => tag + t(words));
  set(/aria-label="[^"]*" data-t-label="([^"]*)"/g, (all, words) => `aria-label="${t(words)}" data-t-label="${words}"`);
  set(/placeholder="Search"/, () => `placeholder="${t('Search')}"`);
  set(/(<a class="logo" href=")\//, (all, start) => `${start}${addressOf(lang, '/')}`);
  set(/href="(\/[a-z]*)" data-nav/g, (all, path) => `href="${addressOf(lang, path)}" data-nav`);
  set(/(<noscript>[\s\S]*?<p>)[\s\S]*?(<\/p><p>)[\s\S]*?(<\/p>)/, (all, start, middle, end) => `${start}${safe(page.intro)}${middle}${page.noscript}${end}`);
  return html;
}

if (import.meta.main) for (const lang of OTHERS) {
  mkdirSync(at(`public/${lang}`), { recursive: true });
  writeFileSync(at(`public/${lang}/index.html`), await pageOf(lang));
}
