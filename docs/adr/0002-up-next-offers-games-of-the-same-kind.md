# 0002. "Up next" offers games of the same kind

Status: Accepted (2026-12-27). First change of [Analytics ADR 0021](https://github.com/flisk-sh/analytics/blob/main/docs/adr/0021-five-points-less-bounce-on-ten-sites.md), whose scores the owner approved.

## Context

Of 245 visits in the 30 days to December 27, 2026, 14:20 UTC, 88% ended after one page. Most people land on the page of one game, not on the home page.

- "Up next" listed all other games in the order of the catalog. After the open world of Ruhrside came a pond, a kitchen and a puzzle.
- On a phone the list began below the buttons, the description and the note for the author. In Ruhrside 46 of 53 views got past the first tenth of the page and 16 past the second.

## Decision

- **The same kind first**, then the same group of kinds (`explore/...`), then games that share a word in `about` (`public/next.js`). Equal games start after this one in the catalog, so a person who plays on goes round the kind and not back and forth between two games.
- **Twelve games and "All games"**, not all 74. The kind decides, so the end of the list had nothing more to say.
- **On a phone and a small window: one row to swipe, right below the player.** The title and the text about the game follow it. On a wide screen the list stays beside the player.

## Considered options

- **Open the next game by itself.** Rejected: it would lower the number and take the choice from the person.
- **The most played games first.** Rejected for now: most games have a handful of visits, so the order would be chance.
- **Two lists, one for each screen size.** Rejected: a screen reader would read both.

## Consequences

- The name of the game is further down on a phone. It is in the title of the tab, and usually in the game itself.
- With the keyboard, "Up next" now comes before Share and Save.
- Goal: 83% or less. Look on the 14th and the 30th day after this is live, against the same length of time before it, and write the result here. 245 visits a month are too few to prove five points, so the ten sites are judged together.
