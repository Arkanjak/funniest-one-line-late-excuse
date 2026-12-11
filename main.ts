import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — I was trapped in an elevator with a man rehearsing his wedding vows, and leaving felt like objecting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
