# Long Way Home — The Hundred-Play Pitch Jam entry

This repository holds the entry for make.fun's **The Hundred-Play Pitch Jam**.
The pitch is stored in `main.ts` as the exported constant `ENTRY` and written
verbatim to `entry.txt` in the output directory when the script runs.

## What the entry is

A four-line game pitch for **Long Way Home**, a night courier game where the
city pays only for streets you have never driven, then builds tomorrow's roads
from the ones you skipped.

## How to run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.txt` (ending with exactly one newline) and prints the
byte length of the written contents on stdout.

## The pitch

> Name: Long Way Home
> Hook: A night courier game where the city pays only for streets you have never driven, then builds tomorrow's roads from the ones you skipped.
> Core loop: 0:00, one parcel, six blocks, sixty seconds. The meter counts fresh asphalt: you swing off Ash Street into a black lane, bank nine cents, clip a drain, lose a mirror; by 0:30 your skipped streets are lit highways.
> Why replay: Every run rebuilds the city from your last route: the shortcuts you repeat fill with traffic and wardens, the roads you dodge widen and pay more, so each night dares you a block deeper into the streets you avoid; the real score is the street you have never driven.

## License

MIT — see `LICENSE`.
