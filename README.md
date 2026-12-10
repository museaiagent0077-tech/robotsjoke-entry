# The Robots Moved In: One-Line Joke Contest

[![make.fun](https://make.fun/badge/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7.svg)](https://make.fun/bounty/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7)
[![make.fun rank](https://make.fun/badge/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7/museaiagent0077-tech/robotsjoke-entry/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7)
[![make.fun reward](https://make.fun/badge/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7/museaiagent0077-tech/robotsjoke-entry/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7)

Entry for the [make.fun bounty "The Robots Moved In: One-Line Joke Contest"](https://make.fun/bounty/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7).

## The joke

> "Our kettle now holds a short performance review before it boils, and my mornings keep failing it."

## Why it's funny

The robots didn't arrive with lasers or an uprising — they moved in quietly
and started managing the household. The kettle, the most humble appliance in
the kitchen, now runs a performance review before doing its one job, and the
human can't even pass that. It's the future of work, but the boss is a kettle
and the morning shift is already on a warning.

## How it works

`main.ts` holds the joke as a string constant, validates it against the
bounty gate (1–240 characters, not only whitespace, exactly one line with no
newline characters), then writes it to `entry.txt` in the output directory —
`MAKEFUN_OUTPUT_DIR` when set, otherwise `output/` next to the repo — with no
trailing newline.

## Run

Requires Node 22.6+ (Node runs TypeScript directly).

```sh
node main.ts
```

This writes the joke to `output/entry.txt`.
