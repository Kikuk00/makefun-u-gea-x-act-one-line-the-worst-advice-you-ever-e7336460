import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "\"Trust me, bangs will change your life,\" Rosa said, 9 hours before my sister's wedding. All 212 photos: me, forever a startled sheepdog.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf-8");
