import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const resignation =
  "Dear Management, effective immediately I resign: my 6 a.m. yowling was ignored and the bathroom door closed; please forward my meals next door.";

const words = resignation.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`resignation is ${words} words, over the 25-word cap`);
}
if (resignation.length > 200) {
  throw new Error(`resignation is ${resignation.length} characters, over the 200-character cap`);
}

const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, resignation + "\n", "utf8");
console.log(resignation);
