import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY = `Name: Long Way Home
Hook: A night courier game where the city pays only for streets you have never driven, then builds tomorrow's roads from the ones you skipped.
Core loop: 0:00, one parcel, six blocks, sixty seconds. The meter counts fresh asphalt: you swing off Ash Street into a black lane, bank nine cents, clip a drain, lose a mirror; by 0:30 your skipped streets are lit highways.
Why replay: Every run rebuilds the city from your last route: the shortcuts you repeat fill with traffic and wardens, the roads you dodge widen and pay more, so each night dares you a block deeper into the streets you avoid; the real score is the street you have never driven.`;

function outDirFromArgv(argv: string[]): string | undefined {
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--out") return argv[i + 1];
    if (argv[i].startsWith("--out=")) return argv[i].slice("--out=".length);
  }
  return undefined;
}

const outDir =
  outDirFromArgv(process.argv.slice(2)) ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const contents = `${ENTRY}\n`;
const file = join(outDir, "entry.txt");
writeFileSync(file, contents, "utf8");

const lines = contents.split("\n").filter((line) => line.length > 0);
const bytes = Buffer.byteLength(contents, "utf8");

const problems: string[] = [];
if (lines.length !== 4) problems.push(`expected exactly 4 non-empty lines, got ${lines.length}`);
if (bytes > 800) problems.push(`over 800 bytes (${bytes} bytes)`);
if (problems.length > 0) process.stderr.write(`${file}: ${problems.join("; ")}\n`);

process.stdout.write(`${bytes}\n`);
process.exit(0);
