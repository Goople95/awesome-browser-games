# Add a game

Thank you. A game here is free to play in the browser and hosted by you or its author.

Open a pull request that adds one entry at the end of [`public/catalog.json`](public/catalog.json). A 16:9 picture in `public/thumbs/` is optional. Do not edit the list in `README.md`: it is written from the catalog.

```json
{
  "id": "my-game",
  "title": "My Game",
  "author": "Your name",
  "url": "https://example.com/my-game/",
  "kind": "puzzle/merge",
  "category": "Puzzle",
  "description": "One or two sentences on what you do in it.",
  "added": "2026-12-28",
  "embed": true
}
```

| Field | Meaning |
| --- | --- |
| `id` | Lowercase letters, digits and dashes. The page is `/play/<id>`. |
| `title`, `author`, `description` | Plain text. |
| `url` | The game's `https` address. You host it. |
| `thumb` | `/thumbs/<name>.png`, `.jpg` or `.webp`, or the `https` address of the game's own share picture (its `og:image`), loaded from the game's site. Leave it out and the card shows the title. |
| `kind` | What kind of game it is, from [`public/kinds.json`](public/kinds.json): `puzzle/merge`. None fits? Add one there in the same pull request. It becomes a filter. |
| `category` | The first part of `kind` in words: `Puzzle`. |
| `about` | Optional. Up to three words for what is in it, from the same file: `["space", "machines"]`. |
| `play` | Optional, from the same file: `daily`, `friends`, `body`, `adult`. |
| `madeWith` | Optional. The AI model that made it. This is never the kind. |
| `added` | `YYYY-MM-DD`. |
| `embed` | `true` to play inside Games. Use `false` if your site blocks framing (`x-frame-options` or CSP `frame-ancestors`); to allow it, add `https://games.flisk.si` to `frame-ancestors`. |
| `post` | Optional. The `https://x.com/<user>/status/<id>` post where the author shared the game. The page then links it and says the game is the author's, not Flisk's. |

## What we accept

All of these are true:

1. **It is a game you can play now**, in the browser. Not a waiting list, a download or a shop page.
2. **It is free to play without an account.** Signing in or paying may add more, if the free part is a game on its own.
3. **It is finished enough to enjoy.** A round can be played from start to end, the controls work, and it does not break on the way. A preview or a half-translated build waits until it is done.
4. **The right to publish it is yours.** You made it and may use its art, music, characters and names, or you say who made it and their license or permission lets you.
5. **The entry is honest.** It describes what the game does today, and it is one entry for one game. A site of small games counts as one entry when the games are its own.
6. **It is safe.** It does not collect personal data without saying so.

## What we say no to

- **Copies:** ports, rips or clones that use another game's art, sound, levels or characters without permission.
- **Pages made to collect clicks:** lists or frames of other people's games, or a site named after a popular game to catch its searches.
- **Thin games:** a template with new pictures, or nothing to do after a few seconds.
- **Harm:** gambling for money, pornography, hate, malware, crypto mining.
- **Obstacles:** ads that block play, or a demand to install something or allow notifications first.

## What happens to your pull request

A person opens the game and plays it before it is added. Then one of three things happens:

- **Merged.** The game is on [games.flisk.si](https://games.flisk.si) a few minutes later.
- **A question.** We say what is missing. Answer or fix it within 14 days, or we close the pull request. You can open it again.
- **Closed**, with the reason.

## Before you open it

- The game loads on the address you give.
- `bun test` passes, if you have [Bun](https://bun.sh). The pull request runs it too.
