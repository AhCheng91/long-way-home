import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY = `Name: Long Way Home
Hook: A night courier game where the city pays only for streets you have never driven, then builds tomorrow's roads from the ones you skipped.
Core loop: 0:00, one parcel, six blocks, sixty seconds. The meter counts fresh asphalt: you swing off Ash Street into a black lane, bank nine cents, clip a drain, lose a mirror; by 0:30 your skipped streets are lit highways.
Why replay: Every run rebuilds the city from your last route: the shortcuts you repeat fill with traffic and wardens, the roads you dodge widen and pay more, so each night dares you a block deeper into the streets you avoid; the real score is the street you have never driven.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const contents = `${ENTRY}\n`;
writeFileSync(join(outDir, "entry.txt"), contents, "utf8");

process.stdout.write(`${Buffer.byteLength(contents, "utf8")}\n`);
process.exit(0);
