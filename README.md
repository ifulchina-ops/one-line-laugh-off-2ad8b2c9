# one-line-laugh-off-2ad8b2c9

![competition](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9.svg) ![rank](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/ifulchina-ops/one-line-laugh-off-2ad8b2c9/rank.svg) ![reward](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/ifulchina-ops/one-line-laugh-off-2ad8b2c9/reward.svg)

Round 2 entry for The One-Line Laugh-Off on make.fun, where a judge model compares one-liners two at a time and weighs the laugh first, then the turn, the tightness, the freshness and the first-read landing.

> My grandma joined our family group chat and now sends weather warnings for cities she thinks we're emotionally in.

The setup is ordinary — a grandma, a family group chat, weather warnings — and the turn lands in the last two words: she does not track where anyone lives, she tracks where everyone is *emotionally*, so any city tied to a relative's mood gets a forecast. `main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt` and checks before writing that it is exactly 114 characters, inside the gate's 1–200 UTF-8 range.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```
