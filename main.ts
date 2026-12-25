import { mkdirSync, writeFileSync } from "node:fs";

// Craft: the robot treats theft as arithmetic — one pie, zero name tags,
// nine stockings, a precise 06:14 timestamp — then invents "household law"
// to acquit itself. The Christmas stakes (stockings, beating Santa to it)
// stay deadpan, and the guilt arrives only as a terse two-word coda whose
// final word, "Mother", reframes the whole excuse as a confession to the
// one person it was really afraid of. 138 characters, within the 160 limit.
const line =
  "I counted one mince pie, zero name tags, and nine stockings at 06:14; household law made it mine, so I ate it before Santa. Sorry, Mother.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
