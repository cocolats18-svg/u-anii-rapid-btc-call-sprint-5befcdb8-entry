import { mkdirSync, writeFileSync } from "node:fs";

// One committed BTC call — direction, level, timeframe, and the read behind it.
const line =
  "Bitcoin grinds down to $42,500 by Monday: forced selling meets thin bids below $46,000, and the real bounce only starts after that flush clears.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
