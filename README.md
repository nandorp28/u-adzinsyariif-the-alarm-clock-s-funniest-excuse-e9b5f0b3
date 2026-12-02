# The Alarm Clock's Funniest Excuse

[![make.fun](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/nandorp28/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/nandorp28/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

An entry for the [make.fun bounty "The Alarm Clock's Funniest Excuse"](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3) — one line, spoken by the clock itself, excusing a missed wake-up.

## The line

> I rang at 6:00, you threw a pillow at me, and I took the hint — the pillow won, you lost your job.

98 characters, one line, in the clock's own voice: it rang, the owner answered with a pillow, the clock conceded — and the pillow won the morning.

## How it runs

`main.ts` (Node 22) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` and
nowhere else. No network, no secrets, no dependencies.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
