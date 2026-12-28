# 0005. The home page puts the most opened games first and shuffles the rest

Status: Accepted (2026-12-28)

## Context

The home page listed the games in the order of the catalog, so it looked the same on every visit and a game that people liked stayed wherever it was added. The owner asked for a home page that follows the visitors and is arranged anew each time it is opened.

In the 30 days to December 28, 2026, Flisk Analytics counted 185 visitors on games.flisk.si. Ruhrside and Aftershock led by far.

## Decision

- **The four most opened games come first**, the most opened one at the top. The numbers come from the public list of Flisk Analytics (`/api/trends`, [its ADR 0013](https://github.com/flisk-sh/analytics/blob/main/docs/adr/0013-the-public-trends-list.md)): 7 days, a game from 5 people on, without visitors who send Do Not Track or Global Privacy Control.
- **All other games are shuffled** each time the page is opened and each time somebody goes to Home. Back, a filter and typing in the search keep the order.
- The Worker reads the list once an hour and sends the ids with `/api/me`, so a visit costs no extra request. No number of visitors is shown.
- The same order is used in the lists of a kind, the search and the Feed. "New" still goes by date. "Up next" still follows [ADR 0002](0002-up-next-offers-games-of-the-same-kind.md).
- **A start list** (`public/order.js`) fills the four places while the public list is short. That list counts visits from December 26 only, and on December 28 no game had 5 such people yet. The start list stops counting after 30 days.

## Considered options

- **Sort the whole page by visitors.** Rejected: most games have a handful of visits, so the order would be chance, it would hardly change, and a new game would never be seen.
- **Shuffle everything.** Rejected: the games people want would be hard to find again.
- **Give Games the right to read all of Analytics.** Rejected: a key that reads every visit, for four ids.
- **Lower the floor of 5 people.** Rejected: it is a privacy promise of Analytics.

## Consequences

- When the start list has expired and no game has 5 people in a week, the whole page is shuffled.
- A game in the first four gets more visits because it is there. The list covers only 7 days, so it can still be overtaken.
- The first games wait for `/api/me`, at most 800 ms.
