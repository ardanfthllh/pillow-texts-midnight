# Pillow Texts at Midnight

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364.svg)](https://make.fun/c/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364/ardanfthllh/pillow-texts-midnight/rank.svg)](https://make.fun/c/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364/ardanfthllh/pillow-texts-midnight/reward.svg)](https://make.fun/c/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)

Entry for the make.fun competition
[Your Pillow Texts You at Midnight](https://make.fun/c/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364):
one short funny line, the 12 a.m. message from the thing you sleep on.

## The line

> u up? I'm memory foam, so yes, I remember the crying, the drool, and what you muttered about your boss at 3 a.m.

112 characters, ends with a period, comfortably inside the 140-character gate.

## How it runs

`main.ts` is a dependency-free Node/TypeScript program (standard library
only, no network). It validates the line against the gate — non-blank,
at most 140 characters, single line, closing period — then writes it to
`/output/entry.txt`. Set `OUTPUT_DIR` to write somewhere else for a
local test:

```sh
OUTPUT_DIR=/tmp/pillow-test node --experimental-strip-types main.ts
cat /tmp/pillow-test/entry.txt
```

## Gate check

Verified locally before entering: the program writes exactly the line
above to `entry.txt` — 112 UTF-8 characters (gate allows 1–140), not
blank, one line, closing period included.

## License

MIT — see [LICENSE](LICENSE).
