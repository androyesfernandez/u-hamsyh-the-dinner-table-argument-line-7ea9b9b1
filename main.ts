// The Dinner Table Argument Line
// Writes one unpopular food opinion to /output/entry.txt: a single sentence
// arguing Thanksgiving turkey is the driest meat ever served, saved only by
// the gravy. The line is 104 characters and 18 words, inside the 1–180
// character, one-sentence, at-most-25-words gate.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Thanksgiving turkey is the driest meat ever served, and only the gravy keeps it from being a punishment.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
