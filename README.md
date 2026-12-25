# ROOTGRAFT

[![make.fun competition](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/c/best-open-world-game-20261224-0000)
[![make.fun rank](https://make.fun/badge/best-open-world-game-20261224-0000/Abkhas/ow-rootgraft-vm-20261225/rank.svg)](https://make.fun/c/best-open-world-game-20261224-0000)
[![make.fun reward](https://make.fun/badge/best-open-world-game-20261224-0000/Abkhas/ow-rootgraft-vm-20261225/reward.svg)](https://make.fun/c/best-open-world-game-20261224-0000)

Drive the seed-cart under the five Mother Trees and graft living root
bridges across the river before the Pruner claims the far tree — every
root you graft stays grown, and the harvest carts behind you can only
cross where you grew the road. Graft now or lose 14 carts.

Cross a 6.8 km² canopy valley: 5 Mother Trees, 18 named clearings,
54 harvest contracts, 162 priced routes. Every fork prices its
consequences — seed spent, crates dropped in the river, or a Mother
Tree claimed — before you commit.

## Play

Serve `game/` with any static server, or open `game/index.html` in
desktop Chrome. No network, no build step.

- W/S or arrows — drive the seed-cart
- 1 / 2 / 3 at the junction — choose the priced fork
- G — graft a root bridge (permanent)
- M — valley chart and route planner; E — dusk grade

## Layout

- `game/src/world-data.js` — Mother Trees, clearings, contracts, routes
- `game/src/valley-render.js` — perspective valley, river, carts, rival
- `game/src/hud-fork.js` — decision, fork signposts, minimap, grade
- `game/src/main.js` — drive, fork choice, graft, mode keys
- `main.ts` — dossier entrypoint; `vendor/` — make.fun library
- `screenshots/` — 1280×800 cover, map, graft and grade shots
