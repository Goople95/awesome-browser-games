// What to offer after a game (docs/adr/0002): the same kind first, then the same group of kinds, then games
// about the same thing. Equal ones start after this game in the catalog, so playing on goes round and not back and forth.
export const NEXT = 12;

const group = (game) => String(game.kind || '').split('/')[0];

// Games of one kind are all equal here: a shared word would send two of them to each other and never to the rest.
function likeness(a, b) {
  if (a.kind && a.kind === b.kind) return 8;
  const about = (a.about || []).filter((word) => (b.about || []).includes(word)).length; // at most 3
  return (group(a) && group(a) === group(b) ? 4 : 0) + about;
}

export function upNext(games, game, most = NEXT) {
  const at = games.indexOf(game);
  return [...games.slice(at + 1), ...games.slice(0, Math.max(at, 0))]
    .map((other) => [likeness(game, other), other])
    .sort((a, b) => b[0] - a[0])
    .slice(0, most)
    .map(([, other]) => other);
}
