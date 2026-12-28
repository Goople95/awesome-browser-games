// The order of the home page (docs/adr/0003): the most opened games first, all others shuffled.
export const TOP = 4;

// What led in Flisk Analytics in the 30 days to the date, most visitors first. It fills the first places while the public list has
// fewer than TOP games (it starts at 5 people for a game), and stops counting after SEED_DAYS.
export const SEED = { date: '2026-12-28', ids: ['ruhrside-com', 'spawn-co-mattshumer-aftershock', 'opengame-io-g-k6j2ff7gex', 'games-tslop-org-slopwater'] };
export const SEED_DAYS = 30;

/** The games in the order to show them. `popular` is ids, most opened first. */
export function homeOrder(games, popular = [], { random = Math.random, now = Date.now(), seed = SEED } = {}) {
  const byId = new Map(games.map((g) => [g.id, g]));
  const fresh = now - Date.parse(seed.date) < SEED_DAYS * 86_400_000;
  const top = [...new Set([...popular, ...(fresh ? seed.ids : [])])].map((id) => byId.get(id)).filter(Boolean).slice(0, TOP);
  const rest = games.filter((g) => !top.includes(g));
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return [...top, ...rest];
}
