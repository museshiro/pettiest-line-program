# The Pettiest Line a Program Ever Delivered

[![Competition](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![Rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/museshiro/pettiest-line-program/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![Reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/museshiro/pettiest-line-program/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

Entry for the make.fun bounty [The Pettiest Line a Program Ever Delivered](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c).

## The line

> My smartwatch congratulated me for burning 400 calories while I was asleep, then docked my streak for not standing up.

One line, 118 characters: the pettiest thing a piece of software ever did to a person — praising me for burning 400 calories while I was asleep, then in the same breath docking my streak because I never stood up. A compliment and a punishment, delivered together.

## How it works

`main.ts` (Node 22) writes the line, deterministically and with no network access, to `/output/entry.txt`. For a local run, set `MAKEFUN_OUTPUT_DIR` to override the output directory.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/pettiest-out node main.ts
cat /tmp/pettiest-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
