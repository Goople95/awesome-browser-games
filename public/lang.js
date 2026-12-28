// The languages of Games (docs/adr/0004), picked as flisk-sh/.github ADR 0016 and 0017 say: the address, an earlier choice, the browser, English.
export const LANGS = { en: 'English', zh: '中文', fr: 'Français' };
export const HTML_LANG = { en: 'en', zh: 'zh-Hans', fr: 'fr' };

const known = (code) => (Object.hasOwn(LANGS, code) ? code : '');

/** ['zh', '/play/x'] for '/zh/play/x', ['', '/play/x'] for '/play/x'. English has no prefix. */
export function split(pathname) {
  const [, first, rest] = /^\/([^/]+)(\/.*)$/.exec(pathname) || [];
  return first !== 'en' && known(first) ? [first, rest] : ['', pathname];
}

export const addressOf = (lang, path) => (lang && lang !== 'en' ? `/${lang}${path}` : path);

export function pickLang({ pathname = '/', search = '', cookie = '', languages = [] } = {}) {
  const [inAddress] = split(pathname);
  if (inAddress) return inAddress;
  const asked = known(new URLSearchParams(search).get('lang'));
  if (asked) return asked;
  // A browser can send two cookies of the name. The last one counts.
  const chosen = known(cookie.split(';').map((c) => c.trim()).filter((c) => c.startsWith('flisk_lang=')).pop()?.slice(11));
  if (chosen) return chosen;
  return languages.map((l) => known(String(l).toLowerCase().split('-')[0])).find(Boolean) || 'en';
}

/** Only a click in the language menu writes the choice (ADR 0017). */
export function choiceCookies(lang, hostname) {
  const shared = /(^|\.)flisk\.si$/.test(hostname);
  return [
    ...(shared ? ['flisk_lang=; Path=/; Max-Age=0'] : []),
    `flisk_lang=${lang}; Path=/; Max-Age=31536000; SameSite=Lax${shared ? '; Domain=.flisk.si' : ''}; Secure`,
  ];
}

/** `text` in the dictionary's language, with {name} filled in. English is the text itself. */
export const translate = (dictionary, text, values = {}) =>
  (dictionary?.[text] ?? text).replace(/\{(\w+)\}/g, (all, name) => values[name] ?? all);
