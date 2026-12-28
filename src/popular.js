// Which games people opened most in the last 7 days: the public list of Flisk Analytics (its ADR 0013: from 5 people for a game,
// without those who send Do Not Track or Global Privacy Control). Asked for all visitors together and kept like the ad (ads.js).
const LIST = 'https://analytics.flisk.si/api/trends';
const KEY = 'https://games.flisk.si/_cache/popular';
const WAIT = 1000;
const KEEP = 3600, KEEP_NOTHING = 600;

/** Ids of games, most opened first. Empty when the list has none or does not answer. */
export async function popularAnswer({ fetch = globalThis.fetch, cache = globalThis.caches?.default } = {}) {
  try {
    const hit = await cache?.match(KEY);
    if (hit) return await hit.json();
  } catch { /* ask again */ }
  let ids = null;
  try {
    const res = await fetch(LIST, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(WAIT) });
    if (res.ok) {
      const { items } = await res.json();
      ids = items.filter((t) => t.site === 'games.flisk.si' && t.kind === 'play').sort((a, b) => b.people - a.people).map((t) => String(t.id));
    }
  } catch { /* no list */ }
  try {
    await cache?.put(KEY, Response.json(ids ?? [], { headers: { 'cache-control': `public, max-age=${ids ? KEEP : KEEP_NOTHING}` } }));
  } catch { /* the next visitor asks */ }
  return ids ?? [];
}
