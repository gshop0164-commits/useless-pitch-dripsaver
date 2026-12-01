// The Useless Invention Pitch Tank — DripSaver entry (program/v1).
//
// Writes one pitch line to /output/entry.txt: an umbrella that only
// opens indoors, catches rain already avoided, and folds itself the
// moment you step outside. The joke is the inversion — a rain tool
// that works only where it never rains, sold with a straight face.

import { mkdirSync, writeFileSync } from "node:fs";

const SETUP =
  "Introducing the DripSaver: an umbrella that opens indoors only, catches the rain you already avoided, and folds itself the moment you step outside.";
const PUNCH = "It solves a problem you never had.";

// One line, two beats: the impossible product, then the deadpan
// payoff. Joined with a single space so the entry stays one line.
const LINE = `${SETUP} ${PUNCH}`;

// The gate allows 1 to 200 characters on a single line; refuse to
// write an entry that would be invalid rather than shipping a line
// the scorer rejects. Newlines are rejected too: the entry must be
// exactly one line, and a stray line break would split the pitch.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(
    `entry is ${LINE.length} characters or not a single line, outside the 1-200 single-line gate`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
