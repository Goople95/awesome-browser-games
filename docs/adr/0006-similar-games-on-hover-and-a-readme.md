# 0006. Three similar games on hover, and a game's README

Date: 2026-12-30. Status: accepted.

## Why

Kate asked for the same two things on every Flisk list: read a README without leaving the page, and see three similar entries by resting on one.

## Decision

- Resting the pointer or the keyboard on a game card shows three similar games. They are the first three of "Up next" (ADR 0002), so there is one rule for "similar". Touch screens have no hover and keep "Up next" on the game's page.
- A game served by GitHub Pages says where its code is, so it gets a README button: in the hover box and on its page. Other games name no repository in the catalog, so they get none.
- The visitor's browser asks GitHub for the README. We store nothing. GitHub allows 60 such requests an hour from one network.
- A README is a stranger's text. It is shown in a frame that cannot run scripts, with its own content rules.
- A program needs no new API for this: the catalog is one file, /catalog.json, and GitHub has its own README API.

## Consequences

- A repository that was renamed or made private shows "This repository has no README".
- On GitHub Pages the repository may hold several games, so its README may be about all of them.
