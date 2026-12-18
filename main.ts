import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const salutation = "Dear Management, effective immediately I resign:";
const grievances =
  "my 6 a.m. yowling was ignored and the bathroom door closed;";
const forwardingOrder = "please forward my meals next door.";
const resignation = [salutation, grievances, forwardingOrder].join(" ");

function assertWithinCaps(letter: string): void {
  const wordCount = letter.trim().split(/\s+/).length;
  if (wordCount > 25) {
    throw new Error(`letter runs ${wordCount} words, past the 25-word limit`);
  }
  if (letter.length > 200) {
    throw new Error(`letter runs ${letter.length} characters, past the 200-character limit`);
  }
  if (letter.includes("\n")) {
    throw new Error("the resignation must stay on a single line");
  }
}

assertWithinCaps(resignation);

function leaveNoteOnCounter(letter: string): void {
  const counterPath = "/output/entry.txt";
  mkdirSync(dirname(counterPath), { recursive: true });
  writeFileSync(counterPath, `${letter}\n`, "utf8");
}

leaveNoteOnCounter(resignation);
console.log(resignation);
