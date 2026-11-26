import * as fs from "node:fs";

const line =
  "Fixed the bug where one 'quick check' of your phone at 11 p.m. lasted until 2:47 a.m. — phones now politely pretend to be asleep too.";

if (line.length >= 160) {
  throw new Error(`Patch note is ${line.length} characters; the gate allows under 160.`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
fs.chmodSync("/output/entry.txt", 0o644);
