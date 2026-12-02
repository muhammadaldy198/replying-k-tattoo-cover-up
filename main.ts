// One letter, typed very carefully under the needle.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry — I was in the tattoo chair getting your name covered up, and k was all I could type without flinching into a permanent typo.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
