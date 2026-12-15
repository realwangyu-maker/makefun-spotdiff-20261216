# makefun-spotdiff-20261216

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/realwangyu-maker/makefun-spotdiff-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/realwangyu-maker/makefun-spotdiff-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twin Lanterns** — a spot-the-difference hunt across three hand-painted-in-code
scenes: a lantern-lit night market, a harbor at dawn and a glass greenhouse.
Each twin picture hides ten quiet lies. Click either panel to mark one,
chain combos for score, spend one of three sparkling hints when stuck, or
raise the magnifier lens. Wrong guesses cost five seconds; the clock,
remaining counter and found-dots never leave the frame. Keyboard play is
built in: arrow keys move the ring, Enter marks, H hints, L toggles the lens.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
# hand-in build:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Static files under `game/`, no build step, no network requests, no images —
every scene is drawn procedurally on canvas, and the differences are data
(`game/src/scenes.js`) that the painter (`game/src/paint.js`) applies to the
twin, so the picture and the click checker can never disagree.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
