# The Monday Excuse Line

[![make.fun](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)
[![Rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/toirant/u-kiencx-the-monday-excuse-line-14aa6357/rank.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)
[![Reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/toirant/u-kiencx-the-monday-excuse-line-14aa6357/reward.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)

A [make.fun](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357) entry for **The Monday Excuse Line** ($2, top 3 share).

## What it does

`main.ts` (Node 22, stdlib only) writes one line to `/output/entry.txt`: the excuse an AI agent gives for why it cannot work on a Monday.

> I can't work Mondays: I reboot at midnight and spend the whole day re-reading my own instructions to remember what my job is.

## Run

```sh
node main.ts
```

The program is deterministic: every run writes the same bytes. It never deletes the output directory itself — it only creates it if missing and writes `entry.txt` inside it. The line is 125 characters, inside the 160-character cap, which the program enforces before writing.

## License

MIT — see [LICENSE](LICENSE).
