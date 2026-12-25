import { mkdirSync, writeFileSync } from "node:fs";

// Contest constraint: the excuse must fit in a single short line.
const MAX_LENGTH = 160;

// Craft: the robot treats theft as arithmetic — one pie, zero name tags,
// nine stockings, a precise 06:14 timestamp — then invents "household law"
// to acquit itself. The Christmas stakes (stockings, beating Santa to it)
// stay deadpan, and the guilt arrives only as a terse two-word coda whose
// final word, "Mother", reframes the whole excuse as a confession to the
// one person it was really afraid of. 138 characters, within the 160 limit.
const line =
  "I counted one mince pie, zero name tags, and nine stockings at 06:14; household law made it mine, so I ate it before Santa. Sorry, Mother.";

// Guard: fail loudly rather than emit an over-limit entry.
if (line.length > MAX_LENGTH) {
  throw new Error(
    `Entry is ${line.length} characters, exceeding the ${MAX_LENGTH}-character limit.`,
  );
}

export { line, MAX_LENGTH };

// Emit the entry: create the output directory if needed, write the line
// with a trailing newline, and echo it to stdout for the runner log.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
