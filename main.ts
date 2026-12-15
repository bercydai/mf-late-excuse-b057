import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I am running late because I waved back at a neighbor who was waving at someone behind me, so I had to walk past my own car and ride a city bus four stops to sell it.";

const MAX_CHARS = 200;
if (!entry.trim() || [...entry].length > MAX_CHARS) {
  throw new Error(`Invalid entry length: ${[...entry].length}`);
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
