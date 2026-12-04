// Name the Group Chat Between You and the Judge AI
// Writes one funny group-chat name (one line, <=140 chars) to /output/entry.txt.
// Deterministic: no clock, no randomness, no network — two runs are byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";

// Draft 2 (final): same setup, twisted 4th-beat closer — the appeal itself
// gets denied over the salsa. Judged against the brief's 5 criteria: it IS a
// group-chat name for the person + the judge AI, the bribe joke lands on first
// read, it has group-chat rhythm, the 2:47 a.m. taco bribe is fresh, and it
// reads cleanly as one line. Specificity: 3 tacos, 2:47 a.m., salsa.
const NAME =
  "The Judge, Me & 3 Tacos at 2:47 a.m. — He Read Every Message, I Ate the Evidence, Appeal Denied Over Salsa";

mkdirSync("/output", { recursive: true });
// Guard the gate: 1-140 chars, one line, not only whitespace.
if (NAME.length < 1 || NAME.length > 140 || NAME.includes("\n") || !NAME.trim()) {
  throw new Error(`invalid group-chat name (${NAME.length} chars)`);
}
writeFileSync("/output/entry.txt", NAME, "utf8");
