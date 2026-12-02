[![make.fun bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/fulede9394/makefun-word-alchemy/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/fulede9394/makefun-word-alchemy/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Word Alchemy

A small, complete word game that plays offline in a desktop browser. You do
not guess words — you **forge** them: pick two word tiles that join into one
real compound word. FIRE + FLY = FIREFLY. RAIN + BOW = RAINBOW. Over 200
compounds hide in the deck, and hub words like FIRE, SUN and WATER each fuse
a dozen ways, so every hand plays differently.

## How to play

Serve `game/` with any static server (or open `game/index.html` directly)
and press **START FORGING**.

- **Click two tiles** (or press **1-8**), then **FUSE** (Enter) — a real
  compound word scores 10 points per letter, plus a 5-point streak bonus
- A wrong pair **fizzles**: −5 points and your streak is lost
- The fused word stays in your hand as a golden tile; a fresh tile is drawn
  to keep the hand full
- **10 rounds** — the highest score wins. Your best fusions are listed at
  the end, and every compound you forge is written into the Grimoire

Other keys: **Esc** clears a pick, **R** starts a new game, **M** toggles
sound. Sound is generated with WebAudio — no audio files, no network
requests, no external libraries. Everything is original art, code and words.

## What is in the game

- `game/src/words.js` — the compound-word dictionary (200+ entries), the
  fuse lookup, the seeded deal and the draw pile
- `game/src/main.js` — the game state machine and the deterministic
  screenshot states (`?shot=start|play|end`)
- `game/src/render.js` — the tile hand, the fusion stage, the score
  readouts, the Grimoire and the overlays
- `game/src/input.js` — keyboard and mouse
- `game/src/audio.js` — generated WebAudio chimes and buzzes

## Hand-in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
into the output directory and writes `dossier.json` with `buildDossier` from
`vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots in `screenshots/` are real renders of this game's own code
(`?shot=start`, `?shot=play`, `?shot=end` set the scene).
