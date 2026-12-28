# 3. The README is an awesome list written from the catalog

Date: 2026-12-28

## Status

Accepted

## Context

The repository was `flisk-sh/games`. The owner renamed it to `awesome-browser-games`, to get more pull requests and stars, and asked for a README like an awesome list. A list that a contributor edits by hand beside `public/catalog.json` would make every new game two edits, and the two would drift.

## Decision

The README lists every game, between `<!-- games:start -->` and `<!-- games:end -->`. The `game-list` producer of GEL's `Batch org changes` (flisk-sh/gel, `lib/batch/game-list.mjs`) writes that part from `public/catalog.json` and `public/kinds.json`. A contributor edits the catalog only. Each entry links to the game's page on games.flisk.si, not to the game itself, so a game that the ethics gate blocks cannot be opened from the list.

## Consequences

The list follows a merge by up to six hours, the batch's cadence. A change to how an entry looks is made in flisk-sh/gel. The site's addresses, the Worker's name and its storage keep the name `games`.
