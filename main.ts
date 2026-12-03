import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The fridge light is the only thing that still lights up when I open up to it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
