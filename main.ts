// The Funniest Excuse You Overslept With — one line, written deterministically.
// The turn: the sleeper was not lazy, just refusing an unpaid second shift
// after already attending work inside the dream.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I dreamed I'd already sat through the 9am standup, so waking to repeat it felt like unpaid overtime. I clocked out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
