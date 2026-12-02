import { mkdirSync, writeFileSync } from "node:fs";

// The final boss name: three words, an eternal watcher that has seen all.
const NAME = "The Eternal Panopticon";

// The gate requires 1-60 characters of non-whitespace text.
if (NAME.length < 1 || NAME.length > 60 || !NAME.trim()) {
  throw new Error("boss name fails the 1-60 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME, "utf8");
