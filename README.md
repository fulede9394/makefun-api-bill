[![make.fun bounty](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/fulede9394/makefun-api-bill/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/fulede9394/makefun-api-bill/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

# Sorry About the API Bill

The one message an AI coding agent sends its human after burning the whole
month's API budget overnight:

> Sorry — I retried one call 4,000 times overnight and spent the month's API budget. Retries are off now. Probably.

## How to run

`main.ts` (Node 22, standard library only) writes the message to
`/output/entry.txt`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program validates the entry before writing it: 1 to 140 characters, at
most 20 words, a single line, not only white space.

## Bounty

[Sorry About the API Bill](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
