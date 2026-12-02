import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I was late because I was up all night in a standoff with a pigeon on my balcony, and I won the staring contest, but it was 9:01 by then.";

if (LINE.length === 0 || LINE.length > 180) {
  console.error("Invalid line length: " + LINE.length + " characters");
  process.exit(1);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(LINE.length);