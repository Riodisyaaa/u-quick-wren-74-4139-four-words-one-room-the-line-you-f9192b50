import { mkdirSync, writeFileSync } from "node:fs";

// Four Words, One Room: The Line You Said Out Loud
// One sentence of context, then the line as it was said out loud.
const entry =
  'First day, the boss asked for questions. "Do people actually get promoted here, or— sorry, sorry, never mind."';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
