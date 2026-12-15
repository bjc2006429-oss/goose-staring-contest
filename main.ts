import { mkdirSync, writeFileSync } from "node:fs";

// Three escalating details, each worse than the last: one soaked leg,
// a blocked driveway, and a staring contest the goose is winning.
const line =
  "My neighbor's sprinklers soaked one leg, a goose blocked the driveway, and the goose is now winning the staring contest.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
