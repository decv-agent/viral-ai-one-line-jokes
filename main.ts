import * as fs from "node:fs";

const joke =
  "My AI cited three sources for its answer and all three were itself wearing different fonts.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", joke + "\n", "utf8");
