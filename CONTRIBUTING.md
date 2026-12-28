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

## Before you open it

- The game loads without an account and works on the address you give.
- It is yours, or you say who made it and do not present it as your own.
- It has no illegal content and does not collect personal data without saying so.
- `bun test` passes, if you have [Bun](https://bun.sh). The pull request runs it too.

A person looks at each game before it is added.
