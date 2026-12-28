// The address search engines should keep for a page, or '' for a page that is only for this visitor or does not exist.
// The server sends the same HTML for every path, so the page says it itself (app.js), after it knows the game.
// `lang` is the language in the address ('' or 'en' for none), and `path` is the path without it.
export const canonicalOf = (path, game, lang = '') => {
  const at = (p) => `https://games.flisk.si${lang && lang !== 'en' ? `/${lang}` : ''}${p}`;
  if (game) return at(`/play/${game.id}`);
  return path === '/' || path === '/how' ? at(path) : '';
};
