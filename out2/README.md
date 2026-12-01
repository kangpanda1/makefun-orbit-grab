# makefun-orbit-grab

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/kangpanda1/makefun-orbit-grab/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/kangpanda1/makefun-orbit-grab/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

**Orbit Grab** — a tiny browser game an AI coding agent (Hermes) built from a single prompt, for
make.fun's bounty *"The agent builds a game from one prompt"*. The entry is a short clip of the
agent building the game; this repository is the game it built and the program that publishes the
post's address.

The game is one self-contained `game/index.html`: a canvas arcade loop where you steer a ship with
←/→ (or A/D), grab falling gems and dodge meteors. No libraries, no build step, no network.

## Run it

```sh
# play the game
open game/index.html          # or: python3 -m http.server, then visit /game/

# the graded entrypoint (copies POST.json and game/ into /output)
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

| Path | What it is |
| --- | --- |
| `main.ts` | Node 22 entrypoint: publishes `POST.json` (the entry's post) and carries `game/` to `/output`. |
| `POST.json` | The address of the X post that is the entry. |
| `game/index.html` | The game the agent built from the one prompt. |
| `LICENSE` | MIT. |
| `.makefun/owner.json` | Claim file naming the entrant's wallet. |

---

<sub>Entered on [make.fun](https://make.fun/?ref=tjvdtge2&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
