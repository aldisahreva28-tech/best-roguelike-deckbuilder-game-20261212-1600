# Tidebound Reliquary

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/aldisahreva28-tech/best-roguelike-deckbuilder-game-20261212-1600/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/aldisahreva28-tech/best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

An original roguelike deckbuilder in a single self-contained HTML file.
You are the lantern-keeper of a flooded reliquary tower. Draft a deck of
ember and brine, read every enemy's intent, and climb twelve drowned
floors to snuff the Drowned Saint.

## The game

- **Branching map** — 12 floors of battles, elites, rest sites, shops and
  treasure caches, forking as you climb, ending in a boss fight.
- **Intent-driven combat** — every enemy telegraphs its next move
  (attack, block, buff, debuff) so each turn is a small puzzle.
- **20 cards** — attacks, block skills, powers, card draw, energy,
  Burn/Poison damage over time, Vulnerable, Weak, Strength, multi-hit,
  area damage, healing and Exhaust — each with an upgraded form.
- **8 relics** with real effects, card drafting after every battle,
  rest-site upgrades, and a shop that also removes cards.
- **Seeded runs** (`?seed=N`), WebAudio sound effects with a mute toggle,
  floating damage numbers, particles, and hand-drawn SVG creatures.
- Screenshot states for the dossier: `?shot=combat|map|reward|boss&seed=7`.

## How to play

Pick a glowing room on the map. In combat you draw 5 cards and gain
3 Energy each turn. Click a card to play it; attacks then ask for a
target — click an enemy. Watch the intent badge above each enemy:
that is what it will do after you end your turn. Block absorbs damage
and fades each turn. Win battles to draft new cards, take relics from
elites and treasure, heal or upgrade at rest sites, and spend gold in
the Sunken Market. Kill the Drowned Saint on floor 12 to win the run;
if your HP reaches 0, the tide takes the keeper.

## Controls

- **Mouse** — choose rooms, play cards, pick targets and rewards.
- **1–9** — play the card in that hand slot (attacks hit the first enemy).
- **E** or **Space** — end turn.
- **Esc** — close a panel or cancel targeting.

## Run it

Serve the `game/` folder with any static HTTP server and open it in a
desktop browser — no network, no build step, no dependencies:

```sh
python3 -m http.server --directory game 8080
# then open http://localhost:8080
```

To reproduce the hand-in bundle (copies `game/` and `screenshots/` and
writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
