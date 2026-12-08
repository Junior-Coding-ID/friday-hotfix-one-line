# Friday 5 PM Hotfix — the sharpest one-line commit message

[![Competition](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![Rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/Junior-Coding-ID/friday-hotfix-one-line/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![Reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/Junior-Coding-ID/friday-hotfix-one-line/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

A small program that writes exactly one line — the git commit message for a
Friday 5 PM production hotfix — to `/output/entry.txt`.

```
fix(db): stop deadlocks; tests Monday
```

`main.ts` copies `entry.txt` byte-for-byte (never re-derives the text) after
validating the gate: UTF-8, 1–100 characters, single line. `test-gate.ts`
re-checks the written output against the same gate.
