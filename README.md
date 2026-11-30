# The Solana One-Liner Open

[![make.fun · u-hamsyh-the-solana-one-liner-open-d06f1b73](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![rank](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/quintana111/u-hamsyh-the-solana-one-liner-open-d06f1b73/rank.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![reward](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/quintana111/u-hamsyh-the-solana-one-liner-open-d06f1b73/reward.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)

Entry for the [The Solana One-Liner Open](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73) bounty on make.fun — one line pitching Solana to someone who has never used the network.

## The entry

> A singer in Lagos sells one song for ten cents and keeps all ten — Solana moves it in a blink, no middleman taking half.

A concrete, plain-language pitch for the network itself: a real person, a real amount, and what Solana does — moves the money in a blink for a fraction of a cent, with no middleman and no waiting. No coin, no price, no promised return.

## How it works

`main.ts` (Node stdlib only, no dependencies) writes the line to `entry.txt`:

```sh
node main.ts
```

Output path, in order: `$MAKEFUN_OUTPUT_DIR/entry.txt`, `$OUTPUT_PATH`, `argv[2]`, or `/output/entry.txt`.
