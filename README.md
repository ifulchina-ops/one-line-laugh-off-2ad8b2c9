# One-Line Laugh-Off

![make.fun competition](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9.svg)
![rank](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/ifulchina-ops/one-line-laugh-off/rank.svg)
![reward](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/ifulchina-ops/one-line-laugh-off/reward.svg)

Entry for the make.fun bounty [The One-Line Laugh-Off](https://make.fun/c/u-kangdanker-the-one-line-laugh-off-2ad8b2c9): one funny line on any topic, judged pairwise on the laugh, the turn, tightness, freshness and first-read landing.

## The line

> My dog taught himself to open the fridge, so now at 3 a.m. we both stand in its light pretending we only came to check the bulb.

One scene, one shared pretense: the dog cracked the fridge, and now the 3 a.m. snack raid has two performers and one very specific alibi.

## Run

Node 22, standard library only. `main.ts` writes the line to `/output/entry.txt` (the gate takes 1-200 UTF-8 characters):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

0BSD. See `LICENSE`.
