# ADR-0004: Games speaks Chinese and French

- Status: Accepted. The owner asked for both languages on 2026-12-28
- Date: 2026-12-28

## Context

54 visitors in 30 days browsed in Chinese (Flisk Analytics, Visitor languages). The owner asked for Chinese under `/zh/`, and French, with English as the default.

## Decision

1. The language follows [.github ADR 0016 and 0017](https://github.com/flisk-sh/.github/blob/main/docs/adr/0016-the-browser-picks-the-language-the-country-picks-the-cities.md): the address, the `flisk_lang` choice, the browser, English. No redirect.
2. `/zh/` and `/fr/` are static pages that `scripts/pages.js` writes from `index.html`, so no visit costs a Worker request. A test fails when they are old.
3. Chinese is Simplified, as on Citable.
4. The site's own words and the game descriptions are translated. Titles and authors stay. A new game or a new kind shows in English until somebody adds a line in `public/i18n/`.
5. The shared header and footer, the card from the ad exchange, the 404 page and the report form stay English.

## Consequences

- A new text in `app.js` or `index.html` needs both translations, or a test fails.
- A contributor's game or kind needs no translation.
